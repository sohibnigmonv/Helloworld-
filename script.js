// --- 1. FON UCHUN MATRIX RAQAMLI YOMG'IR EFFEKTI ---
const canvas = document.getElementById('matrixBackground');
const ctx = canvas.getContext('2d');

// Canvas o'lchamini ekran bo'yicha sozlash
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Klaviaturadagi chiziq va simvollar to'plami
const alphabet = "|||||/////\\\\\\\=====------______------++++++******";
const fontSize = 14;
const columns = canvas.width / fontSize;
const rainDrops = Array(Math.floor(columns)).fill(1);

function drawMatrix() {
    ctx.fillStyle = 'rgba(3, 7, 18, 0.05)'; // Iz qoldirish effekti
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#1f2937'; // Chiziqlar rangi
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            rainDrops[i] = 0;
        }
        rainDrops[i]++;
    }
}
setInterval(drawMatrix, 30);


// --- 2. ISMLARNI CHIZIQLARDAN GENERATSIYA QILISH (CYBER GENERATOR) ---
// Har bir ism klaviatura chiziqlari bilan qanday yasalishi sxemasi
const customNames = {
    MUBANA: "M_U_B_A_N_A",
    MUHLASA: "M-U-H-L-A-S-A",
    FARZANA: "F_A_R_Z_A_N_A"
};

// Tasodifiy chiziqlar generatori
const lineChars = ["_", "-", "/", "\\", "|", "="];

function scrambleName(elementId, finalName) {
    let iteration = 0;
    const element = document.getElementById(elementId);
    clearInterval(element.interval);

    element.interval = setInterval(() => {
        element.innerText = finalName
            .split("")
            .map((char, index) => {
                if (index < iteration) {
                    return finalName[index]; // To'g'ri harf/chiziq joylashadi
                }
                return lineChars[Math.floor(Math.random() * lineChars.length)]; // Random chiziq o'ynab turadi
            })
            .join("");

        if (iteration >= finalName.length) {
            clearInterval(element.interval);
        }
        iteration += 1 / 3; // Tezlik koeffitsiyenti
    }, 40);
}

// Sahifa ilk bor yuklanganda avtomatik yig'ilish
document.addEventListener("DOMContentLoaded", () => {
    scrambleName("mubana-text", customNames.MUBANA);
    setTimeout(() => scrambleName("muhlasa-text", customNames.MUHLASA), 300);
    setTimeout(() => scrambleName("farzana-text", customNames.FARZANA), 600);
});

// Kartochkalar bosilganda effektni qaytadan ishga tushirish (Reboot)
document.querySelectorAll('.interactive-card').forEach(card => {
    card.addEventListener('click', function() {
        const nameKey = this.getAttribute('data-name');
        const targetId = nameKey.toLowerCase() + "-text";
        scrambleName(targetId, customNames[nameKey]);
    });
});