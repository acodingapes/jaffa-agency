// script.js
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('.section');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });
    
    sections.forEach(section => {
        observer.observe(section);
    });

    // Expand rituals functionality
    const expandBtn = document.getElementById('expand-btn');
    const hiddenProducts = document.querySelectorAll('.product.hidden');

    expandBtn.addEventListener('click', () => {
        hiddenProducts.forEach(product => {
            product.classList.remove('hidden');
        });
        expandBtn.style.display = 'none';
    });
});