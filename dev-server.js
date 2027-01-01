/* ==========================================================
   LOCAL DEVELOPMENT SERVER (STATIC SITE + VERCEL /api/*)
   Runs the AJMF static website alongside /api/contact locally
   without needing VS Code Live Server or extra npm packages.
   Usage: node dev-server.js  (or: npm run dev)
   ========================================================== */

const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT_DIR = __dirname;
const PORT = Number(process.env.PORT) || 3000;

function loadEnvFile(filePath) {
    if (!fs.existsSync(filePath)) return;
    const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/);
    for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line || line.startsWith('#')) continue;
        const eqIdx = line.indexOf('=');
        if (eqIdx === -1) continue;
        const key = line.slice(0, eqIdx).trim();
        let val = line.slice(eqIdx + 1).trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
            val = val.slice(1, -1);
        }
        if (key && process.env[key] === undefined) {
            process.env[key] = val;
        }
    }
}

loadEnvFile(path.join(ROOT_DIR, '.env.local'));
loadEnvFile(path.join(ROOT_DIR, '.env'));

const MIME_TYPES = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.jpeg': 'image/jpeg',
    '.jpg': 'image/jpeg',
    '.png': 'image/png',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.webp': 'image/webp',
    '.ico': 'image/x-icon',
    '.mp4': 'video/mp4',
    '.woff2': 'font/woff2',
    '.woff': 'font/woff',
    '.ttf': 'font/ttf'
};

function createVercelRes(nodeRes) {
    let statusCode = 200;
    const wrapped = {
        setHeader(name, value) {
            nodeRes.setHeader(name, value);
        },
        status(code) {
            statusCode = code;
            return wrapped;
        },
        json(payload) {
            if (!nodeRes.headersSent) {
                nodeRes.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
            }
            nodeRes.end(JSON.stringify(payload));
            return wrapped;
        },
        send(body) {
            if (!nodeRes.headersSent) {
                nodeRes.writeHead(statusCode);
            }
            nodeRes.end(body);
            return wrapped;
        }
    };
    return wrapped;
}

const server = http.createServer((req, res) => {
    const reqUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    const pathname = decodeURIComponent(reqUrl.pathname);

    if (pathname === '/api/contact' || pathname === '/api/contact/') {
        const contactHandler = require('./api/contact.js');
        const chunks = [];
        req.on('data', (chunk) => chunks.push(chunk));
        req.on('end', async () => {
            const rawBody = Buffer.concat(chunks).toString('utf8');
            let parsedBody = rawBody;
            if (rawBody && (req.headers['content-type'] || '').includes('application/json')) {
                try {
                    parsedBody = JSON.parse(rawBody);
                } catch (_e) {
                    parsedBody = rawBody;
                }
            }
            const vercelReq = {
                method: req.method,
                headers: req.headers,
                query: Object.fromEntries(reqUrl.searchParams),
                body: parsedBody
            };
            try {
                await contactHandler(vercelReq, createVercelRes(res));
            } catch (err) {
                console.error('Unhandled /api/contact error:', err);
                if (!res.headersSent) {
                    res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify({ success: false, message: 'Internal server error.' }));
                }
            }
        });
        return;
    }

    const safeRelPath = path.normalize(pathname === '/' ? 'index.html' : pathname.replace(/^\/+/, ''));
    const filePath = path.join(ROOT_DIR, safeRelPath);

    if (!filePath.startsWith(ROOT_DIR) || safeRelPath.startsWith('api' + path.sep) || safeRelPath.startsWith('.env')) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
    }

    fs.stat(filePath, (err, stats) => {
        if (err || !stats.isFile()) {
            res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('Not Found');
            return;
        }

        const ext = path.extname(filePath).toLowerCase();
        const contentType = MIME_TYPES[ext] || 'application/octet-stream';
        const range = req.headers.range;

        if (range) {
            const parts = range.replace(/bytes=/, '').split('-');
            const start = parseInt(parts[0], 10);
            const end = parts[1] ? parseInt(parts[1], 10) : stats.size - 1;
            const chunkSize = (end - start) + 1;
            res.writeHead(206, {
                'Content-Range': `bytes ${start}-${end}/${stats.size}`,
                'Accept-Ranges': 'bytes',
                'Content-Length': chunkSize,
                'Content-Type': contentType
            });
            fs.createReadStream(filePath, { start, end }).pipe(res);
            return;
        }

        res.writeHead(200, {
            'Content-Type': contentType,
            'Content-Length': stats.size,
            'Cache-Control': 'no-store'
        });
        fs.createReadStream(filePath).pipe(res);
    });
});

server.listen(PORT, '127.0.0.1', () => {
    console.log(`AJMF local dev server running at http://localhost:${PORT}`);
    console.log(`Contact Us page: http://localhost:${PORT}/contact.html`);
    console.log(`RESEND_API_KEY configured: ${Boolean(process.env.RESEND_API_KEY)}`);
});
