// Runs after the HTML document has loaded, so the page elements exist before JavaScript finds them.
document.addEventListener("DOMContentLoaded", () => {
    // Finds the footer element marked with data-live-clock.
    const clock = document.querySelector("[data-live-clock]");

    // Formats the current date and time and writes it into the clock element.
    const updateClock = () => {
        if (clock) {
            clock.textContent = new Intl.DateTimeFormat(undefined, {
                dateStyle: "full",
                timeStyle: "medium"
            }).format(new Date());
        }
    };

    // Updates the clock immediately and then once every second.
    updateClock();
    setInterval(updateClock, 1000);

    // Makes same-page hash links scroll smoothly instead of jumping.
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener("click", event => {
            const target = document.querySelector(link.getAttribute("href"));

            if (target && target !== document) {
                event.preventDefault();
                target.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    // Shows the back-to-top button after the visitor scrolls 500 pixels.
    const topButton = document.querySelector(".back-to-top");
    window.addEventListener("scroll", () => {
        topButton?.classList.toggle("show", window.scrollY > 500);
    });

    // Scrolls the page to the top with a smooth animation when the button is clicked.
    topButton?.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Populates the shared training and certification modal from each card button.
    const certificationModal = document.querySelector("#certificationModal");
    certificationModal?.addEventListener("show.bs.modal", event => {
        const trigger = event.relatedTarget;

        if (!trigger) {
            return;
        }

        const title = trigger.dataset.title || "Certification";
        certificationModal.querySelector("[data-cert-title]").textContent = title;
        certificationModal.querySelector("[data-cert-provider]").textContent = trigger.dataset.provider || "";
        certificationModal.querySelector("[data-cert-description]").textContent = trigger.dataset.description || "";
        certificationModal.querySelector("[data-cert-date]").textContent = trigger.dataset.date || "";
        certificationModal.querySelector("[data-cert-credential]").href = trigger.dataset.credential || "#";
        certificationModal.querySelector("#certificationModalLabel").textContent = title;
    });
});
