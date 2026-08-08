//==================================================
// GEHLOT STONE ART
// JAVASCRIPT PART 1/2
// GALLERY + FAQ + MOBILE MENU
//==================================================


document.addEventListener("DOMContentLoaded", () => {


    //==================================================
    // MOBILE NAVIGATION
    //==================================================

    const menuBtn = document.querySelector(".menu-btn");
    const nav = document.querySelector("nav");

    if (menuBtn && nav) {

        menuBtn.addEventListener("click", () => {

            nav.classList.toggle("mobile-active");

            const icon = menuBtn.querySelector("i");

            if (nav.classList.contains("mobile-active")) {

                icon.classList.remove("fa-bars");

                icon.classList.add("fa-xmark");

            } else {

                icon.classList.remove("fa-xmark");

                icon.classList.add("fa-bars");

            }

        });


        // Close mobile menu when link is clicked

        const navLinks =
            nav.querySelectorAll("a");

        navLinks.forEach(link => {

            link.addEventListener("click", () => {

                nav.classList.remove("mobile-active");

                const icon =
                    menuBtn.querySelector("i");

                icon.classList.remove("fa-xmark");

                icon.classList.add("fa-bars");

            });

        });

    }



    //==================================================
    // GALLERY SLIDER
    //==================================================

    const galleryTrack =
        document.querySelector(".gallery-track");

    const gallerySlides =
        document.querySelectorAll(".gallery-slide");

    const prevBtn =
        document.querySelector(".gallery-prev");

    const nextBtn =
        document.querySelector(".gallery-next");

    const galleryDots =
        document.querySelectorAll(".gallery-dot");


    if (
        galleryTrack &&
        gallerySlides.length > 0
    ) {


        let currentSlide = 0;

        let autoSlide;


        //==================================================
        // SHOW SLIDE
        //==================================================

        function showSlide(index) {

            if (index >= gallerySlides.length) {

                currentSlide = 0;

            } else if (index < 0) {

                currentSlide =
                    gallerySlides.length - 1;

            } else {

                currentSlide = index;

            }


            galleryTrack.style.transform =
                `translateX(-${currentSlide * 100}%)`;


            // Active slide

            gallerySlides.forEach((slide, i) => {

                slide.classList.toggle(
                    "active",
                    i === currentSlide
                );

            });


            // Active dot

            galleryDots.forEach((dot, i) => {

                dot.classList.toggle(
                    "active",
                    i === currentSlide
                );

            });

        }



        //==================================================
        // NEXT SLIDE
        //==================================================

        function nextSlide() {

            showSlide(currentSlide + 1);

        }



        //==================================================
        // PREVIOUS SLIDE
        //==================================================

        function previousSlide() {

            showSlide(currentSlide - 1);

        }



        //==================================================
        // NEXT BUTTON
        //==================================================

        if (nextBtn) {

            nextBtn.addEventListener(
                "click",
                () => {

                    nextSlide();

                    restartAutoSlide();

                }
            );

        }



        //==================================================
        // PREVIOUS BUTTON
        //==================================================

        if (prevBtn) {

            prevBtn.addEventListener(
                "click",
                () => {

                    previousSlide();

                    restartAutoSlide();

                }
            );

        }



        //==================================================
        // DOT NAVIGATION
        //==================================================

        galleryDots.forEach((dot, index) => {

            dot.addEventListener(
                "click",
                () => {

                    showSlide(index);

                    restartAutoSlide();

                }
            );

        });



        //==================================================
        // AUTO SLIDE
        //==================================================

        function startAutoSlide() {

            autoSlide =
                setInterval(() => {

                    nextSlide();

                }, 4000);

        }



        //==================================================
        // RESTART AUTO SLIDE
        //==================================================

        function restartAutoSlide() {

            clearInterval(autoSlide);

            startAutoSlide();

        }



        //==================================================
        // PAUSE ON HOVER
        //==================================================

        galleryTrack.addEventListener(
            "mouseenter",
            () => {

                clearInterval(autoSlide);

            }
        );


        galleryTrack.addEventListener(
            "mouseleave",
            () => {

                startAutoSlide();

            }
        );



        //==================================================
        // TOUCH / SWIPE SUPPORT
        //==================================================

        let touchStartX = 0;

        let touchEndX = 0;


        galleryTrack.addEventListener(
            "touchstart",
            (event) => {

                touchStartX =
                    event.changedTouches[0].screenX;

            },
            { passive: true }
        );


        galleryTrack.addEventListener(
            "touchend",
            (event) => {

                touchEndX =
                    event.changedTouches[0].screenX;

                handleSwipe();

            },
            { passive: true }
        );


        function handleSwipe() {

            const swipeDistance =
                touchStartX - touchEndX;


            if (Math.abs(swipeDistance) < 50) {

                return;

            }


            if (swipeDistance > 0) {

                nextSlide();

            } else {

                previousSlide();

            }


            restartAutoSlide();

        }



        //==================================================
        // INITIALIZE GALLERY
        //==================================================

        showSlide(0);

        startAutoSlide();

    }



    //==================================================
    // FAQ ACCORDION
    //==================================================

    const faqItems =
        document.querySelectorAll(".faq-item");


    faqItems.forEach(item => {

        const question =
            item.querySelector(".faq-question");

        const answer =
            item.querySelector(".faq-answer");


        if (!question || !answer) {

            return;

        }


        question.addEventListener(
            "click",
            () => {


                // Close other FAQ items

                faqItems.forEach(otherItem => {

                    if (otherItem !== item) {

                        otherItem.classList.remove(
                            "active"
                        );


                        const otherAnswer =
                            otherItem.querySelector(
                                ".faq-answer"
                            );


                        if (otherAnswer) {

                            otherAnswer.style.maxHeight =
                                null;

                        }

                    }

                });


                // Toggle current item

                item.classList.toggle("active");


                if (item.classList.contains("active")) {

                    answer.style.maxHeight =
                        answer.scrollHeight + "px";

                } else {

                    answer.style.maxHeight =
                        null;

                }

            }
        );

    });



    //==================================================
    // SMOOTH SCROLL
    //==================================================

    const smoothLinks =
        document.querySelectorAll(
            'a[href^="#"]'
        );


    smoothLinks.forEach(link => {

        link.addEventListener(
            "click",
            function(event) {

                const targetId =
                    this.getAttribute("href");


                if (
                    !targetId ||
                    targetId === "#"
                ) {

                    return;

                }


                const target =
                    document.querySelector(targetId);


                if (!target) {

                    return;

                }


                event.preventDefault();


                const navbar =
                    document.querySelector(".navbar");


                const navbarHeight =
                    navbar
                        ? navbar.offsetHeight
                        : 0;


                const targetPosition =
                    target.getBoundingClientRect().top +
                    window.pageYOffset -
                    navbarHeight;


                window.scrollTo({

                    top: targetPosition,

                    behavior: "smooth"

                });

            }
        );

    });



    //==================================================
    // ACTIVE NAVIGATION ON SCROLL
    //==================================================

    const sections =
        document.querySelectorAll(
            "section[id]"
        );


    const navigationLinks =
        document.querySelectorAll(
            "nav ul li a"
        );


    function updateActiveNavigation() {

        const scrollPosition =
            window.scrollY + 150;


        let currentSection = "";


        sections.forEach(section => {

            const sectionTop =
                section.offsetTop;

            const sectionHeight =
                section.offsetHeight;


            if (
                scrollPosition >= sectionTop &&
                scrollPosition <
                sectionTop + sectionHeight
            ) {

                currentSection =
                    section.getAttribute("id");

            }

        });


        navigationLinks.forEach(link => {

            link.classList.remove("active");


            const href =
                link.getAttribute("href");


            if (
                href === `#${currentSection}`
            ) {

                link.classList.add("active");

            }

        });

    }


    window.addEventListener(
        "scroll",
        updateActiveNavigation
    );


    updateActiveNavigation();



    //==================================================
    // NAVBAR SHADOW ON SCROLL
    //==================================================

    const navbar =
        document.querySelector(".navbar");


    function navbarScrollEffect() {

        if (!navbar) {

            return;

        }


        if (window.scrollY > 30) {

            navbar.classList.add(
                "navbar-scrolled"
            );

        } else {

            navbar.classList.remove(
                "navbar-scrolled"
            );

        }

    }


    window.addEventListener(
        "scroll",
        navbarScrollEffect
    );


    navbarScrollEffect();


}); //==================================================
// GEHLOT STONE ART
// JAVASCRIPT PART 2/2
// FORM + VIDEO + ANIMATIONS + FINAL POLISH
//==================================================


