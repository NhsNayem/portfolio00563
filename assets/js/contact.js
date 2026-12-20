// Wait until the page is ready before attaching the form submission handler.
document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector("#contactForm");
    if (!form) return;

    form.addEventListener("submit", async event => {
        event.preventDefault();

        // Browser validation checks required fields and email formats.
        if (!form.checkValidity()) {
            event.stopPropagation();
            form.classList.add("was-validated");
            return;
        }

        const status = document.querySelector("#formStatus");
        const endpoint = form.dataset.formEndpoint;
        const notConfigured = !endpoint || endpoint === "YOUR_SECURE_FORM_ENDPOINT";

        // Stop safely if no real HTTPS submission service has been configured.
        if (notConfigured) {
            status.textContent = "Validation passed. A secure HTTPS form endpoint is not configured yet, so no message was sent.";
            status.className = "alert alert-warning mt-3";
            return;
        }

        // Convert the endpoint string to a URL and report malformed addresses.
        let endpointUrl;
        try {
            endpointUrl = new URL(endpoint, window.location.href);
        } catch {
            status.textContent = "The configured form endpoint is invalid.";
            status.className = "alert alert-danger mt-3";
            return;
        }

        // Production submissions must use HTTPS rather than an insecure HTTP endpoint.
        if (endpointUrl.protocol === "http:" && endpointUrl.hostname !== "localhost") {
            status.textContent = "For security, use an HTTPS form endpoint.";
            status.className = "alert alert-danger mt-3";
            return;
        }

        status.textContent = "Sending...";
        status.className = "alert alert-info mt-3";

        try {
            // Convert form fields into JSON and send them asynchronously with fetch.
            const response = await fetch(endpointUrl.href, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(Object.fromEntries(new FormData(form).entries()))
            });

            if (!response.ok) throw new Error("Submission failed");

            status.textContent = "Thank you. Your message was submitted.";
            status.className = "alert alert-success mt-3";
            form.reset();
            form.classList.remove("was-validated");
        } catch {
            status.textContent = "The message could not be submitted. Please email nhsnayem6@gmail.com directly.";
            status.className = "alert alert-danger mt-3";
        }
    });
});
