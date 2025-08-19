function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageId).classList.add('active');
}

function selectRole(role) {
    if (role === 'buyer') {
        alert('Proceeding as a Buyer');
        // Redirect or load buyer-specific content
    } else if (role === 'seller') {
        alert('Proceeding as a Seller. Please log in or sign up.');
        showPage('login');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Login functionality to be implemented');
        });
    }

    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Sign-up functionality to be implemented');
        });
    }

    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Contact form submission to be implemented');
        });
    }

    // Show home page by default
    showPage('home');
});