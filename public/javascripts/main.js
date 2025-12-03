document.addEventListener("DOMContentLoaded", () => {
    const aboutBtn = document.getElementById("aboutBtn");
    const dialog = document.getElementById("aboutDialog");
    const closeBtn = document.getElementById("closeDialogBtn");

    if (aboutBtn && dialog && closeBtn) {
        aboutBtn.addEventListener("click", () => dialog.showModal());
        closeBtn.addEventListener("click", () => dialog.close());

        dialog.addEventListener("cancel", (e) => {
            e.preventDefault();
            dialog.close();
        });
    }
});
