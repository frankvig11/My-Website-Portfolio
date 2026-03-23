document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 70;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const correspondingNavLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                if (correspondingNavLink) {
                    correspondingNavLink.classList.add('active');
                }
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavLink);
    updateActiveNavLink();

    const profileImg = document.getElementById('profileImg');
    profileImg.onerror = function() {
        this.style.display = 'none';
        this.parentElement.style.background = 'var(--gradient-card)';
        this.parentElement.style.display = 'flex';
        this.parentElement.style.alignItems = 'center';
        this.parentElement.style.justifyContent = 'center';
        this.parentElement.innerHTML = '<i class="fas fa-user" style="font-size: 4rem; color: var(--text-gray);"></i>';
    };

    const socialLinks = document.querySelectorAll('.social-link');
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const linkUrl = this.getAttribute('href');
            
            if (linkUrl && linkUrl.startsWith('http')) {
                e.preventDefault();
                window.open(linkUrl, '_blank');
            }
        });
    });

    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    const projectCards = document.querySelectorAll('.project-card:not(.empty)');
    projectCards.forEach(card => {
        card.addEventListener('click', function() {
            const projectName = this.querySelector('h4').textContent;
            console.log(`Clicked on project: ${projectName}`);
        });

        card.style.cursor = 'pointer';
    });

    const filterButtons = document.querySelectorAll('.filter-btn');
    const allProjectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            allProjectCards.forEach(card => {
                if (filterValue === 'all') {
                    card.classList.remove('hidden');
                    if (card.classList.contains('no-projects-message')) {
                        card.style.display = 'block';
                    }
                } else if (card.getAttribute('data-category') === filterValue) {
                    card.classList.remove('hidden');
                    if (filterValue === 'personal' && card.classList.contains('no-projects-message')) {
                        card.style.display = 'block';
                    }
                } else {
                    card.classList.add('hidden');
                    if (card.classList.contains('no-projects-message')) {
                        card.style.display = 'none';
                    }
                }
            });
        });
    });

    const certificateCards = document.querySelectorAll('.certificate-card');
    certificateCards.forEach(card => {
        card.addEventListener('click', function() {
            const certProvider = this.querySelector('h3').textContent;
            console.log(`Clicked on certificate from: ${certProvider}`);
        });

        card.style.cursor = 'pointer';
    });

    window.showCertTab = function(tabName) {
        const allTabContents = document.querySelectorAll('.cert-tab-content');
        allTabContents.forEach(content => {
            content.classList.remove('active');
        });
        
        const allTabButtons = document.querySelectorAll('.tab-btn');
        allTabButtons.forEach(btn => {
            btn.classList.remove('active');
        });
        
        const selectedTab = document.getElementById(tabName + '-tab');
        if (selectedTab) {
            selectedTab.classList.add('active');
        }
        
        const clickedButton = event.target;
        clickedButton.classList.add('active');
    };

    window.openModal = function(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    };

    window.closeModal = function(modalId) {
        const modal = document.getElementById(modalId);
        if (modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    };

    window.addEventListener('click', function(event) {
        if (event.target.classList.contains('project-modal')) {
            event.target.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });

    window.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            const modals = document.querySelectorAll('.project-modal');
            modals.forEach(modal => {
                if (modal.style.display === 'block') {
                    modal.style.display = 'none';
                    document.body.style.overflow = 'auto';
                }
            });
        }
    });

    function createScrollToTopButton() {
        const scrollTopBtn = document.createElement('button');
        scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
        scrollTopBtn.className = 'scroll-to-top';
        scrollTopBtn.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: var(--gradient-card);
            color: var(--text-light);
            border: none;
            cursor: pointer;
            display: none;
            align-items: center;
            justify-content: center;
            box-shadow: var(--shadow-dark);
            z-index: 1000;
            transition: all 0.3s ease;
        `;

        document.body.appendChild(scrollTopBtn);

        window.addEventListener('scroll', function() {
            if (window.scrollY > 500) {
                scrollTopBtn.style.display = 'flex';
            } else {
                scrollTopBtn.style.display = 'none';
            }
        });

        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        scrollTopBtn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });

        scrollTopBtn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    }

    createScrollToTopButton();

    function throttle(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    const throttledUpdateActiveNavLink = throttle(updateActiveNavLink, 100);
    window.removeEventListener('scroll', updateActiveNavLink);
    window.addEventListener('scroll', throttledUpdateActiveNavLink);

    console.log(`
    ╔══════════════════════════════════════════════════╗
    ║              Franklin M. Vigil Portfolio         ║
    ║              Frontend Web Developer              ║
    ║                                                  ║
    ║  🚀 Built with HTML, CSS, and JavaScript        ║
    ║  💻 Responsive Design                            ║
    ║  🎨 Dark Blue Theme                              ║
    ║                                                  ║
    ║  Feel free to explore the code!                 ║
    ╚══════════════════════════════════════════════════╝
    `);

    function checkTechBadgesOverflow() {
        const techBadgeContainers = document.querySelectorAll('.project-tech-badges');
        
        techBadgeContainers.forEach(container => {
            const existingIndicator = container.querySelector('.overflow-indicator');
            if (existingIndicator) {
                existingIndicator.remove();
            }
            
            const badges = container.querySelectorAll('.tech-badge');
            badges.forEach(badge => {
                badge.style.display = 'inline-block';
            });
            
            const containerWidth = container.offsetWidth;
            let currentWidth = 0;
            let visibleBadges = 0;
            const reservedSpace = 60;
            
            badges.forEach((badge, index) => {
                const badgeRect = badge.getBoundingClientRect();
                const badgeWidth = badge.offsetWidth + (index > 0 ? 8 : 0);
                
                if (currentWidth + badgeWidth <= containerWidth - reservedSpace) {
                    currentWidth += badgeWidth;
                    visibleBadges++;
                } else {
                    badge.style.display = 'none';
                }
            });
            
            const hiddenCount = badges.length - visibleBadges;
            if (hiddenCount > 0) {
                const indicator = document.createElement('span');
                indicator.className = 'overflow-indicator';
                indicator.textContent = `+${hiddenCount}`;
                indicator.title = 'Click to see all technologies';
                container.appendChild(indicator);
            }
        });
    }

    setTimeout(checkTechBadgesOverflow, 100);
    window.addEventListener('resize', checkTechBadgesOverflow);

    let currentSlideIndex = 0;
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(indicator => indicator.classList.remove('active'));

        slides[index].classList.add('active');
        indicators[index].classList.add('active');
    }
});

function changeSlide(direction) {
    const slides = document.querySelectorAll('.slide');
    let currentSlideIndex = Array.from(slides).findIndex(slide => slide.classList.contains('active'));
    
    currentSlideIndex += direction;
    
    if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
    } else if (currentSlideIndex < 0) {
        currentSlideIndex = slides.length - 1;
    }
    
    showSlideGlobal(currentSlideIndex);
}

function currentSlide(index) {
    showSlideGlobal(index - 1);
}

function showSlideGlobal(index) {
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    
    slides.forEach(slide => slide.classList.remove('active'));
    indicators.forEach(indicator => indicator.classList.remove('active'));
    
    slides[index].classList.add('active');
    indicators[index].classList.add('active');
}

// Additional utility functions
function debounce(func, wait, immediate) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            timeout = null;
            if (!immediate) func(...args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func(...args);
    };
}

window.portfolioUtils = {
    throttle,
    debounce,
    typeWriter: function(element, text, speed = 50) {
        let i = 0;
        element.innerHTML = '';
        
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }
};
