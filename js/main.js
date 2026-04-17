/* [CODE_BLOCK_8] - Particles.js Configuration */
/* This creates the "Neural Network" smoky background */
particlesJS("particles-js", {
    "particles": {
        "number": { "value": 80, "density": { "enable": true, "value_area": 800 } },
        "color": { "value": "#00ff41" },
        "shape": { "type": "circle" },
        "opacity": { "value": 0.5, "random": false },
        "size": { "value": 3, "random": true },
        "line_linked": {
            "enable": true,
            "distance": 150,
            "color": "#00ff41",
            "opacity": 0.4,
            "width": 1
        },
        "move": {
            "enable": true,
            "speed": 2,
            "direction": "none",
            "random": false,
            "straight": false,
            "out_mode": "out",
            "bounce": false
        }
    },
    "interactivity": {
        "detect_on": "canvas",
        "events": {
            "onhover": { "enable": true, "mode": "grab" },
            "onclick": { "enable": true, "mode": "push" },
            "resize": true
        }
    },
    "retina_detect": true
});

/* [CODE_BLOCK_9] - Terminal Typing & Reveal Logic */
document.addEventListener('DOMContentLoaded', () => {
    console.log("System Initialized: Nitin Kumar Portfolio v2.0.26");

    // Scroll Reveal Observer
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    // Apply reveal class to all sectors for smooth entry
    document.querySelectorAll('.sector').forEach(section => {
        section.classList.add('reveal');
        observer.observe(section);
    });
});

/* [CODE_BLOCK_10] - Smooth Navigation Fix */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

/* [CODE_BLOCK_24] - Chart initialization */
document.addEventListener('DOMContentLoaded', () => {
    const ctx = document.getElementById('skillRadar').getContext('2d');
    new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Python', 'Cybersecurity', 'Web Dev', 'Cloud (GCP)', 'Computer Vision', 'Database'],
            datasets: [{
                label: 'Skill Proficiency (%)',
                data: [95, 88, 92, 85, 80, 85],
                backgroundColor: 'rgba(0, 229, 255, 0.2)',
                borderColor: '#00e5ff',
                pointBackgroundColor: '#00ff41',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                r: {
                    angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                    grid: { color: 'rgba(255, 255, 255, 0.1)' },
                    pointLabels: { color: '#e0e0e0', font: { family: 'Orbitron' } },
                    ticks: { display: false, max: 100, stepSize: 20 }
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
});

/* [CODE_BLOCK_38] - Dynamic Date Update */
function updateSystemDate() {
    const dateElement = document.getElementById('current-date');
    const now = new Date();
    const options = { year: 'numeric', month: 'short', day: '2-digit' };
    dateElement.innerText = now.toLocaleDateString('en-US', options).toUpperCase();
}

// Initialize on load
document.addEventListener('DOMContentLoaded', () => {
    updateSystemDate();
    // Optional: Update every hour
    setInterval(updateSystemDate, 3600000);
});


/* [CODE_BLOCK_43] - Global Theme Switch Logic */
const themeBtn = document.getElementById('theme-toggle');
const btnText = themeBtn.querySelector('.btn-text');
let isAntriacMode = false;

themeBtn.addEventListener('click', () => {
    isAntriacMode = !isAntriacMode;

    if (isAntriacMode) {
        // Switch to Antriac Blue
        document.documentElement.style.setProperty('--primary-neon', '#00e5ff');
        document.documentElement.style.setProperty('--secondary-neon', '#00ff41');
        btnText.innerText = "MODE: ANTRIAC_OS";
        updateParticlesColor('#00e5ff');
    } else {
        // Switch back to Hacker Green
        document.documentElement.style.setProperty('--primary-neon', '#00ff41');
        document.documentElement.style.setProperty('--secondary-neon', '#00e5ff');
        btnText.innerText = "MODE: SEC_OFFENSE";
        updateParticlesColor('#00ff41');
    }
});

function updateParticlesColor(color) {
    if (window.pJSDom && window.pJSDom.length > 0) {
        window.pJSDom[0].pJS.particles.color.value = color;
        window.pJSDom[0].pJS.particles.line_linked.color = color;
        window.pJSDom[0].pJS.fn.particlesRefresh();
    }
}
