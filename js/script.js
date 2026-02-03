// Toggle search form
document.getElementById('search-btn').addEventListener('click', () => {
    document.getElementById('search-form').classList.toggle('active');
    document.getElementById('shopping-cart').classList.remove('active');
});

// Toggle shopping cart
document.getElementById('cart-btn').addEventListener('click', () => {
    document.getElementById('shopping-cart').classList.toggle('active');
    document.getElementById('search-form').classList.remove('active');
});

// Toggle mobile menu
document.getElementById('menu-btn').addEventListener('click', () => {
    document.querySelector('.navbar').classList.toggle('active');
});

// Close dropdowns when clicking outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.icons') && !e.target.closest('.search') && !e.target.closest('.shopping-cart')) {
        document.getElementById('search-form').classList.remove('active');
        document.getElementById('shopping-cart').classList.remove('active');
    }
    if (!e.target.closest('#menu-btn') && !e.target.closest('.navbar')) {
        document.querySelector('.navbar').classList.remove('active');
    }
});

// Remove items from cart
document.querySelectorAll('.shopping-cart .fas.fa-trash').forEach(trash => {
    trash.addEventListener('click', (e) => {
        e.target.closest('.box').remove();
        // Update total here - you can add calculation logic
    });
});
}