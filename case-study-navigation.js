document.addEventListener("DOMContentLoaded", () => {
    const caseContents = document.querySelector(".case-contents");
    const contactSection = document.querySelector(".contact-section");

    if (!caseContents || !contactSection) {
        return;
    }

    const caseSections = [...caseContents.querySelectorAll("a[href^='#']")]
        .map((link) => ({
            link,
            section: document.getElementById(link.hash.slice(1))
        }))
        .filter(({ section }) => section);

    const updateActiveCaseLink = () => {
        if (caseSections.length === 0) {
            return;
        }

        const activationLine = window.innerHeight * 0.35;
        let activeSection = caseSections[0].section;

        for (const { section } of caseSections) {
            if (section.getBoundingClientRect().top <= activationLine) {
                activeSection = section;
            } else {
                break;
            }
        }

        caseSections.forEach(({ link, section }) => {
            if (section === activeSection) {
                link.setAttribute("aria-current", "location");
            } else {
                link.removeAttribute("aria-current");
            }
        });
    };

    let lastScrollY = window.scrollY;

    const updateCaseContentsVisibility = () => {
        const currentScrollY = window.scrollY;
        const contactTop = contactSection.getBoundingClientRect().top;

        updateActiveCaseLink();

        if (currentScrollY > lastScrollY && contactTop <= window.innerHeight) {
            caseContents.classList.add("is-hidden");
        } else if (currentScrollY < lastScrollY && contactTop > window.innerHeight) {
            caseContents.classList.remove("is-hidden");
        }

        lastScrollY = currentScrollY;
    };

    caseContents.classList.toggle(
        "is-hidden",
        contactSection.getBoundingClientRect().top <= window.innerHeight
    );
    updateActiveCaseLink();
    window.addEventListener("scroll", updateCaseContentsVisibility, { passive: true });
    window.addEventListener("resize", updateActiveCaseLink);
});
