// Smooth scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Open external link
function openLink(url) {
    if (url !== '#') {
        window.open(url, '_blank');
    }
}

document.addEventListener('DOMContentLoaded', function() {
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    const heroPosition = document.getElementById('hero-position');
    if (heroPosition) {
        cycle(heroPosition);
    }

    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
    });

    const skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.15}s`;
    });

    const contactCards = document.querySelectorAll('.contact-card');
    contactCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
    });

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll(
        '.section-header, .project-card, .skill-card, .contact-card, .about-card'
    );
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });

    const track = document.querySelector('.skills-track');
    const leftBtn = document.querySelector('.carousel-arrow.left');
    const rightBtn = document.querySelector('.carousel-arrow.right');
    const firstSkillCard = document.querySelector('.skill-card');

    if (track && leftBtn && rightBtn && firstSkillCard) {
        let currentPosition = 0;
        const gap = 16;

        const getCardWidth = () => firstSkillCard.offsetWidth + gap;

        rightBtn.addEventListener('click', () => {
            const cardWidth = getCardWidth();
            const maxPosition = Math.max(
                0,
                track.scrollWidth - track.parentElement.offsetWidth
            );

            if (currentPosition < maxPosition) {
                currentPosition = Math.min(currentPosition + cardWidth, maxPosition);
            } else {
                currentPosition = 0;
            }
            track.style.transform = `translateX(-${currentPosition}px)`;
        });

        leftBtn.addEventListener('click', () => {
            const cardWidth = getCardWidth();
            const maxPosition = Math.max(
                0,
                track.scrollWidth - track.parentElement.offsetWidth
            );

            if (currentPosition > 0) {
                currentPosition = Math.max(currentPosition - cardWidth, 0);
            } else {
                currentPosition = maxPosition;
            }
            track.style.transform = `translateX(-${currentPosition}px)`;
        });
    }

    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');

    if (menuToggle && nav) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('open');
        });

        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('open');
            });
        });
    }
});



document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');
    const pill = document.querySelector('.sliding-pill');
    const links = nav ? nav.querySelectorAll('a') : [];

    if (!nav || !pill) return;

    function movePill(link) {
        if (!link) return;

        pill.style.width = `${link.offsetWidth}px`;
        pill.style.transform = `translateX(${link.offsetLeft}px)`;

        links.forEach(a => a.classList.remove('active'));
        link.classList.add('active');
    }

    // Initial active link
    const initialLink = nav.querySelector('a[href="#home"]') || links[0];

    movePill(initialLink);

    // Sliding animation on click
    links.forEach(link => {
        link.addEventListener('click', () => {
            movePill(link);

            if (menuToggle) {
                nav.classList.remove('open');
            }
        });
    });

    // Hamburger menu
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('open');
        });
    }

    // Keep pill correctly positioned on resize
    window.addEventListener('resize', () => {
        const activeLink = nav.querySelector('a.active') || initialLink;
        movePill(activeLink);
    });
});



const titles = [
    'SOFTWARE ENGINEER',
    'JUNIOR DATA ANALYST',
    'DATA SCIENCE'
];
let currentIndex = 0;

function typingEffect(el, text, callback) {
    let i = 0;
    el.textContent = '';
    const type = setInterval(() => {
        el.textContent += text[i];
        i++;
        if (i === text.length) {
            clearInterval(type);
            setTimeout(callback, 3000);
        }
    }, 80);
}

function erasingEffect(el, callback) {
    const erase = setInterval(() => {
        el.textContent = el.textContent.slice(0, -1);
        if (el.textContent.length === 0) {
            clearInterval(erase);
            callback();
        }
    }, 40);
}

function cycle(el) {
    typingEffect(el, titles[currentIndex], () => {
        erasingEffect(el, () => {
            currentIndex = (currentIndex + 1) % titles.length;
            cycle(el);
        });
    });
}

document.querySelectorAll('.magnetic').forEach(button => {
    button.addEventListener('mousemove', function(e) {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        button.style.transform =
            `translate(${x * 0.8}px, ${y * 0.8}px) scale(1.08)`;
    });

    button.addEventListener('mouseleave', function() {
        button.style.transform = 'translate(0, 0) scale(1)';
    });
});

function downloadCV() {
    const link = document.createElement('a');
    link.href = 'Avaneesh J CV.pdf';
    link.download = 'Avaneesh_CV.pdf';
    link.click();
}

// spotlight cursor

document.addEventListener("mousemove", (e) => {
    document.body.style.setProperty("--mouse-x", `${e.clientX}px`);
    document.body.style.setProperty("--mouse-y", `${e.clientY}px`);
});


// spotlight cursor text 
document.querySelectorAll('.section-title').forEach(title => {
    title.addEventListener('mousemove', (e) => {
        const rect = title.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        title.style.setProperty('--spot-x', `${x}px`);
        title.style.setProperty('--spot-y', `${y}px`);
    });

    title.addEventListener('mouseleave', () => {
        title.style.setProperty('--spot-x', '-100px');
        title.style.setProperty('--spot-y', '-100px');
    });
});




// project card
document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(
        ".projects-grid .project-card"
    );

    cards.forEach(card => {
        card.addEventListener("mouseenter", () => {
            cards.forEach(otherCard => {
                otherCard.classList.add("blurred");
                otherCard.classList.remove("highlighted");
            });

            card.classList.remove("blurred");
            card.classList.add("highlighted");
        });

        card.addEventListener("mouseleave", () => {
            cards.forEach(otherCard => {
                otherCard.classList.remove("blurred", "highlighted");
            });
        });
    });
});