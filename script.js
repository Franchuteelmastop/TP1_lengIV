document.addEventListener("DOMContentLoaded", () => {
    const fileInput = document.getElementById("fileInput");
    const preview = document.getElementById("preview");
    const message = document.getElementById("message");

    fileInput.addEventListener("change", (event) => {
        const file = event.target.files[0];

        if (!file) {
            message.textContent = "No se seleccionó ningún archivo.";
            preview.style.display = "none";
            return;
        }

        if (!file.type.startsWith("image/")) {
            message.textContent = "El archivo seleccionado no es una imagen.";
            preview.style.display = "none";
            return;
        }

        const reader = new FileReader();

        reader.onload = (e) => {
            preview.src = e.target.result;
            preview.style.display = "block";
            message.textContent = "Imagen cargada correctamente.";
        };

        reader.readAsDataURL(file);
    });
});
