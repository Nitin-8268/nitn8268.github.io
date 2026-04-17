/* [CODE_BLOCK_32] - Line Animation Configuration */

particlesJS("particles-js", {
    "particles": {
        "number": {
            "value": 100, /* Number of dots */
            "density": { "enable": true, "value_area": 800 }
        },
        "color": { "value": "#00ff41" }, /* Hacker Green [cite: 10] */
        "shape": { "type": "circle" },
        "opacity": { "value": 0.5 },
        "size": { "value": 3 },
        "line_linked": {
            "enable": true, /* THIS ENABLES THE LINE ANIMATION */
            "distance": 150,
            "color": "#00ff41",
            "opacity": 0.4,
            "width": 1
        },
        "move": {
            "enable": true,
            "speed": 3,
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
            "onhover": {
                "enable": true,
                "mode": "grab" /* Lines will follow/grab the mouse cursor */
            },
            "onclick": { "enable": true, "mode": "push" }
        }
    },
    "retina_detect": true
});