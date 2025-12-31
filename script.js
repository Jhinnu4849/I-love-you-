// Function to move between screens
function nextScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById('screen-' + id).classList.add('active');

    if (id === 'final') {
        startFirecrackers();
    }
}

// Play Music (Gal Sun)
function startExperience() {
    const audio = new Audio('https://www.pagalworld.com.se/files/download/id/64627');
    audio.loop = true;
    audio.play().catch(e => console.log("Audio waiting for user click"));
    
    nextScreen('photo');
    spawnHearts();
}

// Heart Bubbles Logic
function spawnHearts() {
    setInterval(() => {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.innerHTML = '❤️';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.setProperty('--duration', (Math.random() * 3 + 3) + 's');
        heart.style.setProperty('--drift', (Math.random() * 100 - 50) + 'px');
        heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
        
        document.body.appendChild(heart);
        setTimeout(() => heart.remove(), 6000);
    }, 400);
}

// Firecracker Physics
function createFirework(x, y) {
    const colors = ['#ff4d6d', '#ffde59', '#32ff7e', '#7d5fff', '#ffffff'];
    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        p.style.left = x + 'px';
        p.style.top = y + 'px';
        document.body.appendChild(p);

        const angle = Math.random() * Math.PI * 2;
        const dist = Math.random() * 150 + 50;
        
        p.animate([
            { transform: 'translate(0, 0)', opacity: 1 },
            { transform: `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px)`, opacity: 0 }
        ], {
            duration: 1000,
            easing: 'cubic-bezier(0, .9, .57, 1)'
        }).onfinish = () => p.remove();
    }
}

function startFirecrackers() {
    setInterval(() => {
        createFirework(
            Math.random() * window.innerWidth, 
            Math.random() * (window.innerHeight * 0.5)
        );
    }, 1000);
}
