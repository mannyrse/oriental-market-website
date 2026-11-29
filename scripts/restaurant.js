// Restaurant popup: a floating button opens a small <dialog>
(function () {
    const button = document.querySelector(".restaurant-button");
    const dialog = document.getElementById("restaurant-dialog");

    if (!button || !dialog) {
        return;
    }

    if (typeof dialog.showModal !== "function") {
        button.hidden = true;
        return;
    }

    const closeButton = dialog.querySelector(".restaurant-close");

    button.addEventListener("click", function () {
        dialog.showModal();
    });

    closeButton.addEventListener("click", function () {
        dialog.close();
    });

    dialog.addEventListener("click", function (event) {
        if (event.target === dialog) {
            dialog.close();
        }
    });
})();