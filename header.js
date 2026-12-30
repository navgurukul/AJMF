/* ==========================================================
   AJMF RESPONSIVE HEADER JAVASCRIPT
   Handles Hamburger Menu toggle, smooth vertical navbar drawer,
   accordion expand/collapse for mobile & tablet submenus,
   auto-close on leaf link click, and click-outside closing.
   ========================================================== */

document.addEventListener('DOMContentLoaded', function () {
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const navMenu = document.getElementById('navMenu');

    if (!hamburgerBtn || !navMenu) return;

    // Toggle Mobile / Tablet Navigation Drawer
    hamburgerBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        const isActive = navMenu.classList.toggle('is-active');
        hamburgerBtn.classList.toggle('is-active', isActive);

        const icon = hamburgerBtn.querySelector('i');
        if (icon) {
            if (isActive) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars');
            }
        }
    });

    // Helper to close navigation drawer and reset all open accordions
    function closeMenu() {
        navMenu.classList.remove('is-active');
        hamburgerBtn.classList.remove('is-active');
        const icon = hamburgerBtn.querySelector('i');
        if (icon) {
            icon.classList.remove('fa-xmark');
            icon.classList.add('fa-bars');
        }
        document.querySelectorAll('.dropdown.is-open').forEach(function (el) {
            el.classList.remove('is-open');
        });
    }

    // Accordion expand/collapse for mobile & tablet screens (< 1024px)
    const dropdowns = navMenu.querySelectorAll('.dropdown');
    dropdowns.forEach(function (dropdown) {
        const parentLink = dropdown.querySelector(':scope > a');

        if (parentLink) {
            parentLink.addEventListener('click', function (e) {
                if (window.innerWidth < 1024) {
                    const icon = parentLink.querySelector('i');
                    const isIconClick = (icon && (e.target === icon || icon.contains(e.target)));
                    const href = parentLink.getAttribute('href');

                    if (isIconClick || !href || href === '#') {
                        e.preventDefault();
                        e.stopPropagation();

                        const isOpen = dropdown.classList.contains('is-open');

                        dropdowns.forEach(function (other) {
                            if (other !== dropdown) {
                                other.classList.remove('is-open');
                            }
                        });

                        if (isOpen) {
                            dropdown.classList.remove('is-open');
                        } else {
                            dropdown.classList.add('is-open');
                        }
                    } else {
                        closeMenu();
                    }
                }
            });
        }
    });

    // Helper: smooth scroll to an in-page section accounting for sticky header
    function scrollToSectionWithHeaderOffset(targetEl, behavior) {
        if (!targetEl) return;
        const headerEl = document.querySelector('.header');
        const headerHeight = headerEl ? headerEl.offsetHeight : 0;
        const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight - 10;
        window.scrollTo({
            top: Math.max(0, targetTop),
            behavior: behavior || 'smooth'
        });
    }

    function isHomePagePath(pathname) {
        const clean = (pathname || '').replace(/\/+$/, '');
        return clean === '' || clean.endsWith('/index.html') || clean === 'index.html';
    }

    // Navigation for leaf links and sub-links (links without child submenus)
    const navLinks = navMenu.querySelectorAll('a');
    navLinks.forEach(function (link) {
        link.addEventListener('click', function (e) {
            // Check if this link is a direct parent of a dropdown
            const isDropdownParent = link.parentElement.classList.contains('dropdown');
            const href = link.getAttribute('href');

            if (window.innerWidth < 1024) {
                // If it's a sub-link or a single page link without a submenu, navigate and close drawer
                if (!isDropdownParent && href && href !== '#') {
                    closeMenu();
                }
            }

            // Smooth in-page scroll if clicking a hash link targeting the current page
            if (href && href.includes('#') && !isDropdownParent) {
                try {
                    const url = new URL(href, window.location.href);
                    const samePage = (url.pathname === window.location.pathname) ||
                        (isHomePagePath(url.pathname) && isHomePagePath(window.location.pathname));
                    if (samePage && url.hash) {
                        const targetEl = document.getElementById(url.hash.slice(1));
                        if (targetEl) {
                            e.preventDefault();
                            if (window.innerWidth < 1024) closeMenu();
                            scrollToSectionWithHeaderOffset(targetEl, 'smooth');
                            if (window.location.hash !== url.hash) {
                                history.replaceState(null, '', url.hash);
                            }
                        }
                    }
                } catch (err) {}
            }
        });
    });

    // Ensure cross-page anchor navigation (e.g. index.html#mission-vision) lands below sticky header
    function alignInitialHashScroll() {
        if (window.location.hash && window.location.hash.length > 1) {
            const targetId = window.location.hash.slice(1);
            const targetEl = document.getElementById(targetId);
            if (targetEl) {
                scrollToSectionWithHeaderOffset(targetEl, 'auto');
            }
        }
    }

    if (window.location.hash) {
        setTimeout(alignInitialHashScroll, 80);
        window.addEventListener('load', function () {
            setTimeout(alignInitialHashScroll, 60);
        });
    }

    // Close menu drawer when clicking outside the header
    document.addEventListener('click', function (e) {
        if (window.innerWidth < 1024 && navMenu.classList.contains('is-active')) {
            if (!navMenu.contains(e.target) && !hamburgerBtn.contains(e.target)) {
                closeMenu();
            }
        }
    });

    // Reset menu state on window resize to Desktop
    window.addEventListener('resize', function () {
        if (window.innerWidth >= 1024) {
            closeMenu();
        }
    });

    // ==========================================================
    // FOOTER NEWSLETTER FORM VALIDATION & SUBMISSION
    // ==========================================================
    function getNewsletterMessageText(msgKey) {
        const lang = localStorage.getItem('language') || 'en';
        const dict = (typeof translations !== 'undefined' && translations[lang]) ? translations[lang] : null;
        if (dict && dict[msgKey]) return dict[msgKey];
        const fallback = {
            newsletter_err_empty: 'Please enter your email address.',
            newsletter_err_invalid: 'Please enter a valid email address.',
            newsletter_success: 'Thank you for subscribing to our newsletter!'
        };
        return fallback[msgKey] || '';
    }

    const newsletterForms = document.querySelectorAll('.newsletter form, form.newsletter-form');
    
    newsletterForms.forEach(function (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            
            const emailInput = form.querySelector('input[type="email"], .newsletter-email');
            let messageBox = form.querySelector('.newsletter-message');
            
            if (!messageBox) {
                messageBox = document.createElement('div');
                messageBox.className = 'newsletter-message';
                messageBox.setAttribute('aria-live', 'polite');
                form.appendChild(messageBox);
            }
            
            if (!emailInput) return;
            
            const emailValue = emailInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (!emailValue) {
                messageBox.setAttribute('data-msg-key', 'newsletter_err_empty');
                messageBox.textContent = getNewsletterMessageText('newsletter_err_empty');
                messageBox.className = 'newsletter-message error';
                emailInput.focus();
            } else if (!emailRegex.test(emailValue)) {
                messageBox.setAttribute('data-msg-key', 'newsletter_err_invalid');
                messageBox.textContent = getNewsletterMessageText('newsletter_err_invalid');
                messageBox.className = 'newsletter-message error';
                emailInput.focus();
            } else {
                messageBox.setAttribute('data-msg-key', 'newsletter_success');
                messageBox.textContent = getNewsletterMessageText('newsletter_success');
                messageBox.className = 'newsletter-message success';
                emailInput.value = '';
            }
        });
    });

    window.addEventListener('ajmfLanguageChange', function () {
        document.querySelectorAll('.newsletter-message[data-msg-key]').forEach(function (box) {
            const key = box.getAttribute('data-msg-key');
            if (key && box.textContent.trim()) {
                box.textContent = getNewsletterMessageText(key);
            }
        });
    });
});

