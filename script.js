// ========== NAVIGASI & MOBILE MENU ==========
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
}

// Tutup menu saat klik link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Active link saat scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ========== TYPING ANIMATION ==========
const typedTextSpan = document.querySelector('.typed-text');
const textArray = ['Junior Web Developer', 'Junior UI/UX Designer', 'High School Student', 'Freelancer'];

if (typedTextSpan) {
    const typingDelay = 100;
    const erasingDelay = 50;
    const newTextDelay = 1500;
    let textArrayIndex = 0;
    let charIndex = 0;

    function type() {
        if (charIndex < textArray[textArrayIndex].length) {
            typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, typingDelay);
        } else {
            setTimeout(erase, newTextDelay);
        }
    }

    function erase() {
        if (charIndex > 0) {
            typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, erasingDelay);
        } else {
            textArrayIndex++;
            if (textArrayIndex >= textArray.length) textArrayIndex = 0;
            setTimeout(type, typingDelay + 100);
        }
    }

    setTimeout(type, newTextDelay + 250);
}

// ========== SKILL LOGO INTERACTION ==========
const skillCards = document.querySelectorAll('.skill-logo-card');

skillCards.forEach(card => {
    card.addEventListener('click', () => {
        const skillName = card.querySelector('h4').innerText;
        console.log(`👨‍💻 Skill clicked: ${skillName}`);
        
        // Buat toast notification
        const toast = document.createElement('div');
        toast.innerText = `✨ ${skillName} dikuasai! ✨`;
        toast.style.position = 'fixed';
        toast.style.bottom = '20px';
        toast.style.left = '50%';
        toast.style.transform = 'translateX(-50%)';
        toast.style.backgroundColor = '#6366F1';
        toast.style.color = 'white';
        toast.style.padding = '10px 20px';
        toast.style.borderRadius = '40px';
        toast.style.fontSize = '0.85rem';
        toast.style.zIndex = '9999';
        toast.style.fontWeight = '500';
        toast.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
        }, 1500);
    });
});

// Animasi skill cards saat scroll
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

skillCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
    skillObserver.observe(card);
});

// ========== PORTFOLIO FILTER ==========
const filterBtns = document.querySelectorAll('.filter-btn');
const portfolioCards = document.querySelectorAll('.portfolio-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filterValue = btn.getAttribute('data-filter');
        portfolioCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.style.display = 'block';
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 50);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 200);
            }
        });
    });
});

// ========== CONTACT FORM TO GOOGLE SHEET ==========
// Ganti dengan URL Web App dari Google Apps Script
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbzr9-MFUqjY_WH-6-zgJeJ4V5_vt1xJTys35M0AhMQa0OVKWzFT6geKkaZzJtR7yMYpFw/exec'; // 🔴 GANTI DENGAN URL KAMU!

const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

function showStatus(message, type) {
    if (!formStatus) return;
    formStatus.innerHTML = message;
    formStatus.style.display = 'block';
    formStatus.style.padding = '12px';
    formStatus.style.borderRadius = '8px';
    formStatus.style.marginTop = '15px';
    formStatus.style.textAlign = 'center';
    
    if (type === 'success') {
        formStatus.style.color = '#10B981';
        formStatus.style.background = 'rgba(16, 185, 129, 0.1)';
        formStatus.style.border = '1px solid rgba(16, 185, 129, 0.3)';
    } else if (type === 'error') {
        formStatus.style.color = '#EF4444';
        formStatus.style.background = 'rgba(239, 68, 68, 0.1)';
        formStatus.style.border = '1px solid rgba(239, 68, 68, 0.3)';
    } else if (type === 'loading') {
        formStatus.style.color = '#6366F1';
        formStatus.style.background = 'rgba(99, 102, 241, 0.1)';
        formStatus.style.border = '1px solid rgba(99, 102, 241, 0.3)';
    }
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Ambil data form
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const subject = document.getElementById('subject').value.trim();
        const message = document.getElementById('message').value.trim();
        
        // Validasi
        if (!name || !email || !message) {
            showStatus('❌ Harap isi nama, email, dan pesan!', 'error');
            return;
        }
        
        if (!isValidEmail(email)) {
            showStatus('❌ Email tidak valid!', 'error');
            return;
        }
        
        // Disable button & show loading
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-pulse"></i> Mengirim...';
        }
        showStatus('📤 Mengirim pesan...', 'loading');
        
        // Kirim data ke Google Sheet
        try {
            const response = await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    nama: name,
                    email: email,
                    subjek: subject,
                    pesan: message
                })
            });
            
            // Karena mode 'no-cors', kita tidak bisa baca response
            // Tapi biasanya berhasil, kita asumsikan sukses
            showStatus('✅ Pesan berhasil dikirim! Saya akan membalas segera.', 'success');
            contactForm.reset();
            
            console.log('Pesan terkirim:', { name, email, subject, message });
            
        } catch (error) {
            console.error('Error:', error);
            showStatus('❌ Gagal mengirim pesan. Silakan coba lagi atau hubungi langsung via email.', 'error');
        } finally {
            // Enable button again
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Kirim Pesan';
            }
            
            // Clear status after 5 seconds
            setTimeout(() => {
                if (formStatus && formStatus.innerHTML.includes('berhasil')) {
                    formStatus.innerHTML = '';
                    formStatus.style.display = 'none';
                }
            }, 5000);
        }
    });
}

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        const target = document.querySelector(targetId);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

// ========== SCROLL REVEAL ==========
const revealElements = document.querySelectorAll('.portfolio-card, .skill-logo-card, .stat-card, .about-text, .contact-info');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    revealObserver.observe(el);
});

// ========== HEADER SCROLL EFFECT ==========
const header = document.querySelector('.header');
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 100) {
        header.style.padding = '0.5rem 0';
        header.style.background = 'rgba(15, 15, 26, 0.98)';
    } else {
        header.style.padding = '1rem 0';
        header.style.background = 'rgba(15, 15, 26, 0.95)';
    }
});