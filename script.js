/**
 * ==============================================================================
 * DELHI PUBLIC SCHOOL, UKKUNAGARAM - OFFICIAL JAVASCRIPT
 * Developed for: InAmigos Foundation - Task 4: School Website Development
 * Features:
 *   1. Sticky Header & Active Nav Scroll Spy
 *   2. Mobile Hamburger Navigation Menu
 *   3. Hero Carousel / Image Slider (Auto-play, Controls & Indicators)
 *   4. Gallery Category Filtering & Lightbox Modal Preview
 *   5. Admission Enquiry Form Validation & Real-time Feedback
 *   6. Contact Us Form Validation & Real-time Feedback
 *   7. Floating Back-to-Top Button
 *   8. Automatic Image Fallback Handler & Year Updater
 * ==============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // ----------------------------------------------------------------------------
  // 1. DYNAMIC YEAR & DATE UPDATER
  // ----------------------------------------------------------------------------
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  const dateEl = document.getElementById('liveDate');
  if (dateEl) {
    const today = new Date();
    const options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
    dateEl.textContent = 'AP, India • ' + today.toLocaleDateString('en-IN', options);
  }

  // ----------------------------------------------------------------------------
  // 1b. PROSPECTUS DOWNLOAD SIMULATION
  // ----------------------------------------------------------------------------
  const prospectusBtn = document.getElementById('downloadProspectusBtn');
  if (prospectusBtn) {
    prospectusBtn.addEventListener('click', () => {
      const originalText = prospectusBtn.innerHTML;
      prospectusBtn.innerHTML = '<svg class="icon"><use href="#icon-check"></use></svg> Generating Prospectus Dossier...';
      prospectusBtn.style.backgroundColor = '#0c2340';
      prospectusBtn.style.color = '#ffffff';

      setTimeout(() => {
        alert("DPS Ukkunagaram Prospectus 2026-27:\\n\\nThank you for your interest! The comprehensive school information brochure, fee guidelines, and admission schedules have been prepared. Please visit or contact our administrative desk (+91 891 2510686) for official physical copies.");
        prospectusBtn.innerHTML = originalText;
        prospectusBtn.style.backgroundColor = '';
        prospectusBtn.style.color = '';
      }, 600);
    });
  }

  // ----------------------------------------------------------------------------
  // 2. STICKY HEADER & ACTIVE NAV SCROLL SPY
  // ----------------------------------------------------------------------------
  const header = document.getElementById('mainHeader');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const handleScroll = () => {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;

    // Sticky header shadow
    if (header) {
      if (scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // Scroll spy for active navigation item
    sections.forEach(section => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 140;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });

    // Back to top visibility
    const backToTopBtn = document.getElementById('backToTopBtn');
    if (backToTopBtn) {
      if (scrollY > 350) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });

  // ----------------------------------------------------------------------------
  // 3. MOBILE HAMBURGER MENU
  // ----------------------------------------------------------------------------
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const navMenu = document.getElementById('navMenu');

  if (hamburgerBtn && navMenu) {
    const toggleMenu = () => {
      const isActive = navMenu.classList.toggle('active');
      hamburgerBtn.classList.toggle('active');
      hamburgerBtn.setAttribute('aria-expanded', isActive ? 'true' : 'false');
      document.body.style.overflow = isActive ? 'hidden' : '';
    };

    hamburgerBtn.addEventListener('click', toggleMenu);

    // Close menu when a link is clicked
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
          toggleMenu();
        }
      });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('active') && 
          !navMenu.contains(e.target) && 
          !hamburgerBtn.contains(e.target)) {
        toggleMenu();
      }
    });
  }

  // ----------------------------------------------------------------------------
  // 4. HERO CAROUSEL / SLIDER
  // ----------------------------------------------------------------------------
  const slider = document.getElementById('heroSlider');
  if (slider) {
    const slides = slider.querySelectorAll('.slide');
    const prevBtn = document.getElementById('sliderPrev');
    const nextBtn = document.getElementById('sliderNext');
    const dotsContainer = document.getElementById('sliderDots');

    let currentSlide = 0;
    let autoSlideInterval = null;
    const SLIDE_DURATION = 6000; // 6 seconds

    // Build pagination dots
    if (dotsContainer && slides.length > 0) {
      dotsContainer.innerHTML = '';
      slides.forEach((_, index) => {
        const dot = document.createElement('button');
        dot.classList.add('dot');
        dot.setAttribute('role', 'tab');
        dot.setAttribute('aria-label', `Slide ${index + 1}`);
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => {
          goToSlide(index);
          resetAutoSlide();
        });
        dotsContainer.appendChild(dot);
      });
    }

    const updateDots = (index) => {
      if (!dotsContainer) return;
      const dots = dotsContainer.querySelectorAll('.dot');
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
      });
    };

    const goToSlide = (index) => {
      slides[currentSlide].classList.remove('active');
      currentSlide = (index + slides.length) % slides.length;
      slides[currentSlide].classList.add('active');
      updateDots(currentSlide);
    };

    const nextSlide = () => {
      goToSlide(currentSlide + 1);
    };

    const prevSlide = () => {
      goToSlide(currentSlide - 1);
    };

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoSlide();
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        prevSlide();
        resetAutoSlide();
      });
    }

    const startAutoSlide = () => {
      stopAutoSlide();
      autoSlideInterval = setInterval(nextSlide, SLIDE_DURATION);
    };

    const stopAutoSlide = () => {
      if (autoSlideInterval) {
        clearInterval(autoSlideInterval);
        autoSlideInterval = null;
      }
    };

    const resetAutoSlide = () => {
      stopAutoSlide();
      startAutoSlide();
    };

    // Pause slider on hover
    slider.addEventListener('mouseenter', stopAutoSlide);
    slider.addEventListener('mouseleave', startAutoSlide);

    // Initial trigger
    startAutoSlide();
  }

  // ----------------------------------------------------------------------------
  // 5. GALLERY CATEGORY FILTERING
  // ----------------------------------------------------------------------------
  const filterBtns = document.querySelectorAll('.gallery-filters .filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-grid .gallery-item');

  if (filterBtns.length > 0 && galleryItems.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        galleryItems.forEach(item => {
          const category = item.getAttribute('data-category');
          if (filterValue === 'all' || category === filterValue) {
            item.classList.remove('hidden');
          } else {
            item.classList.add('hidden');
          }
        });
      });
    });
  }

  // ----------------------------------------------------------------------------
  // 6. GALLERY LIGHTBOX MODAL
  // ----------------------------------------------------------------------------
  const galleryModal = document.getElementById('galleryModal');
  const modalClose = document.getElementById('modalClose');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const viewBtns = document.querySelectorAll('.view-btn');

  if (galleryModal && modalImg && modalTitle && modalDesc) {
    const openModal = (src, title, desc) => {
      modalImg.src = src;
      modalImg.alt = title;
      modalTitle.textContent = title;
      modalDesc.textContent = desc;
      galleryModal.classList.add('active');
      galleryModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
      galleryModal.classList.remove('active');
      galleryModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      modalImg.src = '';
    };

    viewBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const src = btn.getAttribute('data-src');
        const title = btn.getAttribute('data-title');
        const desc = btn.getAttribute('data-desc');
        openModal(src, title, desc);
      });
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

    // Escape key closes modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && galleryModal.classList.contains('active')) {
        closeModal();
      }
    });
  }

  // ----------------------------------------------------------------------------
  // 7. FORM VALIDATION HELPERS
  // ----------------------------------------------------------------------------
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email.trim());
  };

  const isValidIndianPhone = (phone) => {
    // 10 digits starting with 6, 7, 8, or 9
    const phoneRegex = /^[6-9]\d{9}$/;
    return phoneRegex.test(phone.trim().replace(/[-\s]/g, ''));
  };

  const setFieldError = (inputEl, errorId, hasError) => {
    const group = inputEl.closest('.form-group');
    const errorEl = document.getElementById(errorId);
    if (hasError) {
      if (group) group.classList.add('has-error');
      if (errorEl) errorEl.style.display = 'block';
    } else {
      if (group) group.classList.remove('has-error');
      if (errorEl) errorEl.style.display = 'none';
    }
  };

  // ----------------------------------------------------------------------------
  // 8. ADMISSION ENQUIRY FORM VALIDATION
  // ----------------------------------------------------------------------------
  const admissionForm = document.getElementById('admissionForm');
  const admissionAlert = document.getElementById('admissionAlert');

  if (admissionForm) {
    const studentName = document.getElementById('studentName');
    const parentName = document.getElementById('parentName');
    const admissionEmail = document.getElementById('admissionEmail');
    const admissionPhone = document.getElementById('admissionPhone');
    const gradeApplying = document.getElementById('gradeApplying');
    const studentDob = document.getElementById('studentDob');

    // Real-time blur validation
    if (studentName) {
      studentName.addEventListener('blur', () => {
        setFieldError(studentName, 'studentNameError', studentName.value.trim().length < 3);
      });
    }

    if (parentName) {
      parentName.addEventListener('blur', () => {
        setFieldError(parentName, 'parentNameError', parentName.value.trim().length < 3);
      });
    }

    if (admissionEmail) {
      admissionEmail.addEventListener('blur', () => {
        setFieldError(admissionEmail, 'admissionEmailError', !isValidEmail(admissionEmail.value));
      });
    }

    if (admissionPhone) {
      admissionPhone.addEventListener('blur', () => {
        setFieldError(admissionPhone, 'admissionPhoneError', !isValidIndianPhone(admissionPhone.value));
      });
    }

    if (gradeApplying) {
      gradeApplying.addEventListener('change', () => {
        setFieldError(gradeApplying, 'gradeApplyingError', gradeApplying.value === '');
      });
    }

    if (studentDob) {
      studentDob.addEventListener('change', () => {
        setFieldError(studentDob, 'studentDobError', studentDob.value === '');
      });
    }

    // Form submit validation
    admissionForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;

      // Validate Student Name
      if (!studentName || studentName.value.trim().length < 3) {
        setFieldError(studentName, 'studentNameError', true);
        isValid = false;
      } else {
        setFieldError(studentName, 'studentNameError', false);
      }

      // Validate Parent Name
      if (!parentName || parentName.value.trim().length < 3) {
        setFieldError(parentName, 'parentNameError', true);
        isValid = false;
      } else {
        setFieldError(parentName, 'parentNameError', false);
      }

      // Validate Email
      if (!admissionEmail || !isValidEmail(admissionEmail.value)) {
        setFieldError(admissionEmail, 'admissionEmailError', true);
        isValid = false;
      } else {
        setFieldError(admissionEmail, 'admissionEmailError', false);
      }

      // Validate Phone
      if (!admissionPhone || !isValidIndianPhone(admissionPhone.value)) {
        setFieldError(admissionPhone, 'admissionPhoneError', true);
        isValid = false;
      } else {
        setFieldError(admissionPhone, 'admissionPhoneError', false);
      }

      // Validate Grade
      if (!gradeApplying || gradeApplying.value === '') {
        setFieldError(gradeApplying, 'gradeApplyingError', true);
        isValid = false;
      } else {
        setFieldError(gradeApplying, 'gradeApplyingError', false);
      }

      // Validate DOB
      if (!studentDob || studentDob.value === '') {
        setFieldError(studentDob, 'studentDobError', true);
        isValid = false;
      } else {
        setFieldError(studentDob, 'studentDobError', false);
      }

      if (admissionAlert) {
        if (!isValid) {
          admissionAlert.className = 'form-alert error';
          admissionAlert.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> <strong>Validation Incomplete:</strong> Please correct the highlighted errors before submitting.';
          admissionAlert.style.display = 'flex';
          admissionAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          return;
        }

        // Form Success Simulation
        const submitBtn = admissionForm.querySelector('button[type="submit"]');
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing Enquiry...';
        }

        setTimeout(() => {
          admissionAlert.className = 'form-alert success';
          admissionAlert.innerHTML = `
            <i class="fa-solid fa-circle-check"></i>
            <div>
              <strong>Enquiry Registered Successfully!</strong><br>
              Thank you, <em>${parentName.value.trim()}</em>. An admission dossier has been generated for <em>${studentName.value.trim()}</em> (Class: ${gradeApplying.value}).
              Our Admissions Office will contact you at <strong>${admissionEmail.value.trim()}</strong> within 24-48 business hours.<br>
              <small><em>(Note: For live backend production, connect form action to Formspree, EmailJS, or an Express/Node.js API endpoint).</em></small>
            </div>
          `;
          admissionAlert.style.display = 'flex';
          admissionAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

          admissionForm.reset();
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<span>Submit Admission Enquiry</span> <i class="fa-solid fa-arrow-right"></i>';
          }
        }, 800);
      }
    });
  }

  // ----------------------------------------------------------------------------
  // 9. CONTACT US FORM VALIDATION
  // ----------------------------------------------------------------------------
  const contactForm = document.getElementById('contactForm');
  const contactAlert = document.getElementById('contactAlert');

  if (contactForm) {
    const contactName = document.getElementById('contactName');
    const contactEmail = document.getElementById('contactEmail');
    const contactSubject = document.getElementById('contactSubject');
    const contactMessage = document.getElementById('contactMessage');

    // Real-time blur validation
    if (contactName) {
      contactName.addEventListener('blur', () => {
        setFieldError(contactName, 'contactNameError', contactName.value.trim().length < 3);
      });
    }

    if (contactEmail) {
      contactEmail.addEventListener('blur', () => {
        setFieldError(contactEmail, 'contactEmailError', !isValidEmail(contactEmail.value));
      });
    }

    if (contactSubject) {
      contactSubject.addEventListener('change', () => {
        setFieldError(contactSubject, 'contactSubjectError', contactSubject.value === '');
      });
    }

    if (contactMessage) {
      contactMessage.addEventListener('blur', () => {
        setFieldError(contactMessage, 'contactMessageError', contactMessage.value.trim().length < 10);
      });
    }

    // Submit handler
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;

      if (!contactName || contactName.value.trim().length < 3) {
        setFieldError(contactName, 'contactNameError', true);
        isValid = false;
      } else {
        setFieldError(contactName, 'contactNameError', false);
      }

      if (!contactEmail || !isValidEmail(contactEmail.value)) {
        setFieldError(contactEmail, 'contactEmailError', true);
        isValid = false;
      } else {
        setFieldError(contactEmail, 'contactEmailError', false);
      }

      if (!contactSubject || contactSubject.value === '') {
        setFieldError(contactSubject, 'contactSubjectError', true);
        isValid = false;
      } else {
        setFieldError(contactSubject, 'contactSubjectError', false);
      }

      if (!contactMessage || contactMessage.value.trim().length < 10) {
        setFieldError(contactMessage, 'contactMessageError', true);
        isValid = false;
      } else {
        setFieldError(contactMessage, 'contactMessageError', false);
      }

      if (contactAlert) {
        if (!isValid) {
          contactAlert.className = 'form-alert error';
          contactAlert.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> <strong>Validation Incomplete:</strong> Please provide all required details with valid formatting.';
          contactAlert.style.display = 'flex';
          contactAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          return;
        }

        const submitBtn = contactForm.querySelector('button[type="submit"]');
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending Message...';
        }

        setTimeout(() => {
          contactAlert.className = 'form-alert success';
          contactAlert.innerHTML = `
            <i class="fa-solid fa-circle-check"></i>
            <div>
              <strong>Message Sent Successfully!</strong><br>
              Thank you, <em>${contactName.value.trim()}</em>. Your query regarding <strong>"${contactSubject.value}"</strong> has been received. Our administrative team will reply to <strong>${contactEmail.value.trim()}</strong>.<br>
              <small><em>(Note: Client-side validation confirmed. Backend email dispatch can be connected via form services).</em></small>
            </div>
          `;
          contactAlert.style.display = 'flex';
          contactAlert.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

          contactForm.reset();
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<span>Send Message</span> <i class="fa-solid fa-paper-plane"></i>';
          }
        }, 700);
      }
    });
  }

  // ----------------------------------------------------------------------------
  // 10. BACK TO TOP BUTTON
  // ----------------------------------------------------------------------------
  const backToTopBtn = document.getElementById('backToTopBtn');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // ----------------------------------------------------------------------------
  // 11. SMOOTH SCROLLING FOR ALL INTERNAL LINKS
  // ----------------------------------------------------------------------------
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerOffset = 80;
        const elementPosition = targetEl.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
});
