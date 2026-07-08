document.addEventListener("DOMContentLoaded", function () {
    const dropzone = document.getElementById("dropzone");
    const fileInput = document.getElementById("main_image");
    const filenameLabel = document.getElementById("dz-filename");
    const form = document.getElementById("upload-form");
    const submitBtn = document.getElementById("submit-btn");

    if (dropzone && fileInput) {
        ["dragenter", "dragover"].forEach((evt) =>
            dropzone.addEventListener(evt, (e) => {
                e.preventDefault();
                dropzone.classList.add("dragover");
            })
        );
        ["dragleave", "drop"].forEach((evt) =>
            dropzone.addEventListener(evt, (e) => {
                e.preventDefault();
                dropzone.classList.remove("dragover");
            })
        );
        dropzone.addEventListener("drop", (e) => {
            const files = e.dataTransfer.files;
            if (files.length) {
                fileInput.files = files;
                updateFilename();
            }
        });
        fileInput.addEventListener("change", updateFilename);

        function updateFilename() {
            if (fileInput.files.length) {
                filenameLabel.textContent = "Selected: " + fileInput.files[0].name;
            }
        }
    }

    // Toggle background mode option panels
    const modeRadios = document.querySelectorAll('input[name="bg_mode"]');
    const panels = {
        solid: document.getElementById("solid-options"),
        template: document.getElementById("template-options"),
        custom: document.getElementById("custom-options"),
    };

    function updatePanels() {
        const selected = document.querySelector('input[name="bg_mode"]:checked');
        Object.entries(panels).forEach(([key, el]) => {
            if (!el) return;
            el.style.display = selected && selected.value === key ? "block" : "none";
        });
    }
    modeRadios.forEach((r) => r.addEventListener("change", updatePanels));
    updatePanels();

    // Loading state on submit
    if (form && submitBtn) {
        form.addEventListener("submit", function () {
            submitBtn.disabled = true;
            submitBtn.querySelector(".btn-text").textContent = "Processing... please wait";
        });
    }
});
