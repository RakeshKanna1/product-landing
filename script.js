document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // 1. Mobile Menu Toggler
  // ==========================================
  const hamburger = document.querySelector('.mobile-hamburger');
  const drawer = document.querySelector('.mobile-drawer');

  if (hamburger && drawer) {
    hamburger.addEventListener('click', () => {
      const isOpen = drawer.classList.contains('active');
      hamburger.classList.toggle('open');
      drawer.classList.toggle('active');
      hamburger.setAttribute('aria-expanded', !isOpen);
      drawer.setAttribute('aria-hidden', isOpen);
    });

    const links = drawer.querySelectorAll('.mobile-drawer-link');
    links.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        drawer.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        drawer.setAttribute('aria-hidden', 'true');
      });
    });
  }

  // ==========================================
  // 2. Interactive Focus Tasks Checklist
  // ==========================================
  
  // Initialize checklist items (click and keyboard triggers)
  const mockTasks = document.querySelectorAll('.app-task-item');
  mockTasks.forEach(task => {
    initTaskToggle(task);
  });

  function initTaskToggle(task) {
    const checkbox = task.querySelector('.app-task-checkbox');
    const taskName = task.querySelector('.app-task-name');

    if (!checkbox || !taskName) return;

    // Mouse Click Toggle
    task.addEventListener('click', () => {
      toggleTask(task, checkbox, taskName);
    });

    // Keyboard Space/Enter Toggle
    task.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        toggleTask(task, checkbox, taskName);
      }
    });
  }

  function toggleTask(task, checkbox, taskName) {
    const isChecked = checkbox.classList.toggle('checked');
    taskName.classList.toggle('checked');
    task.setAttribute('aria-checked', isChecked);
    updateTaskCounter();
  }

  // Dynamically update the task checklist remaining count
  function updateTaskCounter() {
    const badge = document.querySelector('.tasks-count-badge');
    const demoChecklist = document.querySelector('.tasks-checklist-container');
    if (!badge || !demoChecklist) return;

    const unchecked = demoChecklist.querySelectorAll('.app-task-item:not([aria-checked="true"])').length;
    badge.textContent = `${unchecked} left`;
  }

  updateTaskCounter(); // Initial count check

  // ==========================================
  // 3. Checklist Task Adder
  // ==========================================
  const newTaskInput = document.querySelector('.new-task-input');
  const addTaskBtn = document.querySelector('.add-task-btn');
  const tasksContainer = document.querySelector('.tasks-checklist-container');

  if (newTaskInput && tasksContainer) {
    const handleAddTask = () => {
      const text = newTaskInput.value.trim();
      if (!text) return;

      // Create new checklist task element
      const taskItem = document.createElement('div');
      taskItem.className = 'app-task-item';
      taskItem.setAttribute('role', 'checkbox');
      taskItem.setAttribute('aria-checked', 'false');
      taskItem.setAttribute('tabindex', '0');

      taskItem.innerHTML = `
        <div class="app-task-checkbox"></div>
        <span class="app-task-name">${text}</span>
      `;

      tasksContainer.appendChild(taskItem);
      initTaskToggle(taskItem); // Add click event listener to new item
      newTaskInput.value = '';
      updateTaskCounter();
    };

    addTaskBtn.addEventListener('click', handleAddTask);
    newTaskInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleAddTask();
      }
    });
  }

  // ==========================================
  // 4. Upgraded Pomodoro Timer Logic
  // ==========================================
  const timerClocks = document.querySelectorAll('.app-timer-clock');
  const progressRings = document.querySelectorAll('.timer-progress-ring-circle');
  const timerToggleBtn = document.querySelector('.timer-toggle-btn');
  const timerResetBtn = document.querySelector('.timer-reset-btn');
  
  let secondsRemaining = 25 * 60; // 25 minutes
  let isTimerRunning = true; // ticking by default (maintains backward compatibility)
  let timerInterval = null;

  function updateTimerDisplay() {
    const mins = Math.floor(secondsRemaining / 60);
    const secs = secondsRemaining % 60;
    const timeStr = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    
    // Update all clock text elements
    timerClocks.forEach(clock => {
      clock.textContent = timeStr;
    });

    // Update all SVG circular progress rings
    progressRings.forEach(ring => {
      const dashArrayAttr = ring.getAttribute('stroke-dasharray');
      if (dashArrayAttr) {
        const circumference = parseFloat(dashArrayAttr);
        const totalSeconds = 25 * 60;
        const offset = circumference - (secondsRemaining / totalSeconds) * circumference;
        ring.style.strokeDashoffset = offset;
      }
    });
  }

  function startTimer() {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      if (isTimerRunning) {
        if (secondsRemaining > 0) {
          secondsRemaining--;
        } else {
          secondsRemaining = 25 * 60; // loop/reset
        }
        updateTimerDisplay();
      }
    }, 1000);
  }

  // Play / Pause button functionality
  if (timerToggleBtn) {
    const playIcon = timerToggleBtn.querySelector('.play-icon');
    const pauseIcon = timerToggleBtn.querySelector('.pause-icon');
    const btnLabel = timerToggleBtn.querySelector('.btn-text-label');

    timerToggleBtn.addEventListener('click', () => {
      isTimerRunning = !isTimerRunning;
      
      if (isTimerRunning) {
        if (playIcon) playIcon.style.display = 'none';
        if (pauseIcon) pauseIcon.style.display = 'block';
        if (btnLabel) btnLabel.textContent = 'Pause';
      } else {
        if (playIcon) playIcon.style.display = 'block';
        if (pauseIcon) pauseIcon.style.display = 'none';
        if (btnLabel) btnLabel.textContent = 'Resume';
      }
    });
  }

  // Reset button functionality
  if (timerResetBtn) {
    timerResetBtn.addEventListener('click', () => {
      secondsRemaining = 25 * 60;
      isTimerRunning = false;
      
      const playIcon = timerToggleBtn ? timerToggleBtn.querySelector('.play-icon') : null;
      const pauseIcon = timerToggleBtn ? timerToggleBtn.querySelector('.pause-icon') : null;
      const btnLabel = timerToggleBtn ? timerToggleBtn.querySelector('.btn-text-label') : null;

      if (playIcon) playIcon.style.display = 'block';
      if (pauseIcon) pauseIcon.style.display = 'none';
      if (btnLabel) btnLabel.textContent = 'Start';
      
      updateTimerDisplay();
    });
  }

  // Start ticker and render initial display
  startTimer();
  updateTimerDisplay();

  // ==========================================
  // 5. Testimonials Carousel Slideshow
  // ==========================================
  const testimonials = [
    {
      stars: '★★★★★',
      quote: '"FocusFlow completely saved my semester. I used to get distracted every 10 minutes, but the study timers keep me in the zone."',
      author: 'Aarav Nair',
      meta: 'Computer Science, Stanford University',
      avatar: 'AN'
    },
    {
      stars: '★★★★★',
      quote: '"Structuring my study sessions has never been this simple. The task boards help me split major syllabus chapters into small micro-tasks that are easy to schedule."',
      author: 'Priya Iyer',
      meta: 'Medical Student, AIIMS Delhi',
      avatar: 'PI'
    },
    {
      stars: '★★★★★',
      quote: '"The daily analytics charts showing my study hours are so satisfying. It actually motivates me to maintain my daily streak and finish my assignments on time."',
      author: 'Kabir Verma',
      meta: 'High School Student, DPS Bangalore',
      avatar: 'KV'
    }
  ];

  let activeIndex = 0;
  const starContainer = document.querySelector('.testi-stars');
  const quoteText = document.querySelector('.testi-quote');
  const authorName = document.querySelector('.testi-author');
  const authorMeta = document.querySelector('.testi-author-meta');
  const authorAvatar = document.querySelector('.testi-author-avatar');
  const dotBtns = document.querySelectorAll('.dot-btn');

  function renderTestimonial(idx) {
    if (!starContainer || !quoteText || !authorName) return;
    
    const wrapper = document.querySelector('.testimonial-block');
    if (wrapper) {
      // Premium slide transition
      wrapper.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
      wrapper.style.opacity = '0';
      wrapper.style.transform = 'translateX(-15px)';
      
      setTimeout(() => {
        starContainer.textContent = testimonials[idx].stars;
        quoteText.textContent = testimonials[idx].quote;
        authorName.textContent = testimonials[idx].author;
        if (authorMeta) authorMeta.textContent = testimonials[idx].meta;
        if (authorAvatar) authorAvatar.textContent = testimonials[idx].avatar;
        
        // Update dot classes
        dotBtns.forEach((dot, dIdx) => {
          dot.classList.toggle('active', dIdx === idx);
        });
        
        wrapper.style.transform = 'translateX(15px)';
        
        setTimeout(() => {
          wrapper.style.opacity = '1';
          wrapper.style.transform = 'translateX(0)';
        }, 30);
      }, 200);
    }
  }

  // Automatic transition runner
  const rotateTestimonials = () => {
    activeIndex = (activeIndex + 1) % testimonials.length;
    renderTestimonial(activeIndex);
  };
  
  let autoRotate = setInterval(rotateTestimonials, 6000);

  // Manual indicator dots trigger
  dotBtns.forEach(dot => {
    dot.addEventListener('click', (e) => {
      const idx = parseInt(e.target.getAttribute('data-index'));
      activeIndex = idx;
      renderTestimonial(activeIndex);
      
      // Restart interval timers on interaction
      clearInterval(autoRotate);
      autoRotate = setInterval(rotateTestimonials, 6000);
    });
  });

  renderTestimonial(0); // Initial load render

  // ==========================================
  // 6. FAQ Accordion Open/Close
  // ==========================================
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const header = item.querySelector('.faq-header');
    const body = item.querySelector('.faq-body');

    header.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      
      // Close all other accordion drawers
      faqItems.forEach(i => {
        i.classList.remove('open');
        const b = i.querySelector('.faq-body');
        if (b) b.style.maxHeight = '0px';
        const h = i.querySelector('.faq-header');
        if (h) h.setAttribute('aria-expanded', 'false');
        const c = i.querySelector('.faq-body');
        if (c) c.setAttribute('aria-hidden', 'true');
      });

      if (!isOpen) {
        item.classList.add('open');
        body.style.maxHeight = `${body.scrollHeight}px`;
        header.setAttribute('aria-expanded', 'true');
        body.setAttribute('aria-hidden', 'false');
      }
    });
  });

  // ==========================================
  // 7. Contact / Early Access Form Validation
  // ==========================================
  const contactForm = document.getElementById('flow-contact-form');
  const successCard = document.getElementById('flow-success-card');

  if (contactForm) {
    const fields = {
      name: {
        input: document.getElementById('form-name'),
        error: document.getElementById('name-error'),
        validate: (val) => val.trim().length > 0 ? '' : 'Name is required.'
      },
      email: {
        input: document.getElementById('form-email'),
        error: document.getElementById('email-error'),
        validate: (val) => {
          if (!val.trim()) return 'Email address is required.';
          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          return emailRegex.test(val) ? '' : 'Please enter a valid email address.';
        }
      },
      message: {
        input: document.getElementById('form-message'),
        error: document.getElementById('message-error'),
        validate: (val) => val.trim().length > 0 ? '' : 'Message details are required.'
      }
    };

    function validateField(name) {
      const field = fields[name];
      if (!field.input || !field.error) return true;
      const errMsg = field.validate(field.input.value);

      if (errMsg) {
        field.error.textContent = errMsg;
        field.input.classList.add('input-error');
        return false;
      } else {
        field.error.textContent = '';
        field.input.classList.remove('input-error');
        return true;
      }
    }

    Object.keys(fields).forEach(key => {
      const f = fields[key];
      if (!f.input) return;

      f.input.addEventListener('input', () => {
        if (f.input.classList.contains('input-error')) {
          validateField(key);
        }
      });

      f.input.addEventListener('blur', () => {
        validateField(key);
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;
      Object.keys(fields).forEach(key => {
        const isFieldValid = validateField(key);
        if (!isFieldValid) isValid = false;
      });

      if (!isValid) return;

      const submitBtn = contactForm.querySelector('.btn-submit');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending Message...';
      }

      setTimeout(() => {
        contactForm.style.display = 'none';
        if (successCard) {
          successCard.style.display = 'flex';
          successCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      }, 1000);
    });
  }

  // ==========================================
  // 8. Animated Statistics Counters
  // ==========================================
  const statsSection = document.querySelector('.stats-section');
  const statNumbers = document.querySelectorAll('.stat-number');
  
  if (statsSection && statNumbers.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateStats();
          observer.unobserve(entry.target); // Trigger only once
        }
      });
    }, { threshold: 0.15 });
    
    observer.observe(statsSection);
  }
  
  function animateStats() {
    statNumbers.forEach(stat => {
      const targetStr = stat.getAttribute('data-target');
      const target = parseFloat(targetStr);
      const duration = 1500; // 1.5 seconds
      const startTime = performance.now();
      const isFloat = targetStr.includes('.');
      
      function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Quadratic easing out
        const ease = progress * (2 - progress);
        const currentVal = ease * target;
        
        if (isFloat) {
          stat.textContent = currentVal.toFixed(1) + '★';
        } else {
          stat.textContent = Math.floor(currentVal) + (target >= 99 ? '%' : 'K+');
        }
        
        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          // Precise target setting
          if (isFloat) {
            stat.textContent = target.toFixed(1) + '★';
          } else {
            stat.textContent = target + (target >= 99 ? '%' : 'K+');
          }
        }
      }
      
      requestAnimationFrame(update);
    });
  }

  // ==========================================
  // 9. Pricing Switch Toggle (Monthly/Yearly)
  // ==========================================
  const toggleBtn = document.querySelector('.billing-toggle-btn');
  const monthlyLabel = document.querySelector('.monthly-label');
  const yearlyLabel = document.querySelector('.yearly-label');
  const pricingValues = document.querySelectorAll('.pricing-val');

  if (toggleBtn && monthlyLabel && yearlyLabel && pricingValues.length > 0) {
    const pricingToggleHandler = () => {
      const isYearly = toggleBtn.getAttribute('aria-pressed') === 'true';
      toggleBtn.setAttribute('aria-pressed', !isYearly ? 'true' : 'false');
      
      const activeIsYearly = !isYearly;
      monthlyLabel.classList.toggle('active', !activeIsYearly);
      yearlyLabel.classList.toggle('active', activeIsYearly);
      
      pricingValues.forEach(val => {
        const targetVal = activeIsYearly ? val.getAttribute('data-yearly') : val.getAttribute('data-monthly');
        
        // JS Opacity & Scale Pop animation
        val.style.transition = 'opacity 0.15s ease, transform 0.15s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        val.style.opacity = '0';
        val.style.transform = 'scale(0.85)';
        
        setTimeout(() => {
          val.textContent = targetVal;
          val.style.opacity = '1';
          val.style.transform = 'scale(1)';
        }, 150);
      });
    };

    toggleBtn.addEventListener('click', pricingToggleHandler);
    monthlyLabel.addEventListener('click', () => {
      if (toggleBtn.getAttribute('aria-pressed') === 'true') {
        pricingToggleHandler();
      }
    });
    yearlyLabel.addEventListener('click', () => {
      if (toggleBtn.getAttribute('aria-pressed') !== 'true') {
        pricingToggleHandler();
      }
    });

    // Keyboard trigger support
    toggleBtn.addEventListener('keydown', (e) => {
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        pricingToggleHandler();
      }
    });
  }

  // ==========================================
  // 10. Product Showcase Tabs Switcher
  // ==========================================
  const showcaseTabs = document.querySelectorAll('.showcase-tab-btn');
  const showcasePanels = document.querySelectorAll('.showcase-tab-panel');

  if (showcaseTabs.length > 0 && showcasePanels.length > 0) {
    showcaseTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const targetTab = tab.getAttribute('data-tab');
        
        // Remove active class from all tabs & panels
        showcaseTabs.forEach(t => {
          t.classList.remove('active');
          t.setAttribute('aria-selected', 'false');
          t.setAttribute('tabindex', '-1');
        });
        showcasePanels.forEach(p => p.classList.remove('active'));
        
        // Add active class to selected tab & panel
        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        tab.setAttribute('tabindex', '0');
        
        const activePanel = document.querySelector(`.showcase-tab-panel[data-panel="${targetTab}"]`);
        if (activePanel) {
          activePanel.classList.add('active');
        }
      });

      // Keyboard left/right arrows navigation support
      tab.addEventListener('keydown', (e) => {
        let index = Array.from(showcaseTabs).indexOf(tab);
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          let nextIndex = (index + 1) % showcaseTabs.length;
          showcaseTabs[nextIndex].focus();
          showcaseTabs[nextIndex].click();
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          let prevIndex = (index - 1 + showcaseTabs.length) % showcaseTabs.length;
          showcaseTabs[prevIndex].focus();
          showcaseTabs[prevIndex].click();
        }
      });
    });
  }

  // ==========================================
  // 11. Scroll Progress Bar
  // ==========================================
  const progressBar = document.querySelector('.scroll-progress-bar');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const scrollPercent = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      progressBar.style.width = `${scrollPercent}%`;
    }, { passive: true });
  }

  // ==========================================
  // 12. Navbar Scrollspy
  // ==========================================
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links .nav-link');
  
  if (sections.length > 0 && navLinks.length > 0) {
    const scrollSpyObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    }, { threshold: 0.2, rootMargin: '-15% 0px -55% 0px' });
    
    sections.forEach(section => scrollSpyObserver.observe(section));
  }

  // ==========================================
  // 13. Reveal Elements on Scroll
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal, .reveal-stagger');
  
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target); // Reveal once only
        }
      });
    }, { threshold: 0.08 });
    
    revealElements.forEach(el => revealObserver.observe(el));
  }
});
