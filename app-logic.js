// ===== CẤU HÌNH =====
const REQUIRED_IMAGES = 30;

const fileInput = document.getElementById("file-input");

let sphereImages = [];


// ===== UPLOAD ẢNH =====
fileInput.addEventListener("change", async (e) => {

    const files = e.target.files;
    if (!files.length) return;

    const status = createStatus();

    for (let i = 0; i < files.length; i++) {

        status.innerText = `Đang xử lý ${i + 1}/${files.length}`;

        const compressedBlob = await compressImage(files[i]);

        const url = URL.createObjectURL(compressedBlob);

        sphereImages.push(url);
    }

    status.innerText = "Đã nén xong ảnh";

    // Kiểm tra đủ ảnh
    if (sphereImages.length < REQUIRED_IMAGES) {

        status.innerText =
            `Cần ít nhất ${REQUIRED_IMAGES} ảnh\nHiện có ${sphereImages.length}`;

        setTimeout(() => status.remove(), 3000);

        return;
    }

    // cập nhật vào config
    window.APP_CONFIG.sphereImages = sphereImages;

    status.innerText = "Đang cập nhật hiệu ứng...";

    // cập nhật texture sphere
    if (typeof updateTextures === "function") {
        updateTextures(sphereImages);
    }

    setTimeout(() => status.remove(), 2000);

});


// ===== NÉN ẢNH =====
async function compressImage(file) {

    return new Promise((resolve) => {

        const reader = new FileReader();

        reader.onload = (e) => {

            const img = new Image();

            img.onload = () => {

                const canvas = document.createElement("canvas");

                const MAX_WIDTH = 600;

                const scale = MAX_WIDTH / img.width;

                canvas.width = MAX_WIDTH;
                canvas.height = img.height * scale;

                const ctx = canvas.getContext("2d");

                ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

                canvas.toBlob(
                    (blob) => resolve(blob),
                    "image/jpeg",
                    0.65
                );

            };

            img.src = e.target.result;
        };

        reader.readAsDataURL(file);

    });

}


// ===== UI STATUS =====
function createStatus() {

    const div = document.createElement("div");

    div.style.cssText = `
        position:fixed;
        top:40px;
        left:0;
        width:100%;
        text-align:center;
        color:white;
        z-index:9999;
        font-size:18px;
        font-family:sans-serif;
    `;

    div.innerText = "Đang xử lý...";

    document.body.appendChild(div);

    return div;

}