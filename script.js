function createSnow() {
    const hero = document.querySelector('.hero');
    for (let i = 0; i < 24; i++) {
        const snow = document.createElement('span');
        snow.className = 'snowflake';
        snow.textContent = i % 3 === 0 ? '✦' : '•';
        snow.style.left = Math.random() * 100 + '%';
        snow.style.opacity = (0.25 + Math.random() * 0.65).toFixed(2);
        snow.style.fontSize = (6 + Math.random() * 11) + 'px';
        snow.style.animationDuration = (7 + Math.random() * 12) + 's';
        snow.style.animationDelay = (-Math.random() * 12) + 's';
        hero.appendChild(snow);
    }
}

function updateCountdown() {
    const now = new Date();
    let christmas = new Date(now.getFullYear(), 11, 24, 18, 0, 0);
    if (now > christmas) christmas = new Date(now.getFullYear() + 1, 11, 24, 18, 0, 0);

    const difference = Math.max(0, christmas - now);
    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference / 3600000) % 24);
    const minutes = Math.floor((difference / 60000) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

createSnow();
updateCountdown();
setInterval(updateCountdown, 1000);
