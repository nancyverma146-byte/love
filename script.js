// 1️⃣ Enter Button & Music
document.getElementById('enter-btn').addEventListener('click', () => {
    document.getElementById('welcome-screen').style.display = 'none';
    document.getElementById('main-content').style.display = 'block';

    const music = document.getElementById('music');
    music.play();

    // Start typewriter messages for visible sections
    document.querySelectorAll('.cute-msg').forEach((p, i) => {
        const text = p.dataset.msg;
        setTimeout(() => typeWriter(text, p), i * 2000);
    });
});

// 2️⃣ Typewriter Function
function typeWriter(text, element, speed = 50) {
    let i = 0;
    element.textContent = '';
    const timer = setInterval(() => {
        element.textContent += text.charAt(i);
        i++;
        if (i === text.length) clearInterval(timer);
    }, speed);
}

// 3️⃣ Floating Hearts
const createHeart = () => {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (20 + Math.random() * 30) + 'px';
    heart.textContent = '💖';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}
setInterval(createHeart, 300);

// 4️⃣ Floating Sparkles
const createSparkle = () => {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    sparkle.style.left = Math.random() * 100 + 'vw';
    sparkle.style.top = Math.random() * 100 + 'vh';
    sparkle.style.width = 5 + Math.random() * 5 + 'px';
    sparkle.style.height = sparkle.style.width;
    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 3000);
}
setInterval(createSparkle, 200);
