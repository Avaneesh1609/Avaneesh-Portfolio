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

// Set current year in footer
document.addEventListener('DOMContentLoaded', function() {
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    const heroPosition = document.getElementById("hero-position");
    if (heroPosition) {
        cycle(heroPosition);
    }
    
    // Add animation delays to project cards
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
    });
    
    // Add animation delays to skill cards
    const skillCards = document.querySelectorAll('.skill-card');
    skillCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.15}s`;
    });
    
    // Add animation delays to contact cards
    const contactCards = document.querySelectorAll('.contact-card');
    contactCards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.2}s`;
    });
    
    // Intersection Observer for scroll animations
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
    
    // Observe all animated elements
    const animatedElements = document.querySelectorAll('.section-header, .project-card, .skill-card, .contact-card, .about-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });

    const track = document.querySelector('.skills-track');
const leftBtn = document.querySelector('.carousel-arrow.left');
const rightBtn = document.querySelector('.carousel-arrow.right');

let currentPosition = 0;
const cardWidth = document.querySelector('.skill-card').offsetWidth + 16; // includes gap

rightBtn.addEventListener('click', () => {
  if(currentPosition < track.scrollWidth - track.parentElement.offsetWidth) {
    currentPosition += cardWidth;
  } else {
    currentPosition = 0; // loop back
  }
  track.style.transform = `translateX(-${currentPosition}px)`;
});

leftBtn.addEventListener('click', () => {
  if(currentPosition > 0) {
    currentPosition -= cardWidth;
  } else {
    currentPosition = track.scrollWidth - track.parentElement.offsetWidth; // loop to end
  }
  track.style.transform = `translateX(-${currentPosition}px)`;
});
});




document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('header nav');
    const links = nav.querySelectorAll('a');
    const pill = nav.querySelector('.nav-pill');
    let activeLink = links[0];
    // Move the pill to a navigation link
    function movePill(link) {
        if (!link || window.innerWidth <= 650) {
            return;
        }
        const navRect = nav.getBoundingClientRect();
        const linkRect = link.getBoundingClientRect();
        pill.style.width = linkRect.width + 'px';
        pill.style.height = linkRect.height + 'px';
        pill.style.transform =
            `translate(${linkRect.left - navRect.left}px,
                       ${linkRect.top - navRect.top}px)`;
        pill.style.opacity = '1';
    }
    // Set active navigation
    function setActive(link) {
        links.forEach(a => a.classList.remove('active'));
        link.classList.add('active');
        activeLink = link;
        movePill(link);
    }
    // Initial position
    setActive(links[0]);
    // Hover and click events
    links.forEach(link => {
        link.addEventListener('mouseenter', () => {
            movePill(link);
        });
        link.addEventListener('click', () => {
            setActive(link);
            if (nav.classList.contains('open')) {
                nav.classList.remove('open');
            }

        });

    });
    // Return pill to active link
    nav.addEventListener('mouseleave', () => {
        movePill(activeLink);
    });
    // Hamburger menu
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            nav.classList.toggle('open');
        });

    }
    // Detect current section while scrolling
    const sections = document.querySelectorAll(
        '#home, #skills, #experiences, #projects, #education, #contact'
    );
    const observer = new IntersectionObserver(entries => {
        const visibleSections = entries
            .filter(entry => entry.isIntersecting)
            .sort((a, b) =>
                b.intersectionRatio - a.intersectionRatio
            );
        if (visibleSections.length) {
            const id = visibleSections[0].target.id;
            const link = nav.querySelector(
                `a[href="#${id}"]`
            );
            if (link) {
                setActive(link);
            }
        }
    }, {
        threshold: [0.2, 0.4, 0.6],
        rootMargin: '-15% 0px -50% 0px'
    });
    sections.forEach(section => observer.observe(section));
    // Recalculate position on resize
    window.addEventListener('resize', () => {
        movePill(activeLink);
    });
});




const titles = [
    "SOFTWARE ENGINEER",
    "JUNIOR DATA ANALYST",
    "DATA SCIENCE"
];
let currentIndex = 0;

