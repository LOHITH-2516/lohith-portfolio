
// Smooth navigation
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function () {
        document.querySelectorAll('.nav-links a').forEach(item => {
            item.classList.remove('active');
        });

        this.classList.add('active');
    });
});

// Reveal animation while scrolling
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll('section').forEach(section => {
    section.classList.add('reveal');
    observer.observe(section);
});

// Footer year
document.querySelector('footer p').textContent =
    `© ${new Date().getFullYear()} Lohith S. All Rights Reserved.`;
