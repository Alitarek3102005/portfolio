
        gsap.registerPlugin(ScrollTrigger);

        // --- 1. PRELOADER & HERO REVEAL ---
        window.addEventListener('load', () => {
            const tl = gsap.timeline();
            tl.to('.preloader', { y: '-100%', duration: 1, ease: 'power4.inOut', delay: 1 })
              .to('.hero h1 span', { y: '0%', duration: 1, stagger: 0.2, ease: 'power4.out' })
              .to('.hero-sub, .btn-mag', { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, '-=0.5')
              .to('.btn-pulse', { opacity: 0.7, duration: 0.5 }, '-=0.5');
        });

        // --- 2. NAVIGATION SCROLL EFFECT ---
        window.addEventListener('scroll', () => {
            const nav = document.getElementById('main-nav');
            const scrollBtn = document.getElementById('scrollToTop');
            
            if (window.scrollY > 100) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
            
            if (window.scrollY > 500) {
                scrollBtn.classList.add('show');
            } else {
                scrollBtn.classList.remove('show');
            }
            
            updateActiveNavLink();
        });
        
        function updateActiveNavLink() {
            const sections = document.querySelectorAll('section[id]');
            const navLinks = document.querySelectorAll('.nav-link');
            
            let currentSectionId = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 100;
                const sectionHeight = section.clientHeight;
                const scrollPosition = window.pageYOffset;
                
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    currentSectionId = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    link.classList.add('active');
                }
            });
        }

        // --- 3. SCROLL TRIGGER ANIMATIONS ---
        
        // About Section
        gsap.from('.reveal-img', {
            scrollTrigger: { trigger: '#about', start: 'top 80%' },
            x: -100, opacity: 0, duration: 1, ease: 'power3.out'
        });
        gsap.from('.reveal-text', {
            scrollTrigger: { trigger: '#about', start: 'top 80%' },
            x: 100, opacity: 0, duration: 1, delay: 0.2, ease: 'power3.out'
        });

        // Tech Stack
        gsap.from('.reveal-stack', {
            scrollTrigger: { trigger: '#skills', start: 'top 80%' },
            y: 50, opacity: 0, duration: 0.8, stagger: 0.2, ease: 'power3.out'
        });
        
        // Services
        gsap.from('.services-grid', {
            scrollTrigger: { trigger: '#services', start: 'top 85%' },
            y: 50, opacity: 0, duration: 0.8, ease: 'power3.out'
        });

        // Projects Reveal (Robust Fix)
        // Hide initially with JS to ensure they are visible if JS fails (progressive enhancement)
        gsap.set(".project-item", {y: 50, opacity: 0});
        ScrollTrigger.batch(".project-item", {
            start: "top 85%",
            onEnter: batch => gsap.to(batch, {opacity: 1, y: 0, stagger: 0.15, duration: 0.8, ease: "power3.out"}),
            onEnterBack: batch => gsap.to(batch, {opacity: 1, y: 0, stagger: 0.15, duration: 0.8})
        });

        // Timeline Reveal
        gsap.from('.timeline-item', {
            scrollTrigger: { trigger: '#timeline', start: 'top 80%' },
            x: -50, opacity: 0, duration: 0.8, stagger: 0.3, ease: 'power3.out'
        });

        // --- 4. THREE.JS STARFIELD ---
        const initThreeJS = () => {
            const container = document.getElementById('webgl-container');
            if(!container) return;
            
            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
            const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
            renderer.setSize(window.innerWidth, window.innerHeight);
            container.appendChild(renderer.domElement);
            
            const geometry = new THREE.BufferGeometry();
            const count = 3000;
            const posArray = new Float32Array(count * 3);
            const colorArray = new Float32Array(count * 3);
            
            for(let i = 0; i < count * 3; i += 3) { 
                posArray[i] = (Math.random() - 0.5) * 20; 
                posArray[i+1] = (Math.random() - 0.5) * 20;
                posArray[i+2] = (Math.random() - 0.5) * 20;
                colorArray[i] = 0.2 + Math.random() * 0.8; 
                colorArray[i+1] = 0.8 + Math.random() * 0.2; 
                colorArray[i+2] = 0.8 + Math.random() * 0.2; 
            }
            
            geometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
            geometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));
            
            const material = new THREE.PointsMaterial({ 
                size: 0.008, vertexColors: true, transparent: true, opacity: 0.9, sizeAttenuation: true
            });
            
            const stars = new THREE.Points(geometry, material);
            scene.add(stars);
            
            const bigStarGeometry = new THREE.BufferGeometry();
            const bigStarCount = 50;
            const bigStarArray = new Float32Array(bigStarCount * 3);
            
            for(let i = 0; i < bigStarCount * 3; i += 3) { 
                bigStarArray[i] = (Math.random() - 0.5) * 25; 
                bigStarArray[i+1] = (Math.random() - 0.5) * 25;
                bigStarArray[i+2] = (Math.random() - 0.5) * 25;
            }
            
            bigStarGeometry.setAttribute('position', new THREE.BufferAttribute(bigStarArray, 3));
            const bigStarMaterial = new THREE.PointsMaterial({ 
                size: 0.03, color: 0x00f3ff, transparent: true, opacity: 0.8, sizeAttenuation: true
            });
            
            const bigStars = new THREE.Points(bigStarGeometry, bigStarMaterial);
            scene.add(bigStars);
            
            camera.position.z = 5;
            
            let mouseX = 0; let mouseY = 0;
            document.addEventListener('mousemove', (event) => {
                mouseX = (event.clientX / window.innerWidth) * 2 - 1;
                mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
            });
            
            const clock = new THREE.Clock();
            const animate = () => {
                requestAnimationFrame(animate);
                const elapsedTime = clock.getElapsedTime();
                stars.rotation.y = elapsedTime * 0.05 + mouseX * 0.5;
                stars.rotation.x = elapsedTime * 0.03 + mouseY * 0.3;
                bigStars.rotation.y = elapsedTime * 0.03;
                bigStars.rotation.x = elapsedTime * 0.02;
                bigStarMaterial.size = 0.03 + Math.sin(elapsedTime * 2) * 0.01;
                renderer.render(scene, camera);
            };
            animate();
            
            window.addEventListener('resize', () => {
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            });
        }
        initThreeJS();

        // --- 5. CURSOR & MAGNETIC ---
        const cursor = document.querySelector('.cursor');
        const cursorDot = document.querySelector('.cursor-dot');
        const magBtn = document.getElementById('mag-btn');
        const interactiveElements = document.querySelectorAll('a, button, .stack-item, .project-item, .stat-box, .service-card');
        
        document.addEventListener('mousemove', (e) => {
            gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.15 });
            gsap.to(cursorDot, { x: e.clientX, y: e.clientY, duration: 0.05 });
        });
        
        interactiveElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                cursor.classList.add('hover');
                cursorDot.classList.add('hover');
            });
            element.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover');
                cursorDot.classList.remove('hover');
            });
        });
        
        magBtn.addEventListener('mousemove', (e) => {
            const rect = magBtn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            gsap.to(magBtn, { x: x * 0.3, y: y * 0.3, duration: 0.5, ease: 'power3.out' });
        });
        
        magBtn.addEventListener('mouseleave', () => {
            gsap.to(magBtn, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.3)' });
        });

        // --- 6. SMOOTH SCROLL ---
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                if(targetId === '#') return;
                const targetElement = document.querySelector(targetId);
                if(targetElement) {
                    window.scrollTo({ top: targetElement.offsetTop - 80, behavior: 'smooth' });
                }
            });
        });

        document.getElementById('scrollToTop').addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });

        // --- 7. RANDOM PULSE EFFECT ---
        function randomPulse() {
            const items = document.querySelectorAll('.stack-item, .stat-box');
            if(items.length > 0){
                const randomIndex = Math.floor(Math.random() * items.length);
                const randomItem = items[randomIndex];
                gsap.to(randomItem, {
                    scale: 1.05, duration: 0.3, yoyo: true, repeat: 1, ease: 'power2.inOut',
                    onComplete: () => { setTimeout(randomPulse, Math.random() * 3000 + 2000); }
                });
            }
        }
        setTimeout(randomPulse, 3000);
