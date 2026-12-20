// Runs after the portfolio HTML is loaded.
document.addEventListener("DOMContentLoaded", () => {
    // Finds every editable placeholder and adds a browser tooltip when hovered.
    document.querySelectorAll("[data-placeholder-edit]").forEach(element => {
        element.setAttribute("title", "Editable placeholder");
    });
});
