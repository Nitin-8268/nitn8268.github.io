/* [CODE_BLOCK_34] - Tilt Initialization */
VanillaTilt.init(document.querySelectorAll(".skill-card, .project-main, .project-sub, .cert-card"), {
    max: 15,          // Maximum tilt rotation (degrees)
    speed: 400,       // Speed of the enter/exit transition
    glare: true,      // Enables a 'reflection' effect
    "max-glare": 0.5, // Maximum reflection opacity
    gyroscope: true   // Allows tilting on mobile devices via orientation
});

/* [CODE_BLOCK_34] - Custom Tilt Configuration */
VanillaTilt.init(document.querySelectorAll(".skill-card, .project-main, .project-sub, .cert-card"), {
    max: 10,             // Lower angle for professional feel
    speed: 500,          // Smooth transition speed
    glare: true,         // Adds a reflection
    "max-glare": 0.4,    // Subtle glare opacity
    scale: 1.05,         // Slight zoom on hover
    perspective: 1000,   // 3D depth effect
});