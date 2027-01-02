/* ==========================================================
   AJMF SHARED FOOTER COMPONENT
   Single source of truth matching the Home page (index.html)
   master footer, rendered identically across all active pages
   before translation and header initialization.
   ========================================================== */

(function () {
    const FOOTER_HTML = `
    <!-- ================= FOOTER ================= -->
    <footer class="footer">
        <div class="footer-container">

            <!-- Column 1 -->
            <div class="footer-col foundation">
                <div class="logo-box">
                    <img src="logo.jpeg" alt="AJMF Logo">
                    <div class="footer-logo-content">
                        <h2>Anish Jadhav <br> Memorial Foundation</h2>
                        <p>EDUCATE • EMPOWER • ELEVATE</p>
                    </div>
                </div>

                <p class="foundation-text" data-i18n="home_footer_foundation_text">
                    Empowering young minds through education, skill development and pathways to aspirational careers.
                </p>

                <div class="social-icons">
                    <a href="https://www.facebook.com/anishjmf" target="_blank" rel="noopener noreferrer"
                        aria-label="Facebook"><i class="fab fa-facebook-f"></i></a>
                    <a href="https://www.instagram.com/explore/locations/112795623857018/anish-jadhav-memorial-foundation/"
                        target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i
                            class="fab fa-instagram"></i></a>
                    <a href="https://www.linkedin.com/posts/brigadier-dr-kishor-jadhav-ph-d-97a3934b_anish-jadhav-memorial-foundation-skilling-activity-7180232279640719360-Uw2g/"
                        target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i
                            class="fab fa-linkedin-in"></i></a>
                    <a href="https://www.youtube.com/@AnishJadhavMemorialFoundation" target="_blank"
                        rel="noopener noreferrer" aria-label="YouTube"><i class="fab fa-youtube"></i></a>
                </div>
            </div>

            <!-- Column 2 -->
            <div class="footer-col">
                <h3 data-i18n="footer_quick_links">Quick Links</h3>
                <ul>
                    <li><a href="index.html" data-i18n="nav_home">Home</a></li>
                    <li><a href="About.html" data-i18n="nav_about">About Anish</a></li>
                    <li><a href="programs.html" data-i18n="nav_academics">Academics</a></li>
                    <li><a href="gallery.html" data-i18n="nav_studentlife">Student Life</a></li>
                    <li><a href="contact.html" data-i18n="nav_contact">Contact Us</a></li>
                </ul>
            </div>

            <!-- Column 3 -->
            <div class="footer-col">
                <h3 data-i18n="nav_programs">Our Programs</h3>
                <ul>
                    <li><a href="programs.html#school-of-programming" data-i18n="prog_sop">School of Programming</a></li>
                    <li><a href="programs.html#school-of-business" data-i18n="prog_sob">School of Business</a></li>
                    <li><a href="programs.html#school-of-finance" data-i18n="prog_sof">School of Finance</a></li>
                    <li><a href="programs.html#school-of-education" data-i18n="prog_soe">School of Education</a></li>
                    <li><a href="programs.html#school-of-second-chance" data-i18n="prog_sosc">School of Second Chance</a>
                    </li>
                </ul>
            </div>

            <!-- Column 4 -->
            <div class="footer-col contact">
                <h3 data-i18n="nav_contact">Contact Us</h3>
                <p>
                    <i class="fas fa-map-marker-alt"></i>
                    <a href="https://www.google.com/maps/search/?api=1&query=Anish+Jadhav+Memorial+Foundation+JW3M%2BC7+Gharukul+Properties+Survey+No.+60%2F1+Pathare+Wasti+Lohegaon+Pune+Maharashtra+411047+India"
                        target="_blank" rel="noopener noreferrer">
                        Anish Jadhav Memorial Foundation<br>
                        JW3M+C7, Gharukul Properties,<br>
                        Survey No. 60/1, Pathare Wasti,<br>
                        Lohegaon, Pune,<br>
                        Maharashtra 411047, India
                    </a>
                </p>
                <p>
                    <i class="fas fa-phone-alt"></i>
                    <a href="tel:+919876543210">+91 98765 43210</a>
                </p>
                <p>
                    <i class="fas fa-envelope"></i>
                    <a href="mailto:info@anishjadhavmemorialfoundation.org">info@anishjadhavmemorialfoundation.org</a>
                </p>
                <p>
                    <i class="fas fa-globe"></i>
                    <a href="http://anishjadhavmemorialfoundation.org/" target="_blank" rel="noopener noreferrer">
                        anishjadhavmemorialfoundation.org
                    </a>
                </p>
            </div>

            <!-- Column 5 -->
            <div class="footer-col newsletter">
                <h3 data-i18n="home_footer_newsletter_title">Newsletter</h3>
                <p data-i18n="home_footer_newsletter_desc">
                    Stay updated with our latest
                    initiatives and stories.
                </p>
                <form class="newsletter-form" novalidate>
                    <input type="email" class="newsletter-email" placeholder="Enter your email"
                        data-i18n-placeholder="placeholder_email" required aria-label="Email address">
                    <button type="submit" data-i18n="subscribe">Subscribe</button>
                    <div class="newsletter-message" aria-live="polite"></div>
                </form>
            </div>

        </div>

        <div class="footer-bottom">
            <p>
                © 2026 Anish Jadhav Memorial Foundation.
                <span data-i18n="footer_rights">All Rights Reserved.</span>
            </p>
            <p data-i18n="footer_tagline">
            Designed by NavGurukul Team and <br>Students of AJMF Pune Campus
            </p>
        </div>
    </footer>`.trim();

    function mountSharedFooter() {
        const mounts = document.querySelectorAll('[data-shared-footer]');
        mounts.forEach(function (mount) {
            mount.outerHTML = FOOTER_HTML;
        });
    }

    // Mount immediately so language.js and header.js DOMContentLoaded see the full markup
    mountSharedFooter();

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mountSharedFooter);
    }
})();
