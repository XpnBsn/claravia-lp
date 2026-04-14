/* ============================================================
   CLARA VIA — Landing Page JavaScript
   Scroll reveal, FAQ accordion, form handling, counter animation
   ============================================================ */

(function () {
    'use strict';

    // ======================== DOM READY ========================
    document.addEventListener('DOMContentLoaded', init);

    function init() {
        initScrollReveal();
        initHeader();
        initMobileMenu();
        initFAQ();
        initForm();
        initSmoothScroll();
        initCounters();
        initPersonaButtons();
    }


    // ======================== SCROLL REVEAL ========================
    function initScrollReveal() {
        const reveals = document.querySelectorAll('.reveal');

        if (!reveals.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry, index) => {
                    if (entry.isIntersecting) {
                        // Stagger children reveals
                        const delay = entry.target.dataset.delay || 0;
                        setTimeout(() => {
                            entry.target.classList.add('revealed');
                        }, delay);
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -60px 0px'
            }
        );

        // Add stagger delays to grid children
        document.querySelectorAll('.pain-grid, .benefits-grid, .personas-grid, .steps').forEach(grid => {
            const children = grid.querySelectorAll('.reveal');
            children.forEach((child, i) => {
                child.dataset.delay = i * 100;
            });
        });

        reveals.forEach(el => observer.observe(el));
    }


    // ======================== HEADER SCROLL EFFECT ========================
    function initHeader() {
        const header = document.getElementById('header');
        if (!header) return;

        let lastScroll = 0;
        let ticking = false;

        function updateHeader() {
            const scrollY = window.scrollY;

            if (scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }

            lastScroll = scrollY;
            ticking = false;
        }

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(updateHeader);
                ticking = true;
            }
        }, { passive: true });

        // Initial check
        updateHeader();
    }


    // ======================== MOBILE MENU ========================
    function initMobileMenu() {
        const toggle = document.getElementById('menuToggle');
        const menu = document.getElementById('mobileMenu');

        if (!toggle || !menu) return;

        function openMenu() {
            toggle.classList.add('active');
            toggle.setAttribute('aria-expanded', 'true');
            menu.classList.add('active');
            menu.setAttribute('aria-hidden', 'false');
            document.body.classList.add('menu-open');
        }

        function closeMenu() {
            toggle.classList.remove('active');
            toggle.setAttribute('aria-expanded', 'false');
            menu.classList.remove('active');
            menu.setAttribute('aria-hidden', 'true');
            document.body.classList.remove('menu-open');
        }

        toggle.addEventListener('click', () => {
            const isOpen = menu.classList.contains('active');
            isOpen ? closeMenu() : openMenu();
        });

        // Close on link click
        menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        // Close on escape
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && menu.classList.contains('active')) {
                closeMenu();
            }
        });
    }


    // ======================== FAQ ACCORDION ========================
    function initFAQ() {
        const items = document.querySelectorAll('.faq-item');

        items.forEach(item => {
            const question = item.querySelector('.faq-item__question');
            const answer = item.querySelector('.faq-item__answer');

            if (!question || !answer) return;

            question.addEventListener('click', () => {
                const isOpen = item.classList.contains('active');

                // Close all others
                items.forEach(other => {
                    if (other !== item && other.classList.contains('active')) {
                        other.classList.remove('active');
                        const otherAnswer = other.querySelector('.faq-item__answer');
                        const otherQuestion = other.querySelector('.faq-item__question');
                        if (otherAnswer) otherAnswer.style.maxHeight = '0';
                        if (otherQuestion) otherQuestion.setAttribute('aria-expanded', 'false');
                    }
                });

                // Toggle current
                if (isOpen) {
                    item.classList.remove('active');
                    answer.style.maxHeight = '0';
                    question.setAttribute('aria-expanded', 'false');
                } else {
                    item.classList.add('active');
                    answer.style.maxHeight = answer.scrollHeight + 'px';
                    question.setAttribute('aria-expanded', 'true');
                }
            });
        });
    }


    // ======================== SMOOTH SCROLL ========================
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#') return;

                const target = document.querySelector(targetId);
                if (!target) return;

                e.preventDefault();

                const headerHeight = document.getElementById('header')?.offsetHeight || 80;
                const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            });
        });
    }


    // ======================== ANIMATED COUNTERS ========================
    function initCounters() {
        const counters = document.querySelectorAll('.stat__number');

        if (!counters.length) return;

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateCounter(entry.target);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.5 }
        );

        counters.forEach(counter => observer.observe(counter));
    }

    function animateCounter(element) {
        const target = parseInt(element.dataset.target, 10);
        const format = element.dataset.format;
        const duration = 2000;
        const startTime = performance.now();

        function easeOutExpo(t) {
            return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
        }

        function formatNumber(num) {
            if (format === 'compact') {
                if (num >= 1000000) {
                    return (num / 1000000).toFixed(1).replace('.0', '') + 'M';
                }
                if (num >= 1000) {
                    return (num / 1000).toFixed(0) + 'K';
                }
                return num.toString();
            }
            return num.toLocaleString('pt-BR');
        }

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easedProgress = easeOutExpo(progress);
            const currentValue = Math.floor(easedProgress * target);

            element.textContent = formatNumber(currentValue);

            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                element.textContent = formatNumber(target);
            }
        }

        requestAnimationFrame(update);
    }


    // ======================== FORM HANDLING ========================
    function initForm() {
        const form = document.getElementById('waitlistForm');
        if (!form) return;

        form.addEventListener('submit', handleSubmit);

        // Real-time validation clearing
        form.querySelectorAll('.cta-form__input').forEach(input => {
            input.addEventListener('input', () => {
                input.classList.remove('error');
                const errorEl = document.getElementById('error-' + input.name);
                if (errorEl) errorEl.textContent = '';
            });
        });

        // Phone mask
        const phoneInput = document.getElementById('form-whatsapp');
        if (phoneInput) {
            phoneInput.addEventListener('input', (e) => {
                let value = e.target.value.replace(/\D/g, '');
                if (value.length > 11) value = value.slice(0, 11);

                if (value.length > 6) {
                    value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
                } else if (value.length > 2) {
                    value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
                } else if (value.length > 0) {
                    value = `(${value}`;
                }

                e.target.value = value;
            });
        }
    }

    function handleSubmit(e) {
        e.preventDefault();

        const form = e.target;
        const submitBtn = form.querySelector('#form-submit');

        // Validate
        const errors = validateForm(form);
        if (Object.keys(errors).length > 0) {
            showErrors(errors);
            return;
        }

        // Show loading
        submitBtn.classList.add('btn--loading');
        submitBtn.disabled = true;

        // Collect data
        const formData = {
            nome: form.nome.value.trim(),
            email: form.email.value.trim(),
            whatsapp: form.whatsapp.value.trim(),
            tipo: form.tipo.value,
            interesse: form.interesse.value.trim(),
            timestamp: new Date().toISOString()
        };

        // Store in localStorage (placeholder for API)
        saveLeadLocally(formData);

        // Simulate API call
        setTimeout(() => {
            submitBtn.classList.remove('btn--loading');

            // Hide form, show success
            form.style.display = 'none';
            const success = document.getElementById('formSuccess');
            if (success) {
                success.style.display = 'block';
            }

            // Log for debugging
            console.log('📋 Lead capturado:', formData);
            console.log('💾 Total leads salvos:', getLeadsFromStorage().length);
        }, 1500);
    }

    function validateForm(form) {
        const errors = {};

        // Nome
        if (!form.nome.value.trim()) {
            errors.nome = 'Por favor, informe seu nome.';
        } else if (form.nome.value.trim().length < 3) {
            errors.nome = 'Nome precisa ter pelo menos 3 caracteres.';
        }

        // Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!form.email.value.trim()) {
            errors.email = 'Por favor, informe seu e-mail.';
        } else if (!emailRegex.test(form.email.value.trim())) {
            errors.email = 'Por favor, informe um e-mail válido.';
        }

        // WhatsApp
        const phoneClean = form.whatsapp.value.replace(/\D/g, '');
        if (!phoneClean) {
            errors.whatsapp = 'Por favor, informe seu WhatsApp.';
        } else if (phoneClean.length < 10) {
            errors.whatsapp = 'Número de WhatsApp inválido.';
        }

        // Tipo
        if (!form.tipo.value) {
            errors.tipo = 'Por favor, selecione uma opção.';
        }

        // LGPD
        if (!form.lgpd.checked) {
            errors.lgpd = 'É necessário concordar com a Política de Privacidade.';
        }

        return errors;
    }

    function showErrors(errors) {
        Object.entries(errors).forEach(([field, message]) => {
            const errorEl = document.getElementById('error-' + field);
            const inputEl = document.querySelector(`[name="${field}"]`);

            if (errorEl) errorEl.textContent = message;
            if (inputEl && inputEl.classList) inputEl.classList.add('error');
        });

        // Scroll to first error
        const firstErrorField = Object.keys(errors)[0];
        const firstInput = document.querySelector(`[name="${firstErrorField}"]`);
        if (firstInput) {
            firstInput.focus();
            firstInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }

    function saveLeadLocally(data) {
        try {
            const leads = getLeadsFromStorage();
            leads.push(data);
            localStorage.setItem('claravia_leads', JSON.stringify(leads));
        } catch (e) {
            console.warn('Não foi possível salvar localmente:', e);
        }
    }

    function getLeadsFromStorage() {
        try {
            return JSON.parse(localStorage.getItem('claravia_leads') || '[]');
        } catch (e) {
            return [];
        }
    }


    // ======================== PERSONA BUTTONS ========================
    function initPersonaButtons() {
        document.querySelectorAll('[data-tipo]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const tipo = e.currentTarget.dataset.tipo;
                const tipoSelect = document.getElementById('form-tipo');

                if (tipoSelect) {
                    // Map persona to select value
                    const valueMap = {
                        'paciente': 'paciente',
                        'medico': 'medico',
                        'fornecedor': 'fornecedor'
                    };

                    tipoSelect.value = valueMap[tipo] || '';
                }
            });
        });
    }

})();
