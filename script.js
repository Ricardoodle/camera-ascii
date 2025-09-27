const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const asciiOutput = document.getElementById('ascii-output');
const ctx = canvas.getContext('2d', { willReadFrequently: true });

const DENSITY_MAP = "$@B%8&WM#*oahkbdpqwmZO0QLCJUYXzcvunxrjft/\\|()1{}[]?-_+~<>i!lI;:,\\\"^`'. ";

async function setupCamera() {
    try {
        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        video.srcObject = stream;
    } catch (err) {
        alert("Could not access the camera. Please allow camera access and refresh the page.");
        console.error("Error accessing camera: ", err);
    }
}

function renderAsciiFrame() {
    const width = 120;
    const height = 80;
    canvas.width = width;
    canvas.height = height;

    ctx.drawImage(video, 0, 0, width, height);
    const imageData = ctx.getImageData(0, 0, width, height).data;

    let asciiImage = '';
    for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
            const i = (y * width + x) * 4;
            const r = imageData[i];
            const g = imageData[i + 1];
            const b = imageData[i + 2];

            const brightness = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

            const densityIndex = Math.floor(brightness * (DENSITY_MAP.length - 1));
            const char = DENSITY_MAP[densityIndex];
            asciiImage += char;
        }
        asciiImage += '\n';
    }

    asciiOutput.textContent = asciiImage;
}

setupCamera();

video.addEventListener('play', () => {
    setInterval(renderAsciiFrame, 33);
});