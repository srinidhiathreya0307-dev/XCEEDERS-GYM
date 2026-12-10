/**
 * Xceeders Pavan Gym — Interactive Scripts
 */
(() => {
  'use strict';

  const WHATSAPP_NUMBER = '918105274546';

  /* ------------------------------------------------------------------------
     Header scroll state & active section link
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('.nav-desktop .nav-link'));
  const observedSections = navLinks
    .map((link) => {
      const id = link.getAttribute('href')?.slice(1);
      return id ? document.getElementById(id) : null;
    })
    .filter(Boolean);

  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 24);
  }

  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  if ('IntersectionObserver' in window && observedSections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    observedSections.forEach((section) => sectionObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileLinks = Array.from(document.querySelectorAll('.mobile-nav a'));

  function setMobileMenu(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileNav.hidden = !open;
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMobileMenu(!isExpanded);
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    window.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileNav.hidden) {
        setMobileMenu(false);
        menuToggle.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 860 && !mobileNav.hidden) {
        setMobileMenu(false);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Gallery Filtering & Lightbox Modal
     ------------------------------------------------------------------------ */
  const galleryGrid = document.getElementById('gallery-grid');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));

  const lightbox = document.getElementById('lightbox');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');

  let activeIndex = 0;
  let lastTrigger = null;

  function getVisibleGalleryItems() {
    return galleryItems.filter((item) => !item.hidden);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter || 'all';

      filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));

      if (galleryGrid) {
        galleryGrid.classList.toggle('is-filtered', filter !== 'all');
      }

      galleryItems.forEach((item) => {
        const matches = filter === 'all' || item.dataset.category === filter;
        item.hidden = !matches;
      });
    });
  });

  function renderLightboxItem(index) {
    const visible = getVisibleGalleryItems();
    if (!visible.length || !lightboxImg || !lightboxCaption) return;

    activeIndex = (index + visible.length) % visible.length;
    const item = visible[activeIndex];
    const thumb = item.querySelector('img');

    lightboxImg.src = item.dataset.src || thumb?.src || '';
    lightboxImg.alt = thumb?.alt || item.dataset.caption || 'Xceeders Pavan Gym photograph';
    lightboxCaption.textContent = item.dataset.caption || '';
  }

  function openLightbox(triggerItem) {
    if (!lightbox) return;
    const visible = getVisibleGalleryItems();
    const index = visible.indexOf(triggerItem);
    if (index === -1) return;

    lastTrigger = triggerItem;
    renderLightboxItem(index);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose?.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = '';
    if (lightboxImg) lightboxImg.src = '';
    lastTrigger?.focus();
  }

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => openLightbox(item));
  });

  lightboxClose?.addEventListener('click', closeLightbox);
  lightboxBackdrop?.addEventListener('click', closeLightbox);
  lightboxPrev?.addEventListener('click', () => renderLightboxItem(activeIndex - 1));
  lightboxNext?.addEventListener('click', () => renderLightboxItem(activeIndex + 1));

  window.addEventListener('keydown', (event) => {
    if (!lightbox || lightbox.hidden) return;

    if (event.key === 'Escape') {
      closeLightbox();
    } else if (event.key === 'ArrowLeft') {
      renderLightboxItem(activeIndex - 1);
    } else if (event.key === 'ArrowRight') {
      renderLightboxItem(activeIndex + 1);
    }
  });

  /* ------------------------------------------------------------------------
     WhatsApp Membership Enquiry Form
     ------------------------------------------------------------------------ */
  const enquiryForm = document.getElementById('whatsapp-enquiry-form');
  const formFeedback = document.getElementById('form-feedback');

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const nameInput = document.getElementById('enquiry-name');
      const goalSelect = document.getElementById('enquiry-goal');
      const slotSelect = document.getElementById('enquiry-slot');
      const noteInput = document.getElementById('enquiry-note');

      const name = nameInput?.value.trim() || '';
      const goal = goalSelect?.value || 'Strength & Muscle Building';
      const slot = slotSelect?.value || 'Flexible';
      const note = noteInput?.value.trim() || '';

      if (!name) {
        if (formFeedback) {
          formFeedback.textContent = 'Enter your name before opening WhatsApp';
          formFeedback.className = 'form-feedback is-error';
        }
        nameInput?.focus();
        return;
      }

      const lines = [
        'Hello Xceeders Pavan Gym,',
        `My name is ${name}.`,
        `I am interested in joining for: ${goal}.`,
        `Preferred workout slot: ${slot}.`,
      ];

      if (note) {
        lines.push(`Additional note: ${note}`);
      }

      const message = encodeURIComponent(lines.join('\n'));
      const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;

      const opened = window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

      if (formFeedback) {
        formFeedback.className = 'form-feedback is-success';
        formFeedback.textContent = '';

        if (opened) {
          formFeedback.textContent = 'Opening WhatsApp with your enquiry details';
        } else {
          formFeedback.append('Ready to send — ');
          const link = document.createElement('a');
          link.href = whatsappUrl;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.style.textDecoration = 'underline';
          link.textContent = 'tap here to open WhatsApp';
          formFeedback.append(link);
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     Copy Phone Number
     ------------------------------------------------------------------------ */
  const copyPhoneBtn = document.getElementById('copy-phone-btn');

  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', async () => {
      const phone = copyPhoneBtn.dataset.phone || '+91 81052 74546';
      try {
        await navigator.clipboard.writeText(phone);
        copyPhoneBtn.textContent = 'Copied';
      } catch {
        const temp = document.createElement('textarea');
        temp.value = phone;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
        copyPhoneBtn.textContent = 'Copied';
      }

      window.setTimeout(() => {
        copyPhoneBtn.textContent = 'Copy';
      }, 1800);
    });
  }

  /* ------------------------------------------------------------------------
     Footer Current Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
