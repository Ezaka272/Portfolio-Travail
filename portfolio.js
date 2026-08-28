 (function() {
      'use strict';

      // ---- Mobile menu ----
      var menuBtn = document.getElementById('menuBtn');
      var closeMenuBtn = document.getElementById('closeMenuBtn');
      var mobileMenu = document.getElementById('mobileMenu');
      var mobileLinks = document.querySelectorAll('.mobile-link, .mobile-cta');

      menuBtn.addEventListener('click', function() {
        mobileMenu.classList.add('open');
        document.body.style.overflow = 'hidden';
      });

      function closeMobileMenu() {
        mobileMenu.classList.remove('open');
        document.body.style.overflow = '';
      }

      closeMenuBtn.addEventListener('click', closeMobileMenu);
      for (var i = 0; i < mobileLinks.length; i++) {
        mobileLinks[i].addEventListener('click', closeMobileMenu);
      }

      // ---- Navbar scroll ----
      var navbar = document.getElementById('navbar');

      window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
          navbar.classList.add('scrolled');
        } else {
          navbar.classList.remove('scrolled');
        }
      });

      // ---- Active nav link on scroll ----
      var sections = document.querySelectorAll('section[id]');
      var navLinks = document.querySelectorAll('.nav-link');

      window.addEventListener('scroll', function() {
        var scrollPos = window.scrollY + 150;
        var current = '';

        for (var i = 0; i < sections.length; i++) {
          if (scrollPos >= sections[i].offsetTop) {
            current = sections[i].getAttribute('id');
          }
        }

        for (var j = 0; j < navLinks.length; j++) {
          navLinks[j].classList.remove('active');
          if (navLinks[j].getAttribute('href') === '#' + current) {
            navLinks[j].classList.add('active');
          }
        }
      });

      // ---- Scroll reveal (IntersectionObserver) ----
      var revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

      if ('IntersectionObserver' in window) {
        var revealObserver = new IntersectionObserver(function(entries) {
          entries.forEach(function(entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
            }
          });
        }, {
          threshold: 0.1,
          rootMargin: '0px 0px -50px 0px'
        });

        for (var k = 0; k < revealElements.length; k++) {
          revealObserver.observe(revealElements[k]);
        }
      } else {
        // Fallback: show everything
        for (var l = 0; l < revealElements.length; l++) {
          revealElements[l].classList.add('visible');
        }
      }

      // ---- Skill bars animation ----
      var skillFills = document.querySelectorAll('.skill-bar-fill');

      if ('IntersectionObserver' in window) {
        var skillObserver = new IntersectionObserver(function(entries) {
          entries.forEach(function(entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('active');
            }
          });
        }, { threshold: 0.5 });

        for (var m = 0; m < skillFills.length; m++) {
          skillObserver.observe(skillFills[m]);
        }
      } else {
        for (var n = 0; n < skillFills.length; n++) {
          skillFills[n].classList.add('active');
        }
      }

      // ---- Project filter ----
      var filterBtns = document.querySelectorAll('.filter-btn');
      var projectCards = document.querySelectorAll('.project-card');

      for (var o = 0; o < filterBtns.length; o++) {
        filterBtns[o].addEventListener('click', function() {
          var btn = this;
          var filter = btn.getAttribute('data-filter');

          // Update active button
          for (var p = 0; p < filterBtns.length; p++) {
            filterBtns[p].classList.remove('active');
          }
          btn.classList.add('active');

          // Filter cards
          for (var q = 0; q < projectCards.length; q++) {
            var card = projectCards[q];
            var category = card.getAttribute('data-category');

            if (filter === 'all' || category === filter) {
              card.style.display = '';
              card.style.opacity = '0';
              card.style.transform = 'translateY(20px)';
              // Trigger reflow for animation
              void card.offsetWidth;
              card.style.transition = 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)';
              card.style.opacity = '1';
              card.style.transform = 'translateY(0)';
            } else {
              card.style.opacity = '0';
              card.style.transform = 'translateY(20px) scale(0.95)';
              (function(c) {
                setTimeout(function() {
                  c.style.display = 'none';
                }, 400);
              })(card);
            }
          }
        });
      }

      // ---- Toast notification ----
      function showToast(message) {
        var container = document.getElementById('toastContainer');
        var toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg><span>' + message + '</span>';
        container.appendChild(toast);

        setTimeout(function() {
          toast.classList.add('toast-exit');
          setTimeout(function() {
            if (toast.parentNode) toast.parentNode.removeChild(toast);
          }, 300);
        }, 4000);
      }

      // ---- Contact form ----
      var contactForm = document.getElementById('contactForm');
      var submitBtn = document.getElementById('submitBtn');

      contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        var originalHTML = submitBtn.innerHTML;
        submitBtn.innerHTML = '<div class="spinner"></div> Envoi en cours...';
        submitBtn.disabled = true;

        setTimeout(function() {
          submitBtn.innerHTML = originalHTML;
          submitBtn.disabled = false;
          contactForm.reset();
          showToast('Message envoyé avec succès ! Je vous répondrai rapidement.');
        }, 2000);
      });

    })();