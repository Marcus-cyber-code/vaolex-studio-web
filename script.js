/*==================================================
                    MENÚ MÓVIL
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            navLinks.classList.toggle("active");

        });

    }


    /*==================================================
                        FAQ
    ==================================================*/

    const faqItems = document.querySelectorAll(".faq-item");

    faqItems.forEach((item) => {

        const question = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");

        if (!question || !answer) {
            return;
        }


        question.addEventListener("click", () => {

            const isOpen = item.classList.contains("active");


            /*------------------------------------------
                    CERRAR TODOS LOS FAQ
            ------------------------------------------*/

            faqItems.forEach((otherItem) => {

                otherItem.classList.remove("active");

                const otherAnswer =
                    otherItem.querySelector(".faq-answer");

                if (otherAnswer) {

                    otherAnswer.style.maxHeight = "0px";

                }

            });


            /*------------------------------------------
                    ABRIR FAQ SELECCIONADO
            ------------------------------------------*/

            if (!isOpen) {

                item.classList.add("active");

                answer.style.maxHeight =
                    answer.scrollHeight + "px";

            }

        });

    });

});
/*==================================================
                CARRUSEL INFINITO
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const slider = document.querySelector(".businesses-slider");
    const track = document.querySelector(".businesses-track");

    const prevButton =
        document.querySelector(".businesses-prev");

    const nextButton =
        document.querySelector(".businesses-next");


    if (!slider || !track) {
        return;
    }


    /*==================================================
                DUPLICAR LAS TARJETAS
    ==================================================*/

    const originalCards = Array.from(
        track.querySelectorAll(".business-card")
    );

    if (originalCards.length === 0) {
        return;
    }


    originalCards.forEach((card) => {

        const clone = card.cloneNode(true);

        clone.setAttribute("aria-hidden", "true");

        track.appendChild(clone);

    });


    /*==================================================
                    VARIABLES
    ==================================================*/

    let position = 0;

    let speed = 0.8;

    let animationId;

    let isPaused = false;

    let isDragging = false;

    let startX = 0;

    let startPosition = 0;


    /*==================================================
            CALCULAR ANCHO DE LA PRIMERA TANDA
    ==================================================*/

    const getLoopWidth = () => {

        const firstCard =
            track.querySelector(".business-card");

        if (!firstCard) {
            return 0;
        }

        const cardWidth =
            firstCard.offsetWidth;

        const gap =
            parseFloat(
                window.getComputedStyle(track).gap
            ) || 0;

        return (
            (cardWidth + gap) *
            originalCards.length
        );

    };


    /*==================================================
                    ANIMACIÓN
    ==================================================*/

    const animate = () => {

        if (!isPaused && !isDragging) {

            position -= speed;

            const loopWidth =
                getLoopWidth();


            /*
            Cuando terminamos la primera tanda,
            volvemos exactamente al principio.

            Como la segunda tanda es idéntica,
            el usuario no verá ningún salto.
            */

            if (Math.abs(position) >= loopWidth) {

                position += loopWidth;

            }


            track.style.transform =
                `translate3d(${position}px, 0, 0)`;

        }


        animationId =
            requestAnimationFrame(animate);

    };


    /*==================================================
                    INICIAR
    ==================================================*/

    animate();


    /*==================================================
                    PAUSAR AL PASAR EL RATÓN
    ==================================================*/

    slider.addEventListener("mouseenter", () => {

        isPaused = true;

    });


    slider.addEventListener("mouseleave", () => {

        if (!isDragging) {

            isPaused = false;

        }

    });


    /*==================================================
                    BOTÓN SIGUIENTE
    ==================================================*/

    if (nextButton) {

        nextButton.addEventListener("click", () => {

            const loopWidth =
                getLoopWidth();

            position -= 300;


            if (Math.abs(position) >= loopWidth) {

                position += loopWidth;

            }

            track.style.transform =
                `translate3d(${position}px, 0, 0)`;

        });

    }


    /*==================================================
                    BOTÓN ANTERIOR
    ==================================================*/

    if (prevButton) {

        prevButton.addEventListener("click", () => {

            const loopWidth =
                getLoopWidth();

            position += 300;


            if (position > 0) {

                position -= loopWidth;

            }

            track.style.transform =
                `translate3d(${position}px, 0, 0)`;

        });

    }


    /*==================================================
                    ARRASTRE CON RATÓN
    ==================================================*/

    slider.addEventListener("mousedown", (event) => {

        isDragging = true;

        isPaused = true;

        startX = event.clientX;

        startPosition = position;

        track.style.transition = "none";

    });


    window.addEventListener("mousemove", (event) => {

        if (!isDragging) {
            return;
        }


        const difference =
            event.clientX - startX;


        position =
            startPosition + difference;


        const loopWidth =
            getLoopWidth();


        if (position > 0) {

            position -= loopWidth;

        }


        if (Math.abs(position) >= loopWidth) {

            position += loopWidth;

        }


        track.style.transform =
            `translate3d(${position}px, 0, 0)`;

    });


    window.addEventListener("mouseup", () => {

        if (!isDragging) {
            return;
        }

        isDragging = false;

        isPaused = false;

    });


    /*==================================================
                    TOUCH / MÓVIL
    ==================================================*/

    let touchStartX = 0;

    let touchStartPosition = 0;


    slider.addEventListener(
        "touchstart",
        (event) => {

            touchStartX =
                event.touches[0].clientX;

            touchStartPosition =
                position;

            isDragging = true;

            isPaused = true;

        },
        { passive: true }
    );


    slider.addEventListener(
        "touchmove",
        (event) => {

            if (!isDragging) {
                return;
            }


            const difference =
                event.touches[0].clientX -
                touchStartX;


            position =
                touchStartPosition +
                difference;


            const loopWidth =
                getLoopWidth();


            if (position > 0) {

                position -= loopWidth;

            }


            if (Math.abs(position) >= loopWidth) {

                position += loopWidth;

            }


            track.style.transform =
                `translate3d(${position}px, 0, 0)`;

        },
        { passive: true }
    );


    slider.addEventListener(
        "touchend",
        () => {

            isDragging = false;

            isPaused = false;

        }
    );


    /*==================================================
                    RECALCULAR AL REDIMENSIONAR
    ==================================================*/

    window.addEventListener("resize", () => {

        track.style.transform =
            `translate3d(${position}px, 0, 0)`;

    });

});
/*==================================================
            DESPLEGABLE DE PRECIOS
==================================================*/

document.addEventListener("DOMContentLoaded", () => {

    const priceInfo =
        document.querySelector(".price-info");

    const priceToggle =
        document.querySelector(".price-info-toggle");


    if (!priceInfo || !priceToggle) {
        return;
    }


    priceToggle.addEventListener("click", () => {

        const faqItem =
            priceInfo.closest(".faq-item");

        if (!faqItem) {
            return;
        }


        /*------------------------------------------
                ABRIR / CERRAR TABLA
        ------------------------------------------*/

        const isOpen =
            priceInfo.classList.toggle("active");


        /*------------------------------------------
                CONTROLAR ALTURA DEL FAQ
        ------------------------------------------*/

        if (isOpen) {

            faqItem.classList.add("price-faq-open");

        } else {

            faqItem.classList.remove("price-faq-open");

        }

    });

});