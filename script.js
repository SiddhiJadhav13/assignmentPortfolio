/* ==========================================================================
   Siddhi Jadhav Student Portfolio - Interactive System (Vanilla JS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------------------------
    // 1. Data Store (Projects, Blog, Certificates)
    // ----------------------------------------------------------------------
    const projectDatabase = {
        'proj-1': {
            title: 'Hire Ready Portal',
            category: 'web',
            type: 'Responsive Web Application',
            award: 'Active Vercel Deployment 🚀',
            desc: 'Hire Ready is an interactive student academic results lookup portal designed and deployed to present academic grades and semester scores in a clean, easily sortable layout. Deployed live on Vercel, it features real-time search indexing, visual grade markers, responsive layouts for multiple screens, and accessible structure tags. The design was carefully optimized to allow administrators and students to review score breakdowns instantly without delays or page refreshes.',
            features: [
                'Live lookup dashboard with search filter fields',
                'Responsive CSS layout that scales tables to mobile viewports',
                'Vercel integration supporting continuous integration and serverless builds',
                'Accessible HTML5 tags for screen readers',
                'Visual indicators for pass/fail grades'
            ],
            media: `<svg class="project-svg-placeholder" viewBox="0 0 400 250">
                        <rect width="100%" height="100%" fill="url(#proj1-grad)"/>
                        <circle cx="200" cy="125" r="60" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="10"/>
                        <path d="M175 125 L190 140 L225 105" fill="none" stroke="var(--clr-accent-sec)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
                        <text x="50%" y="210" text-anchor="middle" fill="#fff" font-family="Outfit" font-weight="700" font-size="18">Hire Ready Results Dashboard</text>
                    </svg>`
        },
        'proj-2': {
            title: 'Shankar Clothes Store',
            category: 'shopify',
            type: 'E-commerce Customization',
            award: 'Fashion Retail Launch 🛍️',
            desc: 'Shankar Clothes is an end-to-end Shopify custom clothing storefront designed to offer an elegant, premium retail experience. It features liquid template integrations, layout alignments, custom collections displays, cart drawer optimizations, and speed refinements. Built during the Shopify Developer internship, it focuses on customer conversions, page weight reductions to optimize load times, and custom font weights matching the brand guidelines.',
            features: [
                'Custom liquid layout schema additions',
                'Custom collection grids and visual hover filters',
                'Highly responsive hero banner sliders',
                'Sliding side cart drawer configuration',
                'SEO-optimized tags and image alt-attributes'
            ],
            media: `<svg class="project-svg-placeholder" viewBox="0 0 400 250">
                        <rect width="100%" height="100%" fill="url(#proj2-grad)"/>
                        <rect x="150" y="75" width="100" height="100" rx="10" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="6"/>
                        <circle cx="200" cy="125" r="25" fill="var(--clr-accent)"/>
                        <text x="50%" y="210" text-anchor="middle" fill="#fff" font-family="Outfit" font-weight="700" font-size="18">eCommerce Theme Engine</text>
                    </svg>`
        },
        'proj-3': {
            title: 'Pahadan Beauty Store',
            category: 'shopify',
            type: 'Shopify Storefront Design',
            award: 'Premium Cosmetics Launch 💄',
            desc: 'Pahadan Beauty is a premium cosmetics e-commerce storefront crafted and managed end to end with a focus on storefront aesthetics, visual polish, and responsive scaling. It integrates custom collection page templates, slide-in filter actions, and page weight reductions to optimize load times. The e-commerce layout was structured to highlight product images with hover zoom transitions.',
            features: [
                'End-to-end Shopify store configuration and catalog staging',
                'Fluid collection filter panels and custom search fields',
                'Image lazy-loading integrations to ensure fast viewport loads',
                'Responsive styling tested on mobile and tablet screens',
                'Dynamic shipping calculation tags'
            ],
            media: `<svg class="project-svg-placeholder" viewBox="0 0 400 250">
                        <rect width="100%" height="100%" fill="url(#proj3-grad)"/>
                        <rect x="100" y="50" width="200" height="130" rx="8" fill="none" stroke="#fff" stroke-width="4" opacity="0.3"/>
                        <line x1="100" y1="75" x2="300" y2="75" stroke="#fff" stroke-width="2" opacity="0.3"/>
                        <text x="50%" y="210" text-anchor="middle" fill="#fff" font-family="Outfit" font-weight="700" font-size="18">Beauty Storefront Staging</text>
                    </svg>`
        }
    };

    const blogDatabase = {
        'blog-1': {
            title: 'How Data Analytics Informs Modern UX Design',
            category: 'Data Analytics',
            meta: 'June 12, 2026 • 3 Min Read',
            content: `
                <p>Many developers view design and data as two entirely separate fields. But when building functional web portals, analyzing user metrics is the single most effective way to optimize interfaces.</p>
                
                <h3>Evaluating Dropoff Points</h3>
                <p>When studying student behavior on portals like <em>Hire Ready</em>, we track page session paths. If users consistently click a secondary tab to find basic grades, it suggests that the homepage lacks immediate visual hierarchy. By moving high-demand search parameters to the top of the viewport, search interactions speed up.</p>
                
                <blockquote>"Data analytics turns subjective design decisions into objective layout iterations."</blockquote>

                <h3>Key Analytics KPIs</h3>
                <p>In web portals, I focus on monitoring three primary metrics:</p>
                <ul>
                    <li><strong>Page Load Indices:</strong> Making sure script sizes are small so viewports load in under 1.5 seconds.</li>
                    <li><strong>Click Maps:</strong> Verifying if buttons are large enough for thumb taps.</li>
                    <li><strong>Form Completion Times:</strong> Ensuring text fields are minimal to reduce user fatigue.</li>
                </ul>
            `
        },
        'blog-2': {
            title: 'Navigating the Shopify Theme Ecosystem',
            category: 'Shopify Development',
            meta: 'May 18, 2026 • 4 Min Read',
            content: `
                <p>Integrating custom retail experiences requires a thorough understanding of Shopify's structure and Liquid rendering engine. During my internships, I learned how to modify layouts to align with client expectations.</p>
                
                <h3>Understanding Liquid Schemas</h3>
                <p>Shopify uses <strong>Liquid</strong>—a ruby-based template engine—to load dynamic store contents. Rather than hardcoding product details, we write configuration loops. By adding custom settings schemas to theme sections, we enable store owners to modify slide headers, promotional text, or card filters directly from the Shopify Admin panel without code edits.</p>
                
                <blockquote>"Good Shopify development balances clean code with visual ease-of-use for the non-technical store managers."</blockquote>

                <h3>Performance Optimizations</h3>
                <p>To ensure pages like <em>Pahadan Beauty</em> load quickly, e-commerce assets must be optimized. Tips include using responsive image sizes ('image_tag' filters), lazy loading below-the-fold images, and minimizing theme app block scripts.</p>
            `
        },
        'blog-3': {
            title: 'Why Full Stack Engineering is Pivotal for Career Growth',
            category: 'Full Stack Development',
            meta: 'April 05, 2026 • 3 Min Read',
            content: `
                <p>Writing standalone HTML blocks or isolated Python scripts is a great start. But the true power of software engineering lies in connecting front-end views directly to back-end models.</p>
                
                <h3>Connecting View and Data</h3>
                <p>In full-stack architectures (like Java Servlet endpoints or React components connecting to MongoDB), a developer must understand how data travels. When a user enters a query, the front end sends a secure request (like a fetch API call). The backend parses this query, calls a database index (SQL or NoSQL), and returns a structured JSON payload.</p>
                
                <blockquote>"Understanding the full lifecycle of data allows you to debug issues immediately, rather than guessing if the error is in the UI or the database."</blockquote>

                <h3>Building a Portfolio Tech Stack</h3>
                <p>By learning React, JavaScript, Node, and SQL concurrently, IT students develop systems thinking. This helps you design scalable schemas and cleaner REST API routes.</p>
            `
        }
    };

    const certificatesList = [
        {
            id: 'cert-1',
            title: 'Deloitte Global Work Experience',
            sub: 'Technology Virtual Internship - 2024',
            category: 'experience',
            mockupClass: '',
            emoji: '🏅',
            header: 'DELOITTE GLOBAL'
        },
        {
            id: 'cert-2',
            title: 'Web Full Stack Certification',
            sub: 'React & Web Development - 2024',
            category: 'fullstack',
            mockupClass: 'mockup-silver',
            emoji: '🥈',
            header: 'WEB FULL STACK'
        },
        {
            id: 'cert-3',
            title: 'Java Full Stack Certificate',
            sub: 'Object Models & DBMS Endpoint - 2023',
            category: 'fullstack',
            mockupClass: 'mockup-bronze',
            emoji: '🥉',
            header: 'JAVA FULL STACK'
        },
        {
            id: 'cert-4',
            title: 'IBM Python Data Analysis',
            sub: 'Cognitive Class DA0101EN - 2023',
            category: 'analytics',
            mockupClass: 'mockup-special',
            emoji: '🐍',
            header: 'IBM DATABASES'
        }
    ];

    // ----------------------------------------------------------------------
    // 2. Theme Toggler (Dark/Light Mode)
    // ----------------------------------------------------------------------
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Load persisted theme
    const savedTheme = localStorage.getItem('theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
        htmlElement.setAttribute('data-theme', nextTheme);
        localStorage.setItem('theme', nextTheme);
    });

    // ----------------------------------------------------------------------
    // 3. Sticky Header and Active Nav Highlights
    // ----------------------------------------------------------------------
    const header = document.getElementById('header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    const handleScroll = () => {
        // Sticky Header scroll styling
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Back to Top button visibility
        const backToTopBtn = document.getElementById('back-to-top');
        if (window.scrollY > 600) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call

    // Scroll active link highlight using Intersection Observer
    const navObserverOptions = {
        root: null,
        rootMargin: '-30% 0px -60% 0px',
        threshold: 0
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, navObserverOptions);

    sections.forEach(section => navObserver.observe(section));

    // Back to top scroll handler
    document.getElementById('back-to-top').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ----------------------------------------------------------------------
    // 4. Mobile Menu Navigation Toggler
    // ----------------------------------------------------------------------
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    mobileToggle.addEventListener('click', () => {
        const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
        mobileToggle.setAttribute('aria-expanded', !isExpanded);
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking nav links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.setAttribute('aria-expanded', 'false');
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // ----------------------------------------------------------------------
    // 5. Scroll Reveal System using Intersection Observer
    // ----------------------------------------------------------------------
    const revealElements = document.querySelectorAll(
        '.reveal-fade, .reveal-scale, .reveal-slide-left, .reveal-slide-right, .reveal-slide-up'
    );

    const revealObserverOptions = {
        root: null,
        rootMargin: '0px 0px 100px 0px', // Trigger 100px before entering viewport
        threshold: 0.01 // Trigger immediately on 1% visibility
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            // Safe fallback: trigger if intersecting OR already in/above the viewport
            const rect = entry.boundingClientRect;
            const isInViewport = rect.top < window.innerHeight;
            
            if (entry.isIntersecting || isInViewport) {
                const delay = entry.target.getAttribute('data-delay');
                if (delay) {
                    entry.target.style.transitionDelay = delay + 's';
                }
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, revealObserverOptions);

    revealElements.forEach(element => revealObserver.observe(element));

    // ----------------------------------------------------------------------
    // 6. Statistics Counter Animation
    // ----------------------------------------------------------------------
    const statsSection = document.querySelector('.hero-stats-container');
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    const countUp = (element) => {
        const target = parseInt(element.getAttribute('data-target'), 10);
        const duration = 1500; // milliseconds
        const startTime = performance.now();

        const updateCount = (currentTime) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            
            // Ease out quad calculation
            const easeProgress = progress * (2 - progress);
            const currentValue = Math.floor(easeProgress * target);
            
            element.textContent = currentValue;

            if (progress < 1) {
                requestAnimationFrame(updateCount);
            } else {
                element.textContent = target;
            }
        };

        requestAnimationFrame(updateCount);
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statNumbers.forEach(num => countUp(num));
                statsAnimated = true;
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    if (statsSection) {
        statsObserver.observe(statsSection);
    }

    // ----------------------------------------------------------------------
    // 7. Academic Progress & Radial Fills Animation
    // ----------------------------------------------------------------------
    const academicsSection = document.getElementById('academics');
    const progressBarFills = document.querySelectorAll('.progress-bar-fill');
    const academicRadialFill = document.querySelector('.academics-stats .radial-fill');
    const academicRadialVal = document.querySelector('.radial-val');
    let academicsAnimated = false;

    const animateAcademics = () => {
        // Animate linear progress bars
        progressBarFills.forEach(fill => {
            const targetWidth = fill.getAttribute('data-progress');
            fill.style.width = targetWidth;
        });

        // Animate circular radial progress gauge (9.11 CGPA out of 10)
        if (academicRadialFill) {
            const percentage = 91; // approx stroke percentage for 9.11/10
            const displayValue = 9.11;
            const circumference = 314;
            const strokeDashoffset = circumference - (percentage / 100) * circumference;
            
            academicRadialFill.style.strokeDasharray = circumference;
            academicRadialFill.style.strokeDashoffset = strokeDashoffset;

            // Increment numbers
            const duration = 1500;
            const startTime = performance.now();

            const updateRadialCount = (currentTime) => {
                const elapsedTime = currentTime - startTime;
                const progress = Math.min(elapsedTime / duration, 1);
                const easeProgress = progress * (2 - progress);
                const currentValue = (easeProgress * displayValue).toFixed(2);

                academicRadialVal.textContent = currentValue;

                if (progress < 1) {
                    requestAnimationFrame(updateRadialCount);
                } else {
                    academicRadialVal.textContent = displayValue;
                }
            };
            requestAnimationFrame(updateRadialCount);
        }
    };

    const academicsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !academicsAnimated) {
                animateAcademics();
                academicsAnimated = true;
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    if (academicsSection) {
        academicsObserver.observe(academicsSection);
    }

    // ----------------------------------------------------------------------
    // 8. Skill Progress Radial Fills Animation
    // ----------------------------------------------------------------------
    const skillsSection = document.getElementById('skills');
    const skillRingFills = document.querySelectorAll('.skill-ring-fill');
    let skillsAnimated = false;

    const animateSkills = () => {
        skillRingFills.forEach(fill => {
            const targetVal = parseInt(fill.getAttribute('data-val'), 10);
            const circumference = 201;
            const strokeDashoffset = circumference - (targetVal / 100) * circumference;

            fill.style.strokeDasharray = circumference;
            fill.style.strokeDashoffset = strokeDashoffset;
        });
    };

    const skillsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !skillsAnimated) {
                animateSkills();
                skillsAnimated = true;
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    if (skillsSection) {
        skillsObserver.observe(skillsSection);
    }

    // ----------------------------------------------------------------------
    // 9. Filter Controls (Projects Showcase & Certificate Gallery)
    // ----------------------------------------------------------------------
    const setupFilter = (filterButtons, cards) => {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                cards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    if (filterValue === 'all' || category === filterValue) {
                        card.style.display = '';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1)';
                        }, 20);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'scale(0.95)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    };

    // Project filtering
    const projectFilterButtons = document.querySelectorAll('#projects .filter-btn');
    const projectCards = document.querySelectorAll('.projects-grid .project-card');
    setupFilter(projectFilterButtons, projectCards);

    // Certificate filtering
    const certificateFilterButtons = document.querySelectorAll('#certificates .filter-btn');
    const certificateCards = document.querySelectorAll('.gallery-grid .gallery-item');
    setupFilter(certificateFilterButtons, certificateCards);

    // ----------------------------------------------------------------------
    // 10. Project details Modals
    // ----------------------------------------------------------------------
    const projectModal = document.getElementById('project-modal');
    const projectModalClose = document.getElementById('project-modal-close');
    const openModalButtons = document.querySelectorAll('.open-modal-btn');

    const openProjectModal = (projId) => {
        const data = projectDatabase[projId];
        if (!data) return;

        // Populate elements
        document.getElementById('modal-project-title').textContent = data.title;
        document.getElementById('modal-project-badge').textContent = data.category.toUpperCase();
        document.getElementById('modal-project-type').textContent = data.type;
        document.getElementById('modal-project-award').textContent = data.award;
        document.getElementById('modal-project-desc').textContent = data.desc;
        document.getElementById('modal-project-media').innerHTML = data.media;

        // Features list
        const featuresContainer = document.getElementById('modal-project-features');
        featuresContainer.innerHTML = '';
        data.features.forEach(f => {
            const li = document.createElement('li');
            li.textContent = f;
            featuresContainer.appendChild(li);
        });

        // Actions
        const actionArea = document.getElementById('modal-project-extra-link');
        let linkTarget = "#";
        if (projId === 'proj-1') linkTarget = "https://hire-ready-kappa.vercel.app/student/results";
        else if (projId === 'proj-2') linkTarget = "https://shankar-clothes-2.myshopify.com/";
        else if (projId === 'proj-3') linkTarget = "https://pahadan.beauty/";

        actionArea.innerHTML = `<button class="btn btn-primary btn-small" onclick="window.open('${linkTarget}', '_blank')">Visit Live Site</button>`;

        // Show modal
        projectModal.classList.add('active');
        projectModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    const closeProjectModal = () => {
        projectModal.classList.remove('active');
        projectModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    openModalButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.currentTarget.closest('.project-card');
            const projId = card.getAttribute('data-id');
            openProjectModal(projId);
        });
    });

    projectModalClose.addEventListener('click', closeProjectModal);
    projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) closeProjectModal();
    });

    // ----------------------------------------------------------------------
    // 11. Certificates Lightbox Preview & Slider
    // ----------------------------------------------------------------------
    const certLightbox = document.getElementById('cert-lightbox');
    const lightboxClose = document.getElementById('cert-lightbox-close');
    const lightboxPrev = document.getElementById('lightbox-prev');
    const lightboxNext = document.getElementById('lightbox-next');
    const lightboxMockup = document.getElementById('lightbox-mockup-target');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const certificateItems = document.querySelectorAll('.gallery-grid .gallery-item');
    let currentCertIndex = 0;
    let activeCertificates = [];

    const getActiveCertificates = () => {
        const activeFilterBtn = document.querySelector('#certificates .filter-btn.active');
        const currentFilter = activeFilterBtn ? activeFilterBtn.getAttribute('data-filter') : 'all';

        return certificatesList.filter(cert => currentFilter === 'all' || cert.category === currentFilter);
    };

    const renderMockupInLightbox = (certData) => {
        if (!certData) return;
        lightboxMockup.innerHTML = `
            <div class="cert-mockup ${certData.mockupClass}">
                <div class="cert-border">
                    <div class="cert-header" style="font-size: 14px; letter-spacing: 4px;">${certData.header}</div>
                    <div class="cert-recipient" style="font-size: 28px; margin-top: 10px;">${certData.title}</div>
                    <div class="cert-achievement" style="font-size: 16px;">Presented to Siddhi Jadhav</div>
                    <div class="cert-seal" style="font-size: 40px; margin-top: 10px;">${certData.emoji}</div>
                </div>
            </div>
        `;
        lightboxCaption.textContent = `${certData.title} — ${certData.sub}`;
    };

    const openLightbox = (certId) => {
        activeCertificates = getActiveCertificates();
        currentCertIndex = activeCertificates.findIndex(c => c.id === certId);
        if (currentCertIndex === -1) return;

        renderMockupInLightbox(activeCertificates[currentCertIndex]);
        certLightbox.classList.add('active');
        certLightbox.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    const closeLightbox = () => {
        certLightbox.classList.remove('active');
        certLightbox.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    const navigateLightbox = (direction) => {
        if (activeCertificates.length === 0) return;
        currentCertIndex = (currentCertIndex + direction + activeCertificates.length) % activeCertificates.length;
        renderMockupInLightbox(activeCertificates[currentCertIndex]);
    };

    certificateItems.forEach(item => {
        item.addEventListener('click', (e) => {
            const certId = e.currentTarget.getAttribute('data-id');
            openLightbox(certId);
        });
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
    lightboxNext.addEventListener('click', () => navigateLightbox(1));
    
    certLightbox.addEventListener('click', (e) => {
        if (e.target === certLightbox) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
        if (!certLightbox.classList.contains('active')) return;
        if (e.key === 'ArrowLeft') navigateLightbox(-1);
        if (e.key === 'ArrowRight') navigateLightbox(1);
        if (e.key === 'Escape') closeLightbox();
    });

    // ----------------------------------------------------------------------
    // 12. Student Blog modals
    // ----------------------------------------------------------------------
    const blogModal = document.getElementById('blog-modal');
    const blogModalClose = document.getElementById('blog-modal-close');
    const readBlogButtons = document.querySelectorAll('.read-more-blog-btn');

    const openBlogModal = (blogId) => {
        const data = blogDatabase[blogId];
        if (!data) return;

        document.getElementById('modal-blog-title').textContent = data.title;
        document.getElementById('modal-blog-badge').textContent = data.category;
        document.getElementById('modal-blog-meta').textContent = data.meta;
        document.getElementById('modal-blog-content').innerHTML = data.content;

        blogModal.classList.add('active');
        blogModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    const closeBlogModal = () => {
        blogModal.classList.remove('active');
        blogModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    };

    readBlogButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.currentTarget.closest('.blog-card');
            const blogId = card.getAttribute('data-id');
            openBlogModal(blogId);
        });
    });

    blogModalClose.addEventListener('click', closeBlogModal);
    blogModal.addEventListener('click', (e) => {
        if (e.target === blogModal) closeBlogModal();
    });

    // ----------------------------------------------------------------------
    // 13. Testimonials Carousel Slider
    // ----------------------------------------------------------------------
    const track = document.getElementById('carousel-track');
    const slides = Array.from(track.children);
    const nextButton = document.getElementById('carousel-next');
    const prevButton = document.getElementById('carousel-prev');
    const dotsContainer = document.getElementById('carousel-dots');
    const dots = Array.from(dotsContainer.children);
    
    let currentSlideIndex = 0;
    let slideTimer;

    const moveSlide = (index) => {
        track.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach(d => d.classList.remove('active'));
        dots[index].classList.add('active');
        currentSlideIndex = index;
    };

    const nextSlide = () => {
        const nextIndex = (currentSlideIndex + 1) % slides.length;
        moveSlide(nextIndex);
    };

    const prevSlide = () => {
        const prevIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
        moveSlide(prevIndex);
    };

    const startAutoplay = () => {
        slideTimer = setInterval(nextSlide, 6000);
    };

    const stopAutoplay = () => {
        clearInterval(slideTimer);
    };

    nextButton.addEventListener('click', () => {
        stopAutoplay();
        nextSlide();
        startAutoplay();
    });

    prevButton.addEventListener('click', () => {
        stopAutoplay();
        prevSlide();
        startAutoplay();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopAutoplay();
            moveSlide(index);
            startAutoplay();
        });
    });

    const carouselContainer = document.querySelector('.carousel-container');
    carouselContainer.addEventListener('mouseenter', stopAutoplay);
    carouselContainer.addEventListener('mouseleave', startAutoplay);

    startAutoplay();

    // ----------------------------------------------------------------------
    // 14. Video Presentation Trigger
    // ----------------------------------------------------------------------
    const playTrigger = document.getElementById('play-video-trigger');
    const videoPlaceholder = document.getElementById('video-placeholder');
    const videoElement = document.getElementById('intro-mock-video');

    playTrigger.addEventListener('click', () => {
        videoPlaceholder.style.opacity = '0';
        setTimeout(() => {
            videoPlaceholder.style.display = 'none';
            videoElement.classList.add('active-video');
            alert("This simulates playing Siddhi's 1:30 minute background presentation video. In production, this embeds the actual student presentation MP4.");
        }, 300);
    });

    // ----------------------------------------------------------------------
    // 15. Form Validation & Toast Message
    // ----------------------------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const messageInput = document.getElementById('form-message');
    const toast = document.getElementById('toast-notification');

    const showToast = (message) => {
        document.getElementById('toast-message').textContent = message;
        toast.classList.add('active');
        setTimeout(() => {
            toast.classList.remove('active');
        }, 4000);
    };

    const validateInput = (input, group) => {
        if (!input.checkValidity()) {
            group.classList.add('invalid');
            return false;
        } else {
            group.classList.remove('invalid');
            return true;
        }
    };

    nameInput.addEventListener('input', () => validateInput(nameInput, nameInput.closest('.form-group')));
    emailInput.addEventListener('input', () => validateInput(emailInput, emailInput.closest('.form-group')));
    messageInput.addEventListener('input', () => validateInput(messageInput, messageInput.closest('.form-group')));

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const isNameValid = validateInput(nameInput, nameInput.closest('.form-group'));
        const isEmailValid = validateInput(emailInput, emailInput.closest('.form-group'));
        const isMsgValid = validateInput(messageInput, messageInput.closest('.form-group'));

        if (isNameValid && isEmailValid && isMsgValid) {
            showToast("Success! Message sent to Siddhi's mailbox.");
            contactForm.reset();
            document.querySelectorAll('.form-group').forEach(group => {
                group.classList.remove('invalid');
            });
        } else {
            showToast("Please check fields highlighted in red.");
        }
    });

    // ----------------------------------------------------------------------
    // 16. Resume Print / Download Action
    // ----------------------------------------------------------------------
    const downloadResumeBtn = document.getElementById('cta-download-resume');

    downloadResumeBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        const confirmPrint = confirm("Would you like to print or save Siddhi's portfolio as a PDF?");
        if (confirmPrint) {
            window.print();
        } else {
            const resumeContent = `SIDDHI JADHAV - PORTFOLIO RESUME
=====================================
IT Student | Shopify Developer | Data Analytics Enthusiast
Thane, Maharashtra, India
Email: sidjadhav132005@gmail.com
LinkedIn: linkedin.com/in/siddhi-jadhav-a1252827a/
GitHub: github.com/SiddhiJadhav13

SUMMARY
-------
Third-year BE student in Information Technology at A. P. Shah Institute of Technology with a Diploma in Information Technology. Experienced in Shopify theme setups, Liquid adjustments, and CRM process coordination.

INTERNSHIPS & WORK EXPERIENCE
-----------------------------
1. Shopify Developer Intern | Meta 3 Infotech (2025)
   Supported Shopify layout customisations, storefront settings schemas, liquid integrations, and mobile adjustments.
2. CRM Intern | Prosys Micron Softech Pvt. Ltd. (2024)
   Worked on customer relationship management systems and business communication pipelines.

EDUCATION
---------
- Bachelor of Engineering (BE) in Information Technology
  A. P. Shah Institute of Technology
  Current Overall CGPA: 9.11 / 10
- Diploma in Information Technology
  Strong foundation in programming, databases, and application logic.

TECHNICAL SKILLS
----------------
- Front-End: HTML, CSS, JavaScript, React
- Platforms: Shopify Development & Liquid Configurations, CRM Workflows
- Languages & Data: Python, MySQL, MongoDB, Data Analytics Tools
- Operations: Git & GitHub, Business Communication

FEATURED PROJECTS
-----------------
1. Hire Ready: A responsive student academic results lookup portal deployed on Vercel.
2. Shankar Clothes: End-to-end Shopify store customisation for a retail apparel experience.
3. Pahadan Beauty: Premium beauty products e-commerce storefront configured on Shopify.

CERTIFICATIONS
--------------
- Deloitte Technology Job Simulation Certification (2024)
- Web Full Stack Development Certificate (2024)
- Java Full Stack Development Certificate (2023)
- IBM Analyzing Data with Python - Cognitive Class DA0101EN (2023)
`;
            const blob = new Blob([resumeContent], { type: 'text/plain' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'Siddhi_Jadhav_Resume.txt';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            showToast("Text resume file downloaded successfully!");
        }
    });
});
