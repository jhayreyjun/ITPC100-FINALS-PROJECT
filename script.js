
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});


const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const message = document.getElementById('message').value;

    
    if (!name || !email || !message) {
        showStatus('Please fill in all fields.', 'error');
        return;
    }

    
    showStatus('Message sent! (Connect to backend for real delivery)', 'success');
    contactForm.reset();

    
});

function showStatus(message, type) {
    formStatus.textContent = message;
    formStatus.className = type;

    setTimeout(() => {
        formStatus.className = '';
        formStatus.style.display = 'none';
    }, 5000);
}