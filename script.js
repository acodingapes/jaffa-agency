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

    // Expand rituals functionality (for index.html)
    const expandBtn = document.getElementById('expand-btn');
    if (expandBtn) {
        const hiddenProducts = document.querySelectorAll('.product.hidden');
        expandBtn.addEventListener('click', () => {
            hiddenProducts.forEach(product => {
                product.classList.remove('hidden');
            });
            expandBtn.style.display = 'none';
        });
    }

    // Store interactivity
    const products = document.querySelectorAll('.interactive');
    const modal = document.getElementById('product-modal');
    const closeBtn = document.querySelector('.close');
    const modalTitle = document.getElementById('modal-title');
    const modalImage = document.getElementById('modal-image');
    const modalDescription = document.getElementById('modal-description');
    const modalPrice = document.getElementById('modal-price');

    if (products.length > 0) {
        products.forEach(product => {
            product.querySelector('.details-btn').addEventListener('click', () => {
                modalTitle.textContent = product.querySelector('h3').textContent;
                modalImage.src = product.querySelector('img').src;
                modalImage.alt = product.querySelector('img').alt;
                modalDescription.textContent = product.querySelector('p').textContent.split('$')[0].trim();
                modalPrice.textContent = '$' + product.querySelector('p').textContent.split('$')[1].trim();
                modal.style.display = 'block';
            });
        });

        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        window.addEventListener('click', (event) => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        });

        document.querySelector('.add-to-cart').addEventListener('click', () => {
            alert('Added to cart!');
        });
    }
});