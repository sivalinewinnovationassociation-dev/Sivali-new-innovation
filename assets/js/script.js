document.addEventListener("DOMContentLoaded", () => {
    
    // --- Modern Reveal On Scroll Intersection Observer ---
    const revealElements = document.querySelectorAll(".scroll-reveal");
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target); 
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // --- Dynamic Background Tech Particles System ---
    const particleContainer = document.getElementById("particles");
    const particleCount = 35;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement("div");
        particle.style.position = "absolute";
        particle.style.backgroundColor = i % 2 === 0 ? "rgba(0, 210, 255, 0.25)" : "rgba(46, 204, 113, 0.15)";
        
        const size = Math.random() * 4 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.borderRadius = "50%";
        
        particle.style.top = `${Math.random() * 100}vh`;
        particle.style.left = `${Math.random() * 100}vw`;
        
        particle.animate([
            { transform: "translateY(0px) translateX(0px)" },
            { transform: `translateY(${Math.random() * -80 - 20}px) translateX(${Math.random() * 40 - 20}px)` }
        ], {
            duration: Math.random() * 4000 + 4000,
            iterations: Infinity,
            direction: "alternate",
            easing: "ease-in-out"
        });

        particleContainer.appendChild(particle);
    }

    // --- Active Link Syncing with Bootstrap Navbar ---
    const sections = document.querySelectorAll("section");
    const navItems = document.querySelectorAll(".navbar-nav .custom-link");

    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute("id");
            }
        });

        navItems.forEach(item => {
            item.classList.remove("active");
            if (item.getAttribute("href").slice(1) === current) {
                item.classList.add("active");
            }
        });
    });

    // --- Automated Stats Numerical Counter Animation ---
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const speed = 150; 
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 15);
            } else {
                counter.innerText = target;
            }
        };
        
        const statSection = document.querySelector('.about-section');
        const countObserver = new IntersectionObserver((entries) => {
            if(entries[0].isIntersecting){
                updateCount();
            }
        }, { threshold: 0.2 });
        countObserver.observe(statSection);
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const overlay = document.getElementById("transition-overlay");

    // Make sure the overlay is cleanly hidden on a fresh page load
    if (overlay) {
        overlay.style.display = "none";
        overlay.style.clipPath = "circle(0% at 50% 50%)";
    }

    // --- HANDLE OUTBOUND TRANSITION (ON TEXT BUTTON CLICK) ---
    const transitionLinks = document.querySelectorAll(".mask-trigger");
    
    transitionLinks.forEach(link => {
        link.addEventListener("click", function(e) {
            e.preventDefault();
            const targetUrl = this.getAttribute("href");
            
            // Calculate the exact center coordinates of the clicked button/text
            const rect = this.getBoundingClientRect();
            const clickX = rect.left + (rect.width / 2);
            const clickY = rect.top + (rect.height / 2);

            if (overlay) {
                // Prepare the overlay and snap it to 0% right at the text coordinates
                overlay.style.display = "block";
                overlay.style.transition = "none";
                overlay.style.clipPath = `circle(0% at ${clickX}px ${clickY}px)`;
                
                // Force a browser repaint, then scale the circle up to 150% from that origin point
                requestAnimationFrame(() => {
                    setTimeout(() => {
                        overlay.style.transition = "clip-path 1.1s cubic-bezier(0.76, 0, 0.24, 1)";
                        overlay.style.clipPath = `circle(150% at ${clickX}px ${clickY}px)`;
                    }, 20);
                });
            }

            // Perform a clean redirect once the screen is fully masked out
            setTimeout(() => {
                window.location.href = targetUrl;
            }, 1100);
        });
    });
});