/**
 * Main Logic
 */

// WebGL Background
const initWebGL = () => {
    const container = document.getElementById('webgl-container');
    if (!container || !window.THREE) return;

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Create a dot-matrix particle field
    const particlesCount = 2000;
    const positions = new Float32Array(particlesCount * 3);
    const colors = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 2;
        positions[i + 1] = (Math.random() - 0.5) * 2;
        positions[i + 2] = 0;

        colors[i] = 0.47; // #78716C approx
        colors[i + 1] = 0.44;
        colors[i + 2] = 0.42;
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
        size: 0.002,
        vertexColors: true,
        transparent: true,
        opacity: 0.3,
        sizeAttenuation: false
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    const animate = (time) => {
        requestAnimationFrame(animate);
        
        // Slow breathing pulse
        const pulse = Math.sin(time * 0.001) * 0.1 + 0.9;
        particles.scale.set(pulse, pulse, 1);
        
        // Pointer drift (simplified)
        particles.rotation.z += 0.0001;

        renderer.render(scene, camera);
    };

    animate(0);

    window.addEventListener('resize', () => {
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
};

// Form Validation
const initForms = () => {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;
            const inputs = form.querySelectorAll('input[required], textarea[required]');
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.style.borderColor = 'red';
                } else {
                    input.style.borderColor = 'var(--color-border)';
                }

                if (input.type === 'email' && !validateEmail(input.value)) {
                    isValid = false;
                    input.style.borderColor = 'red';
                }
            });

            if (isValid) {
                alert('Thank you! Your inquiry has been sent.');
                form.reset();
            }
        });
    });
};

const validateEmail = (email) => {
    return String(email)
        .toLowerCase()
        .match(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/);
};

// Properties Filtering
const initFiltering = () => {
    const filterType = document.getElementById('filter-type');
    const filterPrice = document.getElementById('filter-price');
    const filterBeds = document.getElementById('filter-beds');
    const resetButton = document.getElementById('reset-filters');
    const grid = document.getElementById('properties-grid');
    const noResults = document.getElementById('no-results');
    
    if (!grid) return;

    const applyFilters = () => {
        const type = filterType ? filterType.value : 'all';
        const priceRange = filterPrice ? filterPrice.value : 'all';
        const beds = filterBeds ? filterBeds.value : 'any';
        const cards = grid.querySelectorAll('.property-card');
        let visibleCount = 0;

        cards.forEach(card => {
            const cardType = card.dataset.category;
            const cardPrice = parseInt(card.dataset.price);
            const cardBeds = parseInt(card.dataset.beds) || 0;
            
            let showType = type === 'all' || cardType === type;
            let showPrice = priceRange === 'all';
            let showBeds = beds === 'any' || cardBeds >= parseInt(beds);

            if (priceRange === '0-1000000') showPrice = cardPrice <= 1000000;
            else if (priceRange === '1000000-2000000') showPrice = cardPrice > 1000000 && cardPrice <= 2000000;
            else if (priceRange === '2000000-3000000') showPrice = cardPrice > 2000000 && cardPrice <= 3000000;
            else if (priceRange === '3000000+') showPrice = cardPrice > 3000000;

            if (showType && showPrice && showBeds) {
                visibleCount++;
                if (card.style.display === 'none') {
                    card.style.display = 'block';
                    gsap.fromTo(card, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: "expo.out" });
                }
            } else {
                if (card.style.display !== 'none') {
                    gsap.to(card, { 
                        opacity: 0, 
                        y: 10, 
                        duration: 0.3, 
                        ease: "expo.in",
                        onComplete: () => { card.style.display = 'none'; }
                    });
                }
            }
        });

        // Handle no results message
        if (noResults) {
            if (visibleCount === 0) {
                noResults.style.display = 'block';
                gsap.to(noResults, { opacity: 1, duration: 0.5, delay: 0.3 });
            } else {
                gsap.to(noResults, { opacity: 0, duration: 0.2, onComplete: () => { noResults.style.display = 'none'; } });
            }
        }
    };

    if (filterType) filterType.addEventListener('change', applyFilters);
    if (filterPrice) filterPrice.addEventListener('change', applyFilters);
    if (filterBeds) filterBeds.addEventListener('change', applyFilters);

    if (resetButton) {
        resetButton.addEventListener('click', () => {
            // Reset standard selects
            if (filterType) filterType.selectedIndex = 0;
            if (filterPrice) filterPrice.selectedIndex = 0;
            if (filterBeds) filterBeds.selectedIndex = 0;

            // Update custom selects UI
            const selects = [filterType, filterPrice, filterBeds];
            selects.forEach(select => {
                if (!select) return;
                const wrapper = select.nextElementSibling;
                if (wrapper && wrapper.classList.contains('custom-select')) {
                    const trigger = wrapper.querySelector('.custom-select-trigger span');
                    const options = wrapper.querySelectorAll('.custom-option');
                    
                    if (trigger) trigger.textContent = select.options[0].textContent;
                    
                    options.forEach((opt, idx) => {
                        if (idx === 0) opt.classList.add('selected');
                        else opt.classList.remove('selected');
                    });
                }
                // Trigger change to apply filters
                select.dispatchEvent(new Event('change'));
            });
        });
    }
};

// GSAP Animations
const initAnimations = () => {
    if (typeof gsap === 'undefined') return;

    gsap.registerPlugin(ScrollTrigger);

    // Fade in reveal elements on scroll
    const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    reveals.forEach(el => {
        gsap.to(el, {
            opacity: 1,
            x: 0,
            y: 0,
            duration: 1.2,
            ease: "expo.out",
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
                toggleActions: "play none none none"
            }
        });
    });

    // Hero v3 Entrance
    const heroV3 = document.querySelector('.hero-v3');
    if (heroV3) {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });

        tl.from(".hero-bg-text", {
            opacity: 0,
            scale: 1.2,
            duration: 2.5
        })
        .from(".hero-v3-content .reveal-v3", {
            y: 100,
            opacity: 0,
            duration: 1.5,
            stagger: 0.15
        }, "-=2")
        .from(".main-visual-wrap", {
            scale: 1.5,
            opacity: 0,
            duration: 2,
            ease: "expo.out"
        }, "-=1.8")
        .from(".reveal-v3-card", {
            scale: 0,
            opacity: 0,
            duration: 1,
            stagger: 0.3,
            ease: "back.out(1.7)"
        }, "-=1")
        .from(".hero-v3-footer .reveal-v3", {
            y: 50,
            opacity: 0,
            duration: 1,
            stagger: 0.1
        }, "-=0.5");
    }

    // Header reveal
    gsap.from('header', {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    });

    // Stagger property cards
    ScrollTrigger.batch(".property-card", {
        onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, stagger: 0.15, duration: 1, ease: "power3.out" }),
    });

    // Button hovers
    const buttons = document.querySelectorAll('.btn-secondary');
    buttons.forEach(btn => {
        btn.addEventListener('mouseenter', () => {
            gsap.to(btn, { scale: 1.02, duration: 0.3, ease: "power2.out" });
        });
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, { scale: 1, duration: 0.3, ease: "power2.out" });
        });
    });
};

// Mobile Menu Toggle
const initMenu = () => {
    const toggleMenu = () => {
        const navLinks = document.querySelector('.nav-links');
        const toggle = document.querySelector('.mobile-nav-toggle');
        if (navLinks && toggle) {
            navLinks.classList.toggle('active');
            toggle.classList.toggle('active');
            document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : 'auto';
        }
    };

    const toggle = document.querySelector('.mobile-nav-toggle');
    if (toggle) {
        toggle.addEventListener('click', toggleMenu);
    }

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                toggleMenu();
            }
        });
    });
};

// Component Loader
const adjustLinks = (element, isSubFolder) => {
    const links = element.querySelectorAll('a');
    links.forEach(link => {
        const href = link.getAttribute('href');
        if (href && !href.startsWith('http') && !href.startsWith('#')) {
            if (isSubFolder) {
                // In /pages/, home is up one level, others in same folder
                if (href === 'index.html') {
                    link.href = '../index.html';
                }
            } else {
                // In root, home is index.html, others in /pages/
                if (href !== 'index.html' && !href.startsWith('pages/')) {
                    link.href = 'pages/' + href;
                }
            }
        }
    });
};

