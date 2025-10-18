



/* // Initialisation AOS (déjà dans le HTML, mais rappelé ici pour la clarté)
// AOS.init({ duration: 1000, once: true }); 

// 1. STICKY HEADER
window.onscroll = function() {
    scrollFunction();
};

function scrollFunction() {
    const navbar = document.getElementById("navbar");
    // Change le style de la barre de navigation au défilement
    if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
}

// 2. SMOOTH SCROLLING
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth'
        });
        
        // Optionnel : Fermer un menu mobile si implémenté ici
    });
});

*/
// 1. STICKY HEADER
window.onscroll = function() {
    scrollFunction();
};

function scrollFunction() {
    const navbar = document.getElementById("navbar");
    // Change le style de la barre de navigation au défilement
    if (document.body.scrollTop > 50 || document.documentElement.scrollTop > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
}

// 2. SMOOTH SCROLLING
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({
            behavior: 'smooth'
        });
        
        // Optionnel : Fermer un menu mobile si implémenté ici
    });
});


