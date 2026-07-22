/* ============================================================
   Business Due Diligence — Static Site JS
   Navbar, mobile menu, FAQ accordion, scroll reveal,
   scroll-to-top, and contact form handling.
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {
  // Render Lucide icons
  if (window.lucide) window.lucide.createIcons();

  /* ---------- Navbar scroll state ---------- */
  var navbar = document.querySelector('.navbar');
  if (navbar && !navbar.classList.contains('solid')) {
    var onScroll = function () {
      if (window.scrollY > 40) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
  }

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var mobileMenu = document.querySelector('.mobile-menu');
  if (toggle && mobileMenu) {
    toggle.addEventListener('click', function () {
      mobileMenu.classList.toggle('open');
    });
    mobileMenu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { mobileMenu.classList.remove('open'); });
    });
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var faq = btn.closest('.faq');
      var answer = faq.querySelector('.faq-a');
      var isOpen = faq.classList.contains('open');
      // close all
      document.querySelectorAll('.faq').forEach(function (f) {
        f.classList.remove('open');
        var a = f.querySelector('.faq-a');
        if (a) a.style.maxHeight = null;
      });
      if (!isOpen) {
        faq.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ---------- Scroll reveal ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          var delay = e.target.getAttribute('data-delay') || 0;
          setTimeout(function () { e.target.classList.add('visible'); }, delay);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '-60px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ---------- Scroll to top ---------- */
  var toTop = document.querySelector('.to-top');
  if (toTop) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 600) toTop.classList.add('show');
      else toTop.classList.remove('show');
    });
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- Toast helper ---------- */
  function showToast(message, type) {
    var toast = document.createElement('div');
    toast.className = 'toast ' + (type || 'success');
    toast.textContent = message;
    document.body.appendChild(toast);
    requestAnimationFrame(function () { toast.classList.add('show'); });
    setTimeout(function () {
      toast.classList.remove('show');
      setTimeout(function () { toast.remove(); }, 500);
    }, 4000);
  }

  /* ---------- Contact form ---------- */
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = {
        full_name: form.full_name.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        company: form.company.value.trim(),
        service: form.service.value.trim(),
        message: form.message.value.trim(),
      };

      // Validation
      if (Object.keys(data).some(function (k) { return !data[k]; })) {
        showToast('Please complete all fields.', 'error');
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        showToast('Please enter a valid email address.', 'error');
        return;
      }

      /* ------------------------------------------------------------------
         HOW SUBMISSIONS ARE SENT
         ------------------------------------------------------------------
         By default this opens the visitor's email app pre-filled to
         info@businessduediligence.com.au (works with zero setup on GoDaddy).

         RECOMMENDED UPGRADE — send inquiries automatically without opening
         an email app: create a free form endpoint at https://formspree.io
         (or similar), then set FORMSPREE_ENDPOINT below to your endpoint URL.
         Example: var FORMSPREE_ENDPOINT = 'https://formspree.io/f/abcdwxyz';
      ------------------------------------------------------------------ */
      var FORMSPREE_ENDPOINT = ''; // <-- paste your Formspree endpoint here

      var submitBtn = form.querySelector('button[type="submit"]');
      var successEl = document.querySelector('.form-success');

      function onSuccess() {
        form.reset();
        if (successEl) { form.style.display = 'none'; successEl.classList.add('show'); }
        showToast("Inquiry sent. We'll be in touch shortly.", 'success');
      }

      if (FORMSPREE_ENDPOINT) {
        submitBtn.disabled = true;
        fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        }).then(function (res) {
          if (res.ok) onSuccess();
          else showToast('Something went wrong. Please email us directly.', 'error');
        }).catch(function () {
          showToast('Something went wrong. Please email us directly.', 'error');
        }).finally(function () { submitBtn.disabled = false; });
      } else {
        // mailto fallback
        var subject = encodeURIComponent('New Inquiry: ' + data.service + ' — ' + data.full_name);
        var body = encodeURIComponent(
          'Full Name: ' + data.full_name + '\n' +
          'Email: ' + data.email + '\n' +
          'Phone: ' + data.phone + '\n' +
          'Company: ' + data.company + '\n' +
          'Service: ' + data.service + '\n\n' +
          'Message:\n' + data.message
        );
        window.location.href = 'mailto:info@businessduediligence.com.au?subject=' + subject + '&body=' + body;
        onSuccess();
      }
    });

    var resetBtn = document.querySelector('.form-success button');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        var successEl = document.querySelector('.form-success');
        if (successEl) successEl.classList.remove('show');
        form.style.display = 'flex';
      });
    }
  }
});
