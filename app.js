
const menu = document.querySelector('#mobile-menu');
const menuLinks = document.querySelector('.navbar__menu');

// Mobile menu click event
menu.addEventListener('click', function() {

    // Toggle hamburger animation
    menu.classList.toggle('is-active');

    // Show or hide navigation links
    menuLinks.classList.toggle('active');

});