const loadHeader = async () => {
    const header = document.querySelector('header');
    if (!header) return;

    try {
        const isSubFolder = window.location.pathname.includes('pages');
        const path = isSubFolder ? '../components/header.html' : 'components/header.html';
        const response = await fetch(path);
        const html = await response.text();
        header.innerHTML = html;
        
        adjustLinks(header, isSubFolder);

        // Mark active page
        const currentPage = document.body.dataset.page;
        const navLinks = header.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            if (link.dataset.page === currentPage) {
                link.classList.add('active');
            }
        });

        initMenu();
    } catch (err) {
        console.error('Error loading header:', err);
    }
};

const loadFooter = async () => {
    const footer = document.querySelector('footer');
    if (!footer) return;

    try {
        const isSubFolder = window.location.pathname.includes('pages');
        const path = isSubFolder ? '../components/footer.html' : 'components/footer.html';
        const response = await fetch(path);
        const html = await response.text();
        footer.innerHTML = html;
        
        adjustLinks(footer, isSubFolder);
    } catch (err) {
        console.error('Error loading footer:', err);
    }
};

// Custom Select Enhancement
const initCustomSelects = () => {
    const selects = document.querySelectorAll('select:not(.replaced)');
    
    selects.forEach(select => {
        const wrapper = document.createElement('div');
        wrapper.className = 'custom-select';
        
        const trigger = document.createElement('div');
        trigger.className = 'custom-select-trigger';
        
        const selectedText = select.options[select.selectedIndex].textContent;
        trigger.innerHTML = `<span>${selectedText}</span><div class="arrow"></div>`;
        
        const optionsContainer = document.createElement('div');
        optionsContainer.className = 'custom-options';
        
        Array.from(select.options).forEach((option, index) => {
            const opt = document.createElement('div');
            opt.className = 'custom-option';
            if (index === select.selectedIndex) opt.classList.add('selected');
            opt.textContent = option.textContent;
            opt.dataset.value = option.value;
            
            opt.addEventListener('click', (e) => {
                e.stopPropagation();
                select.value = option.value;
                trigger.querySelector('span').textContent = option.textContent;
                
                optionsContainer.querySelectorAll('.custom-option').forEach(o => o.classList.remove('selected'));
                opt.classList.add('selected');
                
                wrapper.classList.remove('active');
                
                // Trigger change event on original select
                select.dispatchEvent(new Event('change'));
            });
            
            optionsContainer.appendChild(opt);
        });
        
        wrapper.appendChild(trigger);
        wrapper.appendChild(optionsContainer);
        
        select.classList.add('replaced');
        select.parentNode.insertBefore(wrapper, select.nextSibling);
        
        trigger.addEventListener('click', (e) => {
            e.stopPropagation();
            // Close other selects
            document.querySelectorAll('.custom-select').forEach(s => {
                if (s !== wrapper) s.classList.remove('active');
            });
            wrapper.classList.toggle('active');
        });
    });
    
    // Close on outside click
    document.addEventListener('click', () => {
        document.querySelectorAll('.custom-select').forEach(s => s.classList.remove('active'));
    });
};

// Filter Drawer Toggle
function initFilterDrawer() {
    const toggle = document.getElementById('filter-toggle');
    const container = document.getElementById('filter-panel-container');
    const backdrop = document.getElementById('filter-backdrop');
    
    if (!toggle || !container || !backdrop) return;

    function openFilters() {
        container.classList.add('active');
        backdrop.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeFilters() {
        container.classList.remove('active');
        backdrop.classList.remove('active');
        document.body.style.overflow = '';
    }

    toggle.addEventListener('click', openFilters);
    backdrop.addEventListener('click', closeFilters);

    // Delegate close button click since it's loaded dynamically
    container.addEventListener('click', (e) => {
        if (e.target.id === 'filter-close') {
            closeFilters();
        }
    });
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    loadHeader();
    loadFooter();
    initWebGL();
    initForms();
    initFiltering();
    initAnimations();
    initFilterDrawer(); // Initialize filter drawer
    initCustomSelects(); // Initialize custom dropdowns
});