document.addEventListener("DOMContentLoaded", () => {


    //==================================================
    // CONTACT FORM
    //==================================================

    const contactForm =
        document.querySelector(".contact-form form");


    if (contactForm) {

        contactForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();


                const name =
                    contactForm
                        .querySelector('[name="name"]')
                        ?.value.trim();


                const phone =
                    contactForm
                        .querySelector('[name="phone"]')
                        ?.value.trim();


                const email =
                    contactForm
                        .querySelector('[name="email"]')
                        ?.value.trim();


                const service =
                    contactForm
                        .querySelector('[name="service"]')
                        ?.value.trim();


                const message =
                    contactForm
                        .querySelector('[name="message"]')
                        ?.value.trim();



                // Basic validation

                if (!name || !phone) {

                    alert(
                        "Please enter your name and phone number."
                    );

                    return;

                }


                // Create WhatsApp message

                let whatsappMessage =
                    `Hello Gehlot Stone Art,%0A%0A`;


                whatsappMessage +=
                    `Name: ${encodeURIComponent(name)}%0A`;


                whatsappMessage +=
                    `Phone: ${encodeURIComponent(phone)}%0A`;


                if (email) {

                    whatsappMessage +=
                        `Email: ${encodeURIComponent(email)}%0A`;

                }


                if (service) {

                    whatsappMessage +=
                        `Requirement: ${encodeURIComponent(service)}%0A`;

                }


                if (message) {

                    whatsappMessage +=
                        `Project Details: ${encodeURIComponent(message)}%0A`;

                }


                whatsappMessage +=
                    `%0AI would like to discuss my stonework project with you.`;



                // WhatsApp URL

                const whatsappURL =
                    `https://wa.me/919928407279?text=${whatsappMessage}`;


                window.open(
                    whatsappURL,
                    "_blank"
                );


                // Reset form

                contactForm.reset();

            }
        );

    }



    //==================================================
    // HERO VIDEO
    //==================================================

    const heroVideo =
        document.querySelector(".hero-bg-video");


    if (heroVideo) {

        // Try to play automatically

        const playVideo = () => {

            heroVideo.play().catch(() => {

                // Browser may block autoplay.
                // Video remains available as background.

            });

        };


        playVideo();


        // Retry after page becomes visible

        document.addEventListener(
            "visibilitychange",
            () => {

                if (
                    document.visibilityState === "visible"
                ) {

                    playVideo();

                }

            }
        );

    }



    //==================================================
    // SCROLL REVEAL ANIMATION
    //==================================================

    const revealElements =
        document.querySelectorAll(
            ".about-grid, " +
            ".about-stat, " +
            ".craft-card, " +
            ".service-card, " +
            ".why-card, " +
            ".process-card, " +
            ".review-card, " +
            ".faq-item, " +
            ".info-card, " +
            ".contact-form"
        );


    if (
        revealElements.length &&
        "IntersectionObserver" in window
    ) {


        revealElements.forEach(element => {

            element.classList.add(
                "reveal-element"
            );

        });


        const revealObserver =
            new IntersectionObserver(
                (entries, observer) => {

                    entries.forEach(entry => {

                        if (
                            entry.isIntersecting
                        ) {

                            entry.target.classList.add(
                                "reveal-visible"
                            );


                            observer.unobserve(
                                entry.target
                            );

                        }

                    });

                },
                {
                    threshold: 0.12
                }
            );


        revealElements.forEach(element => {

            revealObserver.observe(element);

        });

    }



    //==================================================
    // GALLERY KEYBOARD CONTROL
    //==================================================

    const gallery =
        document.querySelector(".gallery-slider");


    if (gallery) {

        document.addEventListener(
            "keydown",
            (event) => {


                // Don't interfere while typing

                const activeElement =
                    document.activeElement;


                const isTyping =
                    activeElement &&
                    (
                        activeElement.tagName === "INPUT" ||
                        activeElement.tagName === "TEXTAREA" ||
                        activeElement.tagName === "SELECT"
                    );


                if (isTyping) {

                    return;

                }


                const nextBtn =
                    document.querySelector(
                        ".gallery-next"
                    );


                const prevBtn =
                    document.querySelector(
                        ".gallery-prev"
                    );


                if (
                    event.key === "ArrowRight" &&
                    nextBtn
                ) {

                    nextBtn.click();

                }


                if (
                    event.key === "ArrowLeft" &&
                    prevBtn
                ) {

                    prevBtn.click();

                }

            }
        );

    }



    //==================================================
    // DISABLE RIGHT CLICK ON GALLERY IMAGES
    //==================================================

    const galleryImages =
        document.querySelectorAll(
            ".gallery-slide img"
        );


    galleryImages.forEach(image => {

        image.addEventListener(
            "contextmenu",
            event => {

                event.preventDefault();

            }
        );

    });



    //==================================================
    // YEAR AUTO UPDATE
    //==================================================

    const copyrightText =
        document.querySelector(
            ".copyright p strong"
        );


    // Current year is already written in HTML.
    // This keeps the year updated automatically.

    const currentYear =
        new Date().getFullYear();


    const copyrightParagraph =
        document.querySelector(
            ".copyright p"
        );


    if (copyrightParagraph) {

        copyrightParagraph.innerHTML =
            copyrightParagraph.innerHTML.replace(
                /\b20\d{2}\b/,
                currentYear
            );

    }



    //==================================================
    // SCROLL TO TOP
    //==================================================

    const scrollTopButton =
        document.createElement("button");


    scrollTopButton.className =
        "scroll-top";


    scrollTopButton.setAttribute(
        "aria-label",
        "Scroll to top"
    );


    scrollTopButton.innerHTML =
        '<i class="fa-solid fa-chevron-up"></i>';


    document.body.appendChild(
        scrollTopButton
    );


    window.addEventListener(
        "scroll",
        () => {

            if (window.scrollY > 500) {

                scrollTopButton.classList.add(
                    "show"
                );

            } else {

                scrollTopButton.classList.remove(
                    "show"
                );

            }

        }
    );


    scrollTopButton.addEventListener(
        "click",
        () => {

            window.scrollTo({

                top: 0,

                behavior: "smooth"

            });

        }
    );



    //==================================================
    // PREVENT EMPTY HASH JUMP
    //==================================================

    document
        .querySelectorAll('a[href="#"]')
        .forEach(link => {

            link.addEventListener(
                "click",
                event => {

                    event.preventDefault();

                }
            );

        });



    //==================================================
    // PHONE NUMBER CLEANUP
    //==================================================

    document
        .querySelectorAll(
            'a[href^="tel:"]'
        )
        .forEach(link => {

            link.setAttribute(
                "aria-label",
                "Call Gehlot Stone Art"
            );

        });



    //==================================================
    // WHATSAPP LINKS
    //==================================================

    document
        .querySelectorAll(
            'a[href*="wa.me"]'
        )
        .forEach(link => {

            link.setAttribute(
                "rel",
                "noopener noreferrer"
            );

        });



    //==================================================
    // CONSOLE MESSAGE
    //==================================================

    console.log(
        "Gehlot Stone Art website loaded successfully."
    );

});
