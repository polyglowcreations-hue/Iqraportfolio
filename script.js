// Initialize Animate On Scroll (AOS) Library
AOS.init({
    duration: 1000, // Animation kitni der tak chalegi (ms)
    once: true,     // Kya animation sirf ek baar honi chahiye
    offset: 100,    // Kitne distance se animation start ho
    easing: 'ease-in-out',
});

// 1. Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70, // Navbar height adjust karne ke liye
                behavior: 'smooth'
            });
        }
    });
});

// 2. Navbar Background Change on Scroll
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.background = '#ffffff';
        nav.style.boxShadow = '0 4px 12px rgba(0,0,0,0.1)';
        nav.style.padding = '15px 8%';
    } else {
        nav.style.background = 'white';
        nav.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        nav.style.padding = '20px 8%';
    }
});

// 3. Dynamic Greeting (Waqt ke mutabiq tabdeeli)
const welcomeText = document.querySelector('.hero-content p');
const hour = new Date().getHours();
let greeting = "Dedicated Educator & Zoology Specialist";

if (hour < 12) {
    greeting = "Good Morning! " + greeting;
} else if (hour < 18) {
    greeting = "Good Afternoon! " + greeting;
} else {
    greeting = "Good Evening! " + greeting;
}
// welcomeText.innerText = greeting; // Agar aap greeting add karna chahein toh ye line uncomment karein

// 4. Mobile Burger Menu (Optional - Agar aap mobile icon par click function chahti hain)
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

if (burger) {
    burger.addEventListener('click', () => {
        navLinks.classList.toggle('nav-active');
        // Burger Animation
        burger.classList.toggle('toggle');
    });
}