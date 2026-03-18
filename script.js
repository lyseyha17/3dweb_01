document.addEventListener('DOMContentLoaded', () => {
    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            // Remove active class from all nav links
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
            });
            
            // Add active class to clicked link
            this.classList.add('active');

            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Button push effect
    const buttons = document.querySelectorAll('button, .article-card');
    buttons.forEach(btn => {
        btn.addEventListener('mousedown', () => {
            btn.style.transform = btn.classList.contains('article-card') ? 'scale(0.98)' : 'scale(0.95)';
        });
        btn.addEventListener('mouseup', () => {
            btn.style.transform = '';
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });

    // Handle Spline errors
    const splineViewer = document.querySelector('spline-viewer');
    if (splineViewer) {
        splineViewer.addEventListener('error', () => {
            console.error('Failed to load Spline scene.');
        });
    }

    // Play Mode Toggle feature
    const playToggle = document.getElementById('play-mode-toggle');
    if (playToggle) {
        playToggle.addEventListener('change', function() {
            if (this.checked) {
                document.body.classList.add('play-mode');
            } else {
                document.body.classList.remove('play-mode');
            }
        });
    }
});
