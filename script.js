
/* ==========================================
   KRAHTOZ AFRICA LIMITED
   MAIN JAVASCRIPT
========================================== */


document.addEventListener("DOMContentLoaded", () => {


    // ======================================
    // INITIALISE ICONS
    // ======================================

    if (window.lucide) {
        lucide.createIcons();
    }


    // ======================================
    // PAGE LOADER
    // ======================================

    const pageLoader = document.getElementById("pageLoader");

    window.addEventListener("load", () => {

        setTimeout(() => {

            pageLoader?.classList.add("loaded");

        }, 700);

    });


    // Fallback in case the load event has already fired
    if (document.readyState === "complete") {

        pageLoader?.classList.add("loaded");

    }


    // ======================================
    // DYNAMIC COPYRIGHT YEAR
    // ======================================

    const yearElement = document.getElementById("currentYear");

    if (yearElement) {

        yearElement.textContent = new Date().getFullYear();

    }


    // ======================================
    // HEADER SCROLL EFFECT
    // ======================================

    const header = document.getElementById("mainHeader");


    function handleHeaderScroll() {

        if (window.scrollY > 50) {

            header?.classList.add("scrolled");

        } else {

            header?.classList.remove("scrolled");

        }

    }


    window.addEventListener("scroll", handleHeaderScroll, {
        passive: true
    });

    handleHeaderScroll();


    // ======================================
    // MOBILE NAVIGATION
    // ======================================

    const menuToggle = document.getElementById("menuToggle");

    const mobileMenu = document.getElementById("mobileMenu");

    const mobileLinks = mobileMenu?.querySelectorAll("a");


    function closeMenu() {

        menuToggle?.classList.remove("active");

        mobileMenu?.classList.remove("open");

        document.body.classList.remove("menu-open");

        menuToggle?.setAttribute("aria-expanded", "false");

        menuToggle?.setAttribute("aria-label", "Open navigation");

    }


    function openMenu() {

        menuToggle?.classList.add("active");

        mobileMenu?.classList.add("open");

        document.body.classList.add("menu-open");

        menuToggle?.setAttribute("aria-expanded", "true");

        menuToggle?.setAttribute("aria-label", "Close navigation");

    }


    menuToggle?.addEventListener("click", () => {

        const isOpen = mobileMenu?.classList.contains("open");

        if (isOpen) {

            closeMenu();

        } else {

            openMenu();

        }

    });


    mobileLinks?.forEach(link => {

        link.addEventListener("click", closeMenu);

    });


    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            closeMenu();

        }

    });


    // ======================================
    // SCROLL REVEAL
    // ======================================

    const revealElements = document.querySelectorAll(".reveal");


    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    }, {

        threshold: 0.12,

        rootMargin: "0px 0px -35px 0px"

    });


    revealElements.forEach(element => {

        revealObserver.observe(element);

    });


    // ======================================
    // ACTIVE NAVIGATION
    // ======================================

    const sections = document.querySelectorAll("main section[id]");

    const navLinks = document.querySelectorAll(".desktop-nav .nav-link");


    const sectionObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                const currentId = entry.target.id;

                navLinks.forEach(link => {

                    link.classList.toggle(

                        "active",

                        link.getAttribute("href") === `#${currentId}`

                    );

                });

            }

        });

    }, {

        rootMargin: "-35% 0px -55% 0px"

    });


    sections.forEach(section => {

        sectionObserver.observe(section);

    });


    // ======================================
    // INTERACTIVE GLOBE
    // ======================================

    const globeStage = document.getElementById("globeStage");


    if (globeStage && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

        let targetX = 0;

        let targetY = 0;

        let currentX = 0;

        let currentY = 0;

        let animationFrame;


        globeStage.addEventListener("pointermove", event => {

            const rect = globeStage.getBoundingClientRect();

            const centerX = rect.left + rect.width / 2;

            const centerY = rect.top + rect.height / 2;

            targetX = (event.clientX - centerX) / rect.width * 18;

            targetY = (event.clientY - centerY) / rect.height * 18;

        });


        globeStage.addEventListener("pointerleave", () => {

            targetX = 0;

            targetY = 0;

        });


        function animateGlobe() {

            currentX += (targetX - currentX) * 0.06;

            currentY += (targetY - currentY) * 0.06;

            globeStage.style.setProperty(

                "--globe-move-x",

                `${currentX}px`

            );

            globeStage.style.setProperty(

                "--globe-move-y",

                `${currentY}px`

            );


            const globe = globeStage.querySelector(".globe");

            if (globe) {

                globe.style.marginLeft = `${currentX}px`;

                globe.style.marginTop = `${currentY}px`;

            }


            animationFrame = requestAnimationFrame(animateGlobe);

        }


        animateGlobe();


        document.addEventListener("visibilitychange", () => {

            if (document.hidden) {

                cancelAnimationFrame(animationFrame);

            } else {

                cancelAnimationFrame(animationFrame);

                animateGlobe();

            }

        });

    }


    // ======================================
    // SMOOTH ANCHOR NAVIGATION
    // ======================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {

                event.preventDefault();

                return;

            }

            const target = document.querySelector(targetId);

            if (target) {

                event.preventDefault();

                target.scrollIntoView({

                    behavior: "smooth",

                    block: "start"

                });

            }

        });

    });


    // ======================================
    // PROJECT CARD STAGGER
    // ======================================

    const projectCards = document.querySelectorAll(".project-card");

    projectCards.forEach((card, index) => {

        card.style.transitionDelay = `${(index % 3) * 120}ms`;

    });


    // ======================================
    // RESET ANIMATION DELAYS ON RESIZE
    // ======================================

    window.addEventListener("resize", () => {

        if (window.innerWidth > 850) {

            closeMenu();

        }

    });


    console.log(
        "KRAHTOZ AFRICA LIMITED | DIGITAL EXPERIENCE INITIALISED"
    );


});
