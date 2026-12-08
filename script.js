
/* =========================================================
   SKADA PIXEL - PREMIUM JAVASCRIPT 2026
   Creative Digital Agency Website
   Theme: Blue | White | Midnight Navy
   ========================================================= */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

    /* =========================================
       1. GLOBAL ELEMENTS
    ========================================= */

    const header = document.querySelector("header");
    const nav = document.querySelector("nav");
    const navList = document.querySelector("nav ul");
    const navLinks = document.querySelectorAll("nav a");
    const sections = document.querySelectorAll("main section[id]");
    const portfolio = document.querySelector("#portfolio");
    const contactForm = document.querySelector("#contact form");

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* =========================================
       2. INJECT DYNAMIC ANIMATION STYLES
    ========================================= */

    const dynamicStyles = document.createElement("style");

    dynamicStyles.textContent = `
        .sp-menu-toggle {
            display: none;
            border: 0;
            background: #1264e8;
            color: white;
            width: 44px;
            height: 44px;
            border-radius: 9px;
            cursor: pointer;
            font-size: 23px;
            align-items: center;
            justify-content: center;
        }

        .sp-progress {
            position: fixed;
            top: 0;
            left: 0;
            height: 3px;
            width: 0;
            background: linear-gradient(90deg, #1264e8, #48a4ff);
            z-index: 2000;
            pointer-events: none;
        }

        .sp-reveal {
            opacity: 0;
            transform: translateY(35px);
            transition: opacity .8s ease, transform .8s ease;
        }

        .sp-reveal.sp-visible {
            opacity: 1;
            transform: translateY(0);
        }

        .sp-stagger {
            transition-delay: var(--sp-delay, 0ms);
        }

        .sp-filter-bar {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 12px;
            margin: 0 auto 35px;
        }

        .sp-filter-btn {
            padding: 11px 22px;
            border: 1px solid #dce8f7;
            border-radius: 30px;
            background: white;
            color: #071a36;
            font-weight: 700;
            cursor: pointer;
            transition: .3s ease;
        }

        .sp-filter-btn:hover,
        .sp-filter-btn.active {
            background: #1264e8;
            color: white;
            border-color: #1264e8;
        }

        .portfolio-item.sp-hidden {
            display: none;
        }

        .sp-top-btn {
            position: fixed;
            right: 25px;
            bottom: 25px;
            width: 48px;
            height: 48px;
            border: none;
            border-radius: 50%;
            background: #1264e8;
            color: white;
            font-size: 22px;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transform: translateY(15px);
            transition: .3s ease;
            z-index: 999;
            box-shadow: 0 8px 25px rgba(18,100,232,.25);
        }

        .sp-top-btn.sp-show {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
        }

        .sp-form-status {
            color: #1264e8;
            font-size: 14px;
            font-weight: 600;
        }

        .sp-image-ready {
            animation: sp-image-in .7s ease both;
        }

        @keyframes sp-image-in {
            from {
                opacity: 0;
                transform: scale(.97);
            }
            to {
                opacity: 1;
                transform: scale(1);
            }
        }

        @media (max-width: 768px) {
            .sp-menu-toggle {
                display: flex;
            }

            nav.sp-mobile-nav {
                display: none;
                width: 100%;
                order: 4;
            }

            nav.sp-mobile-nav.sp-open {
                display: block;
            }

            nav.sp-mobile-nav ul {
                flex-direction: column;
                align-items: stretch;
                gap: 0;
                padding: 12px 0;
            }

            nav.sp-mobile-nav ul li a {
                display: block;
                padding: 12px;
                border-radius: 7px;
            }

            nav.sp-mobile-nav ul li a:hover {
                background: #eaf3ff;
            }

            .sp-filter-bar {
                gap: 8px;
            }

            .sp-filter-btn {
                padding: 9px 15px;
                font-size: 13px;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .sp-reveal,
            .sp-image-ready {
                opacity: 1;
                transform: none;
                animation: none;
                transition: none;
            }
        }
    `;

    document.head.appendChild(dynamicStyles);


    /* =========================================
       3. MOBILE NAVIGATION
    ========================================= */

    if (header && nav && navList) {

        const menuButton = document.createElement("button");

        menuButton.className = "sp-menu-toggle";
        menuButton.type = "button";
        menuButton.innerHTML = "☰";
        menuButton.setAttribute("aria-label", "Open navigation menu");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-controls", "sp-navigation");

        nav.id = "sp-navigation";
        nav.classList.add("sp-mobile-nav");

        header.insertBefore(menuButton, nav);

        function closeMenu() {
            nav.classList.remove("sp-open");
            menuButton.innerHTML = "☰";
            menuButton.setAttribute("aria-expanded", "false");
            menuButton.setAttribute("aria-label", "Open navigation menu");
        }

        menuButton.addEventListener("click", () => {

            const isOpen = nav.classList.toggle("sp-open");

            menuButton.innerHTML = isOpen ? "✕" : "☰";

            menuButton.setAttribute(
                "aria-expanded",
                String(isOpen)
            );

            menuButton.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );
        });

        navLinks.forEach(link => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("click", event => {
            if (
                !header.contains(event.target) &&
                nav.classList.contains("sp-open")
            ) {
                closeMenu();
            }
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape") {
                closeMenu();
                menuButton.focus();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 768) {
                closeMenu();
            }
        });

    }


    /* =========================================
       4. SCROLL PROGRESS BAR
    ========================================= */

    const progressBar = document.createElement("div");

    progressBar.className = "sp-progress";
    progressBar.setAttribute("aria-hidden", "true");

    document.body.appendChild(progressBar);

    function updateProgress() {

        const scrollTop = window.scrollY;

        const scrollHeight =
            document.documentElement.scrollHeight -
            window.innerHeight;

        const progress =
            scrollHeight > 0
                ? (scrollTop / scrollHeight) * 100
                : 0;

        progressBar.style.width = `${progress}%`;
    }


    /* =========================================
       5. SCROLL REVEAL ANIMATIONS
    ========================================= */

    const revealElements = document.querySelectorAll(`
        .section-heading,
        .about-image,
        .about-text,
        .service-card,
        .portfolio-item,
        .features article,
        .team-member,
        .contact-information,
        #cta h2,
        #cta p,
        #cta a
    `);

    if (!reduceMotion && "IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("sp-visible");

                        observer.unobserve(entry.target);
                    }
                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach((element, index) => {

            element.classList.add("sp-reveal");

            if (
                element.matches(
                    ".service-card, .portfolio-item, .features article, .team-member"
                )
            ) {
                element.style.setProperty(
                    "--sp-delay",
                    `${(index % 4) * 100}ms`
                );

                element.classList.add("sp-stagger");
            }

            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("sp-visible");
        });

    }


    /* =========================================
       6. STICKY HEADER EFFECT
    ========================================= */

    function updateHeader() {

        if (!header) return;

        if (window.scrollY > 50) {

            header.style.boxShadow =
                "0 8px 30px rgba(7,26,54,0.09)";

        } else {

            header.style.boxShadow = "none";

        }
    }


    /* =========================================
       7. ACTIVE NAVIGATION LINKS
    ========================================= */

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        const activeId = entry.target.id;

                        navLinks.forEach(link => {

                            const isActive =
                                link.getAttribute("href") ===
                                `#${activeId}`;

                            if (isActive) {
                                link.setAttribute("aria-current", "location");
                            } else {
                                link.removeAttribute("aria-current");
                            }

                        });

                    }

                });

            },
            {
                rootMargin: "-30% 0px -60% 0px"
            }
        );

        sections.forEach(section => {
            sectionObserver.observe(section);
        });
    }


    /* =========================================
       8. PORTFOLIO FILTER SYSTEM
    ========================================= */

    if (portfolio) {

        const portfolioItems =
            portfolio.querySelectorAll(".portfolio-item");

        const portfolioContainer =
            portfolio.querySelector(".portfolio-container");

        if (portfolioItems.length && portfolioContainer) {

            const filterBar = document.createElement("div");

            filterBar.className = "sp-filter-bar";

            const categories = [
                "All",
                "Branding",
                "Digital Art",
                "Posters",
                "Web Design"
            ];

            categories.forEach(category => {

                const button = document.createElement("button");

                button.className = "sp-filter-btn";
                button.type = "button";
                button.textContent = category;

                if (category === "All") {
                    button.classList.add("active");
                }

                button.addEventListener("click", () => {

                    filterBar.querySelectorAll("button").forEach(btn => {
                        btn.classList.remove("active");
                    });

                    button.classList.add("active");

                    portfolioItems.forEach(item => {

                        const itemCategory =
                            item.dataset.category || "other";

                        const categoryKey = category.toLowerCase()
                            .replace(" ", "-");

                        const shouldShow =
                            category === "All" ||
                            itemCategory === categoryKey;

                        item.classList.toggle(
                            "sp-hidden",
                            !shouldShow
                        );

                    });

                });

                filterBar.appendChild(button);
            });

            portfolioContainer.before(filterBar);

            portfolioItems.forEach(item => {

                const title =
                    item.querySelector("h3")?.textContent.toLowerCase() || "";

                let category = "other";

                if (title.includes("brand")) {
                    category = "branding";
                } else if (
                    title.includes("digital") ||
                    title.includes("artwork")
                ) {
                    category = "digital-art";
                } else if (title.includes("poster")) {
                    category = "posters";
                } else if (
                    title.includes("web") ||
                    title.includes("website")
                ) {
                    category = "web-design";
                }

                item.dataset.category = category;
            });

        }
    }


    /* =========================================
       9. BACK TO TOP BUTTON
    ========================================= */

    const topButton = document.createElement("button");

    topButton.className = "sp-top-btn";
    topButton.type = "button";
    topButton.innerHTML = "↑";
    topButton.setAttribute("aria-label", "Back to top");

    document.body.appendChild(topButton);

    topButton.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: reduceMotion ? "instant" : "smooth"
        });

    });


    /* =========================================
       10. IMAGE LOADING EFFECT
    ========================================= */

    const images = document.querySelectorAll("img");

    images.forEach(img => {

        if (img.complete && img.naturalWidth > 0) {
            img.classList.add("sp-image-ready");
        } else {

            img.addEventListener("load", () => {
                img.classList.add("sp-image-ready");
            }, { once: true });

        }

    });


    /* =========================================
       11. CREATIVE CARD TILT EFFECT
    ========================================= */

    const cards = document.querySelectorAll(`
        .service-card,
        .team-member
    `);

    if (!reduceMotion) {

        cards.forEach(card => {

            card.addEventListener("pointermove", event => {

                if (
                    event.pointerType !== "mouse" ||
                    window.innerWidth < 769
                ) return;

                const rect = card.getBoundingClientRect();

                const x = event.clientX - rect.left;
                const y = event.clientY - rect.top;

                const rotateX =
                    ((y / rect.height) - 0.5) * -4;

                const rotateY =
                    ((x / rect.width) - 0.5) * 4;

                card.style.transform =
                    `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;

            });

            card.addEventListener("pointerleave", () => {

                card.style.transform = "";

            });

        });

    }


    /* =========================================
       12. CONTACT FORM VALIDATION
    ========================================= */

    if (contactForm) {

        const nameInput = contactForm.querySelector("#name");
        const emailInput = contactForm.querySelector("#email");
        const messageInput = contactForm.querySelector("#message");

        const status = document.createElement("p");

        status.className = "sp-form-status";
        status.setAttribute("role", "status");
        status.setAttribute("aria-live", "polite");

        contactForm.appendChild(status);

        contactForm.addEventListener("submit", event => {

            status.textContent = "";

            const name = nameInput?.value.trim() || "";
            const email = emailInput?.value.trim() || "";
            const message = messageInput?.value.trim() || "";

            if (!name || !email || !message) {

                event.preventDefault();

                status.textContent =
                    "Please complete all required fields.";

                return;
            }

            if (name.length < 2 || message.length < 10) {

                event.preventDefault();

                status.textContent =
                    "Please enter a valid name and a longer project message.";

                return;
            }

            if (!emailInput.validity.valid) {

                event.preventDefault();

                status.textContent =
                    "Please enter a valid email address.";

                return;
            }

            status.textContent =
                "Your email application is being opened...";

            // The existing HTML mailto form handles submission.
        });

    }


    /* =========================================
       13. SMOOTH ANCHOR NAVIGATION
    ========================================= */

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: reduceMotion ? "instant" : "smooth",
                block: "start"
            });

            history.replaceState(null, "", targetId);

        });

    });


    /* =========================================
       14. CENTRALIZED SCROLL EVENTS
    ========================================= */

    let ticking = false;

    function handleScroll() {

        updateProgress();
        updateHeader();

        topButton.classList.toggle(
            "sp-show",
            window.scrollY > 400
        );

        ticking = false;
    }

    window.addEventListener("scroll", () => {

        if (!ticking) {

            window.requestAnimationFrame(handleScroll);

            ticking = true;
        }

    }, { passive: true });


    /* =========================================
       15. INITIALIZATION
    ========================================= */

    updateProgress();
    updateHeader();

    console.log(
        "%c SKADA PIXEL ",
        "background:#1264e8;color:#ffffff;font-size:18px;font-weight:bold;padding:10px;"
    );

    console.log(
        "Creativity Without Limits. Website successfully initialized."
    );

});

