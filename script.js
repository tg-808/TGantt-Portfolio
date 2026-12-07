const designLightbox = document.querySelector("#design-lightbox");
const designLightboxImage = designLightbox.querySelector(".design-lightbox-image");
const designImageButtons = [...document.querySelectorAll(".design-image-button")];
const designLightboxNavigation = [...designLightbox.querySelectorAll(".design-lightbox-nav")];
let currentDesignIndex = 0;

if (designImageButtons.length < 2) {
    designLightboxNavigation.forEach((button) => {
        button.hidden = true;
    });
}

const showDesignImage = (index) => {
    currentDesignIndex = (index + designImageButtons.length) % designImageButtons.length;
    const sourceImage = designImageButtons[currentDesignIndex].querySelector("img");
    designLightboxImage.src = sourceImage.currentSrc || sourceImage.src;
    designLightboxImage.alt = sourceImage.alt;
};

designImageButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
        showDesignImage(index);
        designLightbox.showModal();
    });
});

designLightbox.querySelector("[data-lightbox-previous]").addEventListener("click", () => {
    showDesignImage(currentDesignIndex - 1);
});

designLightbox.querySelector("[data-lightbox-next]").addEventListener("click", () => {
    showDesignImage(currentDesignIndex + 1);
});

designLightbox.querySelector(".design-lightbox-close").addEventListener("click", () => {
    designLightbox.close();
});

designLightbox.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
        event.preventDefault();
        showDesignImage(currentDesignIndex - 1);
    } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showDesignImage(currentDesignIndex + 1);
    }
});

designLightbox.addEventListener("click", (event) => {
    if (event.target === designLightbox) {
        designLightbox.close();
    }
});

const surveyQuoteCarousel = document.querySelector("[data-quote-carousel]");

if (surveyQuoteCarousel) {
    const quoteTabs = [...surveyQuoteCarousel.querySelectorAll("[data-quote-tab]")];
    const quotePanels = [...surveyQuoteCarousel.querySelectorAll("[data-quote-panel]")];
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let activeQuoteIndex = 0;
    let rotationTimer;

    const stopQuoteRotation = () => {
        window.clearInterval(rotationTimer);
    };

    const showQuote = (index) => {
        activeQuoteIndex = (index + quoteTabs.length) % quoteTabs.length;

        quoteTabs.forEach((tab, tabIndex) => {
            const isActive = tabIndex === activeQuoteIndex;
            tab.setAttribute("aria-selected", String(isActive));
            tab.tabIndex = isActive ? 0 : -1;
            quotePanels[tabIndex].hidden = !isActive;
        });
    };

    const startQuoteRotation = () => {
        stopQuoteRotation();

        if (prefersReducedMotion.matches || quoteTabs.length < 2) {
            return;
        }

        rotationTimer = window.setInterval(() => {
            showQuote(activeQuoteIndex + 1);
        }, 5000);
    };

    quoteTabs.forEach((tab, index) => {
        tab.addEventListener("click", () => {
            showQuote(index);
        });

        tab.addEventListener("keydown", (event) => {
            let nextIndex;

            if (event.key === "ArrowRight") {
                nextIndex = (index + 1) % quoteTabs.length;
            } else if (event.key === "ArrowLeft") {
                nextIndex = (index - 1 + quoteTabs.length) % quoteTabs.length;
            } else if (event.key === "Home") {
                nextIndex = 0;
            } else if (event.key === "End") {
                nextIndex = quoteTabs.length - 1;
            }

            if (nextIndex !== undefined) {
                event.preventDefault();
                showQuote(nextIndex);
                quoteTabs[nextIndex].focus();
            }
        });
    });

    surveyQuoteCarousel.addEventListener("mouseenter", stopQuoteRotation);
    surveyQuoteCarousel.addEventListener("mouseleave", () => {
        if (!surveyQuoteCarousel.contains(document.activeElement)) {
            startQuoteRotation();
        }
    });
    surveyQuoteCarousel.addEventListener("focusin", stopQuoteRotation);
    surveyQuoteCarousel.addEventListener("focusout", (event) => {
        if (!surveyQuoteCarousel.contains(event.relatedTarget)) {
            startQuoteRotation();
        }
    });

    startQuoteRotation();
}
