/* ============================================
   CSS Styling Demonstration - script.js
   Simple interactions & theme switching
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Navbar Scroll Effect ---------- */
  var navbar = document.getElementById('navbar');
  var backToTop = document.getElementById('backToTop');

  function handleScroll() {
    var scrollY = window.scrollY;

    if (scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (scrollY > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', handleScroll);
  handleScroll();

  /* ---------- Back to Top ---------- */
  backToTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Mobile Menu Toggle ---------- */
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('navLinks');

  hamburger.addEventListener('click', function () {
    navLinks.classList.toggle('open');
  });

  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      navLinks.classList.remove('open');
    });
  });

  /* ---------- Scroll Reveal ---------- */
  function revealOnScroll() {
    var reveals = document.querySelectorAll('.reveal');
    for (var i = 0; i < reveals.length; i++) {
      var windowHeight = window.innerHeight;
      var elementTop = reveals[i].getBoundingClientRect().top;
      var revealPoint = 120;

      if (elementTop < windowHeight - revealPoint) {
        reveals[i].classList.add('visible');
      }
    }
  }

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll();

  /* ---------- Active Nav Link ---------- */
  var sections = document.querySelectorAll('section[id]');

  function highlightNav() {
    var scrollPos = window.scrollY + 120;

    sections.forEach(function (section) {
      var top = section.offsetTop;
      var height = section.offsetHeight;
      var id = section.getAttribute('id');

      var link = navLinks.querySelector('a[href="#' + id + '"]');
      if (link) {
        if (scrollPos >= top && scrollPos < top + height) {
          navLinks.querySelectorAll('a').forEach(function (a) {
            a.classList.remove('active');
          });
          link.classList.add('active');
        }
      }
    });
  }

  window.addEventListener('scroll', highlightNav);

  /* ---------- Button Ripple Effect ---------- */
  var buttons = document.querySelectorAll('.btn');
  buttons.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var ripple = document.createElement('span');
      ripple.classList.add('ripple');
      var rect = btn.getBoundingClientRect();
      var size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
      btn.appendChild(ripple);
      setTimeout(function () {
        ripple.remove();
      }, 600);
    });
  });

  /* ---------- Hero Typing Animation ---------- */
  var phrases = [
    'CSS Styling Demonstration',
    'Inline CSS',
    'Internal CSS',
    'External CSS',
    'Web Technology Lab'
  ];
  var phraseIndex = 0;
  var charIndex = 0;
  var isDeleting = false;
  var typeSpeed = 80;
  var deleteSpeed = 50;
  var pauseEnd = 2000;
  var pauseStart = 500;

  var heroH1 = document.querySelector('.hero h1');
  if (heroH1) {
    var typingSpan = document.createElement('span');
    typingSpan.className = 'typing-text';
    heroH1.innerHTML = '';
    heroH1.appendChild(typingSpan);

    function typeEffect() {
      var currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        typingSpan.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
      } else {
        typingSpan.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
      }

      var speed = isDeleting ? deleteSpeed : typeSpeed;

      if (!isDeleting && charIndex === currentPhrase.length) {
        speed = pauseEnd;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        speed = pauseStart;
      }

      setTimeout(typeEffect, speed);
    }

    setTimeout(typeEffect, 800);
  }

  /* ---------- Theme Switcher ---------- */
  window.setTheme = function (theme) {
    var root = document.documentElement;
    var preview = document.getElementById('themePreview');
    var title = document.getElementById('themeTitle');
    var text = document.getElementById('themeText');

    var themes = {
      purple: {
        primary: '#6C63FF',
        secondary: '#7C3AED',
        accent: '#14B8A6',
        bg: '#F8FAFC',
        bgEnd: '#EDE9FE',
        text: '#1F2937',
        previewBg: 'linear-gradient(135deg, #EDE9FE, #F8FAFC)',
        previewBorder: '#6C63FF',
        titleColor: '#6C63FF'
      },
      green: {
        primary: '#059669',
        secondary: '#10B981',
        accent: '#14B8A6',
        bg: '#F0FDF4',
        bgEnd: '#D1FAE5',
        text: '#1F2937',
        previewBg: 'linear-gradient(135deg, #D1FAE5, #F0FDF4)',
        previewBorder: '#059669',
        titleColor: '#059669'
      },
      orange: {
        primary: '#EA580C',
        secondary: '#F97316',
        accent: '#F59E0B',
        bg: '#FFFBEB',
        bgEnd: '#FEF3C7',
        text: '#1F2937',
        previewBg: 'linear-gradient(135deg, #FEF3C7, #FFFBEB)',
        previewBorder: '#EA580C',
        titleColor: '#EA580C'
      },
      dark: {
        primary: '#6366F1',
        secondary: '#818CF8',
        accent: '#34D399',
        bg: '#0F172A',
        bgEnd: '#1E293B',
        text: '#F1F5F9',
        previewBg: 'linear-gradient(135deg, #1E293B, #0F172A)',
        previewBorder: '#6366F1',
        titleColor: '#818CF8'
      }
    };

    var t = themes[theme];
    if (!t) return;

    root.style.setProperty('--primary', t.primary);
    root.style.setProperty('--secondary', t.secondary);
    root.style.setProperty('--accent', t.accent);
    root.style.setProperty('--bg-start', t.bg);
    root.style.setProperty('--bg-end', t.bgEnd);
    root.style.setProperty('--text', t.text);

    preview.style.background = t.previewBg;
    preview.style.borderColor = t.previewBorder;
    title.style.color = t.titleColor;
  };

});
