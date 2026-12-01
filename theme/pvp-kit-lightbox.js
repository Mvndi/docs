document.addEventListener("click", event => {
    const image = event.target.closest(".pvp-kit-images img");

    if (!image) return;

    // Create the dialog the first time an image is clicked.
    let dialog = document.querySelector(".pvp-kit-lightbox");

    if (!dialog) {
        dialog = document.createElement("dialog");
        dialog.className = "pvp-kit-lightbox";

        dialog.innerHTML = `
            <figure>
                <img>
                <figcaption></figcaption>
            </figure>
        `;

        document.body.appendChild(dialog);

        // Close when clicking the enlarged image.
        dialog.querySelector("img").addEventListener("click", () => {
            dialog.close();
        });

        // Close when clicking outside the image.
        dialog.addEventListener("click", event => {
            if (event.target === dialog) {
                dialog.close();
            }
        });
    }

    const enlargedImage = dialog.querySelector("img");
    const caption = dialog.querySelector("figcaption");

    enlargedImage.src = image.src;
    enlargedImage.alt = image.alt;

    caption.textContent = image.alt;

    dialog.showModal();
});