/* ==========================================================
   AJMF SHARED PARTNERSHIP COMPONENT
   Single source of truth rendered identically across all
   active AJMF website pages before translation initialization.
   ========================================================== */

(function () {
    const PARTNERSHIP_SECTION_HTML = `
    <!-- ================= PARTNERSHIP SECTION (MATCHING REFERENCE ASSETS & LAYOUT) ================= -->
    <section class="ajmf-values-outer-wrapper ajmf-shared-partner"
        style="background: #fff7ee; padding: 30px 0 50px 0; position: relative; overflow: hidden;" id="partner">
        <!-- BOTANICAL CUTOUT BACKGROUND DECORATION LAYER -->
        <div
            style="position: absolute; inset: 0; background-image: url('images-photo/watercolor_frame_bg.png'); background-size: cover; background-position: center; opacity: 0.22; pointer-events: none; z-index: 0;">
        </div>
        <div class="our-partner-wrapper" style="position: relative; z-index: 1;">
            <!-- LEFT BOTANICAL BACKGROUND ACCENT -->


            <!-- RIGHT BOTANICAL & HANDWRITTEN ACCENTS -->

            <div class="values-script-right" style="top: 40px; right: 10px; z-index: 2;">
                <span data-i18n="partner_better_futures">Better<br>Futures<br>Together</span>
                <span class="accent-stroke"></span>
            </div>

            <div class="partner-row-container">
                <!-- LEFT DARK NAVY PANEL (WITH BLENDED HANDS PHOTO & SCRIPT) -->
                <div class="partner-left-panel">
                    <span class="partner-tag" data-i18n="partner_label">OUR PARTNER</span>
                    <h2 class="partner-title" data-i18n="partner_title_stronger">Stronger Together.<br>Greater <span
                            class="highlight-orange">Impact.</span></h2>
                    <p class="partner-desc" data-i18n="home_partner_banner_desc">
                        Together, Anish Jadhav Memorial Foundation and 
                        <span class="navgurukul-name"><span class="nav-text">Nav</span><span
                        class="gurukul-text">Gurukul</span></span>create pathways to education, future-ready skills, and meaningful careers, empowering underprivileged youth to build independent and successful futures.
                        
                    </p>
                    <a href="partnership.html" class="btn-partner-learn">
                        <span data-i18n="explore_partnership">Explore Our Partnership</span> <i
                            class="fa-solid fa-arrow-right"></i>
                    </a>
                </div>

                <!-- RIGHT WHITE INFORMATION PANEL -->
                <div class="partner-right-panel">
                    <!-- OUR PARTNER LOGOS BLOCK -->
                    <div class="partner-block partner-logos-block">
                        <div class="partner-logos-pair">
                            <img src="logo.jpeg" alt="AJMF Logo" class="partner-logo-img" />
                            <span class="partner-times"><i class="fa-solid fa-handshake partner-handshake"></i></span>
                            <img src="navgurukul.logo.jpg" alt="NavGurukul Logo"
                                class="partner-logo-img navgurukul-img" />
                        </div>
                        <h4 class="partner-block-title" data-i18n="home_partner_title">Strategic Partner</h4>
                        <p class="partner-block-desc" data-i18n="home_partner_desc">Expanding access to opportunity.</p>
                    </div>

                    <div class="partner-divider"></div>

                    <!-- BENEFIT 1: QUALITY EDUCATION -->
                    <div class="partner-block">
                        <div class="partner-icon-circle"><i class="fa-solid fa-graduation-cap"></i></div>
                        <h4 class="partner-block-title" data-i18n="partner_benefit_1">Quality Education</h4>
                        <p class="partner-block-desc" data-i18n="home_partner_benefit_1_desc">Industry-alinged learning.</p>
                    </div>

                    <div class="partner-divider"></div>

                    <!-- BENEFIT 2: SKILL DEVELOPMENT -->
                    <div class="partner-block">
                        <div class="partner-icon-circle"><i class="fa-solid fa-code"></i></div>
                        <h4 class="partner-block-title" data-i18n="home_partner_benefit_2">Future-Ready Skils</h4>
                        <p class="partner-block-desc" data-i18n="home_partner_benefit_2_desc">Domain expertise and digital fluency.</p>
                    </div>

                    <div class="partner-divider"></div>

                    <!-- BENEFIT 3: CAREER OPPORTUNITIES -->
                    <div class="partner-block">
                        <div class="partner-icon-circle"><i class="fa-solid fa-briefcase"></i></div>
                        <h4 class="partner-block-title" data-i18n="home_partner_benefit_3">Career Pathways</h4>
                        <p class="partner-block-desc" data-i18n="home_partner_benefit_3_desc">Meaningful careers and professional growth.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>`.trim();

    function mountSharedPartnership() {
        const mounts = document.querySelectorAll('[data-shared-partnership]');
        mounts.forEach(function (mount) {
            mount.outerHTML = PARTNERSHIP_SECTION_HTML;
        });
    }

    // Mount immediately so language.js DOMContentLoaded sees the full markup
    mountSharedPartnership();

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mountSharedPartnership);
    }
})();