// ✅ ADDED: Type one character at a time, then call callback
function typingEffect(el, text, callback) {
    let i = 0;
    el.textContent = "";
    const type = setInterval(() => {
        el.textContent += text[i];
        i++;
        if (i === text.length) {
            clearInterval(type);
            setTimeout(callback, 3000); // ✅ Wait 5 seconds before erasing
        }
    }, 80); // typing speed per character
}

// ✅ ADDED: Erase one character at a time, then call callback
function erasingEffect(el, callback) {
    const erase = setInterval(() => {
        el.textContent = el.textContent.slice(0, -1);
        if (el.textContent.length === 0) {
            clearInterval(erase);
            callback();
        }
    }, 40); // erasing speed (faster than typing)
}

// ✅ ADDED: Loop through titles forever
function cycle(el) {
    typingEffect(el, titles[currentIndex], () => {
        erasingEffect(el, () => {
            currentIndex = (currentIndex + 1) % titles.length;
            cycle(el);
        });
    });
}



function downloadCV() {
    const link = document.createElement('a');
    link.href = 'Avaneesh J CV.pdf';  // Just your filename
    link.download = 'Avaneesh_CV.pdf';
    link.click();
}



document.querySelectorAll(".magnetic").forEach(button => {

    button.addEventListener("mousemove", function(e) {

        const rect = button.getBoundingClientRect();

        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;

        button.style.transform =
            `translate(${x * 0.8}px, ${y * 0.8}px) scale(1.08)`;
    });

    button.addEventListener("mouseleave", function() {
        button.style.transform = "translate(0, 0) scale(1)";
    });

});



document.addEventListener('DOMContentLoaded', () => {

    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('header nav');
    const links = nav.querySelectorAll('a');
    const pill = nav.querySelector('.nav-pill');

    let activeLink = links[0];

    // Move sliding pill
    function movePill(link) {

        if (!link) return;

        const navRect = nav.getBoundingClientRect();
        const linkRect = link.getBoundingClientRect();

        pill.style.width = linkRect.width + 'px';
        pill.style.height = linkRect.height + 'px';

        pill.style.transform = `
            translate(
                ${linkRect.left - navRect.left}px,
                ${linkRect.top - navRect.top}px
            )
        `;

        pill.style.opacity = '1';
    }

    // Update active link
    function setActive(link) {

        if (!link) return;

        links.forEach(item => {
            item.classList.remove('active');
        });

        link.classList.add('active');

        activeLink = link;

        movePill(link);
    }

    // Initial active link
    setActive(links[0]);

    // Hover and click
    links.forEach(link => {

        link.addEventListener('mouseenter', () => {
            movePill(link);
        });

        link.addEventListener('click', () => {

            setActive(link);

            // Close mobile menu
            if (nav.classList.contains('open')) {
                nav.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
            }

        });

    });

    // Return pill to active link
    nav.addEventListener('mouseleave', () => {
        movePill(activeLink);
    });

    // Hamburger functionality
    if (menuToggle) {

        menuToggle.setAttribute('aria-expanded', 'false');

        menuToggle.addEventListener('click', () => {

            nav.classList.toggle('open');

            const isOpen = nav.classList.contains('open');

            menuToggle.setAttribute(
                'aria-expanded',
                isOpen
            );

            if (isOpen) {
                movePill(activeLink);
            }

        });
    }

    // Scroll detection
    const sections = document.querySelectorAll(
        '#home, #skills, #experiences, #projects, #education, #contact'
    );

    const observer = new IntersectionObserver(entries => {

        const visibleSections = entries
            .filter(entry => entry.isIntersecting)
            .sort((a, b) =>
                b.intersectionRatio - a.intersectionRatio
            );

        if (visibleSections.length > 0) {

            const sectionId = visibleSections[0].target.id;

            const matchingLink = nav.querySelector(
                `a[href="#${sectionId}"]`
            );

            if (matchingLink) {
                setActive(matchingLink);
            }
        }

    }, {
        threshold: [0.2, 0.4, 0.6],
        rootMargin: '-15% 0px -50% 0px'
    });

    sections.forEach(section => {
        observer.observe(section);
    });

    // Recalculate pill position
    window.addEventListener('resize', () => {
        movePill(activeLink);
    });

});


