var typed = new Typed(".text", {
    strings: ["Full Stack Developer"],
    typeSpeed: 100,
    backSpeed: 60,
    backDelay: 1000,
    loop: true
});

let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    navbar.classList.toggle('active');
};

window.onscroll = () => {
    navbar.classList.remove('active');

    let header = document.querySelector('.header');
    header.classList.toggle('sticky', window.scrollY > 50);
};

const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.navbar a');

window.addEventListener('scroll', () => {
    let top = window.scrollY;
    sections.forEach(sec => {
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        if (top >= offset && top < offset + height) {
            navLinks.forEach(link => link.classList.remove('active'));
            document.querySelector('.navbar a[href*=' + sec.id + ']').classList.add('active');
        }
    });
});

function openCert(src) {
    document.getElementById('certModalImg').src = src;
    document.getElementById('certModal').classList.add('active');
}

function closeCert() {
    document.getElementById('certModal').classList.remove('active');
}

// Scroll Reveal Animation
const revealElements = document.querySelectorAll('.reveal');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('active');
            // observer.unobserve(entry.target); // Optional: Stop observing once revealed
        }
    });
};

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => revealObserver.observe(el));

// Handle contact form submission
function handleContactSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const btn = form.querySelector('.form-submit-btn');
    const status = document.getElementById('formStatus');
    
    // Disable form and show loader
    btn.disabled = true;
    const originalBtnText = btn.innerHTML;
    btn.innerHTML = 'Sending... <i class="bx bx-loader-alt bx-spin" style="vertical-align: middle; margin-left: 5px;"></i>';
    
    status.className = 'form-status';
    status.innerHTML = '';
    
    // Simulate API call
    setTimeout(() => {
        btn.disabled = false;
        btn.innerHTML = originalBtnText;
        
        status.className = 'form-status active success';
        status.innerHTML = '<i class="bx bx-check-circle" style="vertical-align: middle; margin-right: 5px;"></i> Message sent successfully! I will get back to you soon.';
        
        form.reset();
        
        // Hide success message after 5 seconds
        setTimeout(() => {
            status.classList.remove('active');
        }, 5000);
    }, 1500);
}

