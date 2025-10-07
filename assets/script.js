
// Atheer PORTFOLIO JAVASCRIPT


document.addEventListener('DOMContentLoaded', function() {
    
    
    // INITIALIZATION
    
    
    // Initialize AOS (Animate On Scroll)
    AOS.init({
        duration: 600,
        easing: 'ease-in-out',
        once: true
    });

    
    // DOM ELEMENTS
    
    
    const body = document.body;
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = themeToggle.querySelector('i');
    const menuBtn = document.getElementById('menuBtn');
    const closeBtn = document.getElementById('closeBtn');
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    const navLinks = document.querySelectorAll('.nav-link');

    const socialBtns = document.querySelectorAll('.social-btn');
    const neuBtns = document.querySelectorAll('.neu-btn');
    const projectCards = document.querySelectorAll('.project-card');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalContainer = document.getElementById('modalContainer');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalTech = document.getElementById('modalTech');


    
    // THEME TOGGLE FUNCTIONALITY
    
    
    // Load saved theme preference
    const savedTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);

    function updateThemeIcon(theme) {
        const iconClass = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        themeIcon.className = iconClass;
    }

    function toggleTheme() {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    }

    themeToggle.addEventListener('click', toggleTheme);

    // ========================================
    // SIDEBAR NAVIGATION
    // ========================================
    
    function openSidebar() {
        sidebar.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeSidebar() {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    // Sidebar event listeners
    menuBtn.addEventListener('click', openSidebar);
    closeBtn.addEventListener('click', closeSidebar);
    overlay.addEventListener('click', closeSidebar);

    // ========================================
    // SMOOTH SCROLLING NAVIGATION
    // ========================================
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                closeSidebar();
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    
    // INTERACTIVE ELEMENTS
   
    
    
    // PROJECT MODAL FUNCTIONALITY
   
    
    // Project data for modal
    const projectData = [
        {
            title: "E-commerce Website",
            description: "A modern e-commerce platform with product catalog, shopping cart, and secure payment integration for online retail businesses. Features include user authentication, product search, and responsive design.",
            image: "assets/imgs/e-commerce.png",
            technologies: ["React", "Node.js", "MongoDB"]
        },
        {
            title: "E-commerce Dashboard",
            description: "A comprehensive admin dashboard for e-commerce management with real-time analytics, inventory tracking, and order management. Built with modern web technologies for optimal performance.",
            image: "assets/imgs/e-commerce-dashboard.png",
            technologies: ["Next.js", "TypeScript", "Tailwind CSS"]
        },
        {
            title: "Restaurant Website",
            description: "An elegant restaurant website featuring menu display, online reservations, and beautiful food photography with modern design. Includes booking system and responsive layout for all devices.",
            image: "assets/imgs/restaurant.png",
            technologies: ["React", "TypeScript", "Tailwind CSS"]
        },
       /* {
            title: "Real-time Chat App",
            description: "A modern real-time chat application with instant messaging, user authentication, and responsive design for seamless communication. Features include real-time updates and user management.",
            image: "assets/imgs/real-time-chat-app.png",
            technologies: ["React", "Socket.io", "Node.js"] 
        },  */
        /* {
            title: "Portfolio Website",
            description: "A responsive portfolio website showcasing creative projects with smooth animations and modern neumorphic design principles. Features include dark/light theme toggle and interactive elements.",
            image: "assets/imgs/portfolio.png",
            technologies: ["HTML", "CSS", "JavaScript"]
        }, */
        {
            title: "Rawiah Dashboard",
            description: "A modern admin dashboard built with Next.js, TypeScript, and Tailwind CSS. Features include data visualization, user management, and responsive design for optimal user experience.",
            image: "assets/imgs/DB R.png",
            technologies: ["Next.js", "TypeScript", "Tailwind CSS"]
        },
        {
            title: "KAHF Application",
            description: "A full-stack web application built with Next.js, TypeScript, Tailwind CSS, MongoDB, Node.js, Express, and REST API for comprehensive functionality and modern web development.",
            image: "assets/imgs/kahf 1.png",
            technologies: ["Next.js", "TypeScript", "Tailwind CSS", "MongoDB", "Node.js", "Express"]
        }

    ];

    // Open modal function
    function openModal(projectIndex) {
        const project = projectData[projectIndex];
        
        modalImage.src = project.image;
        modalImage.alt = project.title;
        modalTitle.textContent = project.title;
        modalDescription.textContent = project.description;
        
        // Clear and populate tech tags
        modalTech.innerHTML = '';
        project.technologies.forEach(tech => {
            const techTag = document.createElement('span');
            techTag.className = 'tech-tag';
            techTag.textContent = tech;
            modalTech.appendChild(techTag);
        });
        
        // Show modal
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    // Close modal function
    function closeModal() {
        modalOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    // Add click event listeners to project cards
    projectCards.forEach((card, index) => {
        card.addEventListener('click', () => {
            openModal(index);
        });
        
        // Add cursor pointer to indicate clickable
        card.style.cursor = 'pointer';
    });

    // Close modal event listeners
    modalCloseBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
            closeModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
            closeModal();
        }
    });

    // Social media buttons
    socialBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            // TODO: Add actual social media URLs
        });
    });

    // Neumorphic button interactions
    neuBtns.forEach(btn => {
        btn.addEventListener('mousedown', () => {
            btn.style.transform = 'scale(0.95)';
        });
        
        btn.addEventListener('mouseup', () => {
            btn.style.transform = 'scale(1)';
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'scale(1)';
        });
    });

    // ========================================
    // SKILLS ANIMATION
    // ========================================
    
    function animateSkills() {
        const skillBars = document.querySelectorAll('.skill-progress');
        
        skillBars.forEach(bar => {
            const targetWidth = bar.getAttribute('data-width');
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            entry.target.style.width = targetWidth + '%';
                        }, 200);
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.5
            });
            
            observer.observe(bar);
        });
    }

    // Initialize skills animation
    animateSkills();

    // ========================================
    // KEYBOARD NAVIGATION
    // ========================================
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && sidebar.classList.contains('active')) {
            closeSidebar();
        }
    });
 // ^
window.onscroll = function() {
  const btn = document.getElementById("backToTop");
  if (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200) {
    btn.style.display = "block";
  } else {
    btn.style.display = "none";
  }
};

 
document.getElementById("backToTop").onclick = function() {
  window.scrollTo({ top: 0, behavior: "smooth" });
};




});
