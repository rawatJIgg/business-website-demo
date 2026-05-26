/**
 * ========================================================================
 *   VOLTSCOOT - PREMIUM E-SCOOTER STORE INTERACTIVE SCRIPT (VANILLA JS)
 * ========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ================= GLOBALS & CONFIG ================= */
  const MODELS_DATA = {
    se: {
      id: 'se',
      title: 'Komaki SE (Sports)',
      price: 45000,
      description: 'The ultimate performance scooter. Powered by a high-torque 3000W BLDC hub motor and packed with a dynamic 72V Lithium battery, this beast is built for those who love speed and long-distance commuting.',
      range: '120 km',
      speed: '70 km/h',
      power: '3000 W',
      chargeTime: '4-5 Hours',
      barRange: 75,
      barSpeed: 80,
      barPower: 85,
      barCharge: 90,
      image: 'assets/komaki_se.png',
      colors: [
        { name: 'Matte Red', hex: '#d90429', tint: 'rgba(217, 4, 41, 0.3)' },
        { name: 'Electric Blue', hex: '#0077b6', tint: 'rgba(0, 119, 182, 0.4)' },
        { name: 'Carbon Black', hex: '#1e2022', tint: 'rgba(30, 32, 34, 0.2)' }
      ]
    },
    venice: {
      id: 'venice',
      title: 'Komaki Venice (Classic)',
      price: 49000,
      description: 'Retro-vintage style meeting cutting-edge electric performance. The Komaki Venice boasts a robust classic frame, comfortable dual seats, dual-battery support, chrome mirrors, and a smooth city riding speed.',
      range: '140 km',
      speed: '60 km/h',
      power: '2500 W',
      chargeTime: '5 Hours',
      barRange: 88,
      barSpeed: 65,
      barPower: 70,
      barCharge: 80,
      image: 'assets/komaki_venice.png',
      colors: [
        { name: 'Mint Green', hex: '#80ed99', tint: 'rgba(128, 237, 153, 0.3)' },
        { name: 'Desert Gold', hex: '#d4af37', tint: 'rgba(212, 175, 55, 0.35)' },
        { name: 'Crystal White', hex: '#edf2f4', tint: 'rgba(237, 242, 244, 0.4)' }
      ]
    }
  };

  let activeModel = 'se';
  let activeColorIndex = 0;

  /* ================= NAV SYSTEM ================= */
  const header = document.getElementById('header');
  const burgerToggle = document.getElementById('burger-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    // Simple scroll spy to highlight active menu
    let scrollPosition = window.scrollY + 100;
    document.querySelectorAll('section').forEach(section => {
      if (scrollPosition >= section.offsetTop && scrollPosition < (section.offsetTop + section.offsetHeight)) {
        const id = section.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  burgerToggle.addEventListener('click', () => {
    burgerToggle.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      burgerToggle.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });


  /* ================= MODEL SHOWCASE CONFIGURATOR ================= */
  const tabSE = document.getElementById('tab-se');
  const tabVenice = document.getElementById('tab-venice');
  
  const showcaseImg = document.getElementById('showcase-img');
  const colorOverlay = document.getElementById('color-overlay');
  
  const modelTitle = document.getElementById('model-title');
  const modelPriceVal = document.getElementById('model-price-val');
  const modelDescription = document.getElementById('model-description');
  
  const specRangeVal = document.getElementById('spec-range-val');
  const specSpeedVal = document.getElementById('spec-speed-val');
  const specPowerVal = document.getElementById('spec-power-val');
  const specChargeVal = document.getElementById('spec-charge-val');
  
  const barRange = document.getElementById('bar-range');
  const barSpeed = document.getElementById('bar-speed');
  const barPower = document.getElementById('bar-power');
  const barCharge = document.getElementById('bar-charge');
  
  const colorOptionsContainer = document.getElementById('color-options-container');

  function renderModelShowcase(modelId) {
    const model = MODELS_DATA[modelId];
    if (!model) return;
    
    activeModel = modelId;
    activeColorIndex = 0;

    // Fade out elements briefly for smooth transition
    showcaseImg.style.transform = 'scale(0.95)';
    showcaseImg.style.opacity = '0.5';
    
    setTimeout(() => {
      // Update text details
      modelTitle.textContent = model.title;
      modelPriceVal.innerHTML = `₹${model.price.toLocaleString('en-IN')} <span>*ex-showroom</span>`;
      modelDescription.textContent = model.description;
      
      // Update spec numeric displays
      specRangeVal.textContent = model.range;
      specSpeedVal.textContent = model.speed;
      specPowerVal.textContent = model.power;
      specChargeVal.textContent = model.chargeTime;
      
      // Update image
      showcaseImg.src = model.image;
      showcaseImg.alt = model.title;
      
      // Animate progress bars
      barRange.style.width = '0%';
      barSpeed.style.width = '0%';
      barPower.style.width = '0%';
      barCharge.style.width = '0%';
      
      setTimeout(() => {
        barRange.style.width = `${model.barRange}%`;
        barSpeed.style.width = `${model.barSpeed}%`;
        barPower.style.width = `${model.barPower}%`;
        barCharge.style.width = `${model.barCharge}%`;
      }, 50);

      // Render color swatches
      colorOptionsContainer.innerHTML = '';
      model.colors.forEach((color, idx) => {
        const swatch = document.createElement('div');
        swatch.className = `color-swatch ${idx === 0 ? 'active' : ''}`;
        swatch.style.backgroundColor = color.hex;
        swatch.title = color.name;
        swatch.addEventListener('click', () => applyColorConfig(idx));
        colorOptionsContainer.appendChild(swatch);
      });

      // Apply initial color config
      applyColorConfig(0);
      
      showcaseImg.style.transform = 'scale(1)';
      showcaseImg.style.opacity = '1';
    }, 200);
  }

  function applyColorConfig(colorIndex) {
    const model = MODELS_DATA[activeModel];
    const color = model.colors[colorIndex];
    if (!color) return;

    activeColorIndex = colorIndex;

    // Update active swatch state
    const swatches = colorOptionsContainer.querySelectorAll('.color-swatch');
    swatches.forEach((sw, idx) => {
      if (idx === colorIndex) {
        sw.classList.add('active');
      } else {
        sw.classList.remove('active');
      }
    });

    // Apply color tint overlay. 
    // We combine backdrop color and CSS hue rotation to change the image color dynamically
    if (colorIndex === 0) {
      // Default image color (no tint overlay, full opacity for details)
      colorOverlay.style.opacity = '0';
      showcaseImg.style.filter = 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.6))';
    } else {
      // Apply hue-rotate filter to the image to visually change paint color
      colorOverlay.style.opacity = '0.35';
      colorOverlay.style.backgroundColor = color.hex;
      
      if (activeModel === 'se') {
        if (color.name === 'Electric Blue') {
          showcaseImg.style.filter = 'hue-rotate(180deg) drop-shadow(0 20px 40px rgba(0, 0, 0, 0.6))';
        } else if (color.name === 'Carbon Black') {
          showcaseImg.style.filter = 'grayscale(1) brightness(0.6) drop-shadow(0 20px 40px rgba(0, 0, 0, 0.6))';
        }
      } else if (activeModel === 'venice') {
        if (color.name === 'Desert Gold') {
          showcaseImg.style.filter = 'hue-rotate(300deg) saturate(0.8) brightness(0.9) drop-shadow(0 20px 40px rgba(0, 0, 0, 0.6))';
        } else if (color.name === 'Crystal White') {
          showcaseImg.style.filter = 'grayscale(1) brightness(1.2) contrast(1.1) drop-shadow(0 20px 40px rgba(0, 0, 0, 0.6))';
        }
      }
    }
  }

  // Hook tab buttons
  tabSE.addEventListener('click', () => {
    tabSE.classList.add('active');
    tabVenice.classList.remove('active');
    renderModelShowcase('se');
  });

  tabVenice.addEventListener('click', () => {
    tabVenice.classList.add('active');
    tabSE.classList.remove('active');
    renderModelShowcase('venice');
  });

  // Initial load
  renderModelShowcase('se');


  /* ================= RIDE COST CALCULATOR ================= */
  const inputDistance = document.getElementById('input-distance');
  const inputTariff = document.getElementById('input-tariff');
  const inputDays = document.getElementById('input-days');
  
  const valDistance = document.getElementById('val-distance');
  const valTariff = document.getElementById('val-tariff');
  const valDays = document.getElementById('val-days');
  
  const resMonthly = document.getElementById('res-monthly');
  const resYearly = document.getElementById('res-yearly');
  const resCO2 = document.getElementById('res-co2');
  const resTrees = document.getElementById('res-trees');

  function calculateRideCosts() {
    const distance = parseFloat(inputDistance.value);
    const tariff = parseFloat(inputTariff.value);
    const days = parseFloat(inputDays.value);
    
    // Update visual text above sliders
    valDistance.textContent = `${distance} km`;
    valTariff.textContent = `₹${tariff}`;
    valDays.textContent = `${days} days/week`;
    
    // Calculate total riding distance
    const weeklyDistance = distance * days;
    const monthlyDistance = weeklyDistance * 4.3;
    const yearlyDistance = weeklyDistance * 52;
    
    // Electric Scooter: consumes approx 2.2 units (kWh) per 100 km of charging.
    // This equals 0.022 units per km.
    const costPerKm = 0.022 * tariff;
    const monthlyCost = Math.round(monthlyDistance * costPerKm);
    const yearlyCost = Math.round(yearlyDistance * costPerKm);

    // Update outputs in DOM
    resMonthly.textContent = `₹${monthlyCost.toLocaleString('en-IN')}`;
    resYearly.textContent = `₹${yearlyCost.toLocaleString('en-IN')}`;
    resCO2.textContent = `0 kg CO₂`;
    resTrees.textContent = `100% Eco-friendly, zero tailpipe emissions!`;
  }

  // Hook inputs
  [inputDistance, inputTariff, inputDays].forEach(input => {
    if (input) {
      input.addEventListener('input', calculateRideCosts);
    }
  });

  // Run initial calculation
  calculateRideCosts();


  /* ================= TESTIMONIAL CAROUSEL ================= */
  const track = document.getElementById('testimonial-track');
  const slides = Array.from(track.children);
  const nextBtn = document.getElementById('carousel-btn-next');
  const prevBtn = document.getElementById('carousel-btn-prev');
  const dotsContainer = document.getElementById('carousel-dots-container');

  let currentSlideIndex = 0;
  let autoPlayTimer = null;

  // Initialize dots
  slides.forEach((_, idx) => {
    const dot = document.createElement('div');
    dot.className = `carousel-dot ${idx === 0 ? 'active' : ''}`;
    dot.addEventListener('click', () => {
      goToSlide(idx);
      resetAutoPlay();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = Array.from(dotsContainer.children);

  function updateSlidePosition() {
    track.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
    
    // Update dots
    dots.forEach((dot, idx) => {
      if (idx === currentSlideIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  function goToSlide(index) {
    currentSlideIndex = index;
    updateSlidePosition();
  }

  function nextSlide() {
    currentSlideIndex = (currentSlideIndex + 1) % slides.length;
    updateSlidePosition();
  }

  function prevSlide() {
    currentSlideIndex = (currentSlideIndex - 1 + slides.length) % slides.length;
    updateSlidePosition();
  }

  // Click handlers
  nextBtn.addEventListener('click', () => {
    nextSlide();
    resetAutoPlay();
  });

  prevBtn.addEventListener('click', () => {
    prevSlide();
    resetAutoPlay();
  });

  // Autoplay
  function startAutoPlay() {
    autoPlayTimer = setInterval(nextSlide, 6000);
  }

  function resetAutoPlay() {
    clearInterval(autoPlayTimer);
    startAutoPlay();
  }

  // Pause on hover
  track.addEventListener('mouseenter', () => clearInterval(autoPlayTimer));
  track.addEventListener('mouseleave', startAutoPlay);

  startAutoPlay();


  /* ================= PRE-ORDER PORTAL (MODAL SYSTEM) ================= */
  const preorderModal = document.getElementById('preorder-modal');
  const preorderForm = document.getElementById('preorder-form');
  const btnHeaderOrder = document.getElementById('btn-header-order');
  const btnHeroOrder = document.getElementById('btn-hero-order');
  const btnModelOrder = document.getElementById('btn-model-order');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  // Step wizard elements
  const formStep1 = document.getElementById('form-step-1');
  const formStep2 = document.getElementById('form-step-2');
  const formStep3 = document.getElementById('form-step-3');
  const steps = [formStep1, formStep2, formStep3];
  
  const bubble1 = document.getElementById('bubble-1');
  const bubble2 = document.getElementById('bubble-2');
  const bubble3 = document.getElementById('bubble-3');
  const bubbles = [bubble1, bubble2, bubble3];
  
  const stepProgressLine = document.getElementById('step-progress-line');
  const btnStepPrev = document.getElementById('btn-step-prev');
  const btnStepNext = document.getElementById('btn-step-next');

  // Modal Input Fields & State
  const selModelSE = document.getElementById('sel-model-se');
  const selModelVenice = document.getElementById('sel-model-venice');
  const modalColorSelect = document.getElementById('modal-color-select');
  const modalChargerSelect = document.getElementById('modal-charger-select');
  
  const userName = document.getElementById('user-name');
  const userEmail = document.getElementById('user-email');
  const userPhone = document.getElementById('user-phone');
  const userCity = document.getElementById('user-city');
  const receiptDetails = document.getElementById('receipt-details');

  let currentStep = 1;
  let preorderState = {
    model: 'se',
    color: '',
    upgrade: 'standard',
    name: '',
    email: '',
    phone: '',
    city: ''
  };

  // Open Modal triggers
  const openModal = () => {
    preorderModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Set default model in modal based on what model tab was selected in showcase
    selectModalModel(activeModel);
    goToFormStep(1);
  };

  const closeModal = () => {
    preorderModal.classList.remove('active');
    document.body.style.overflow = 'auto';
  };

  btnHeaderOrder.addEventListener('click', openModal);
  btnHeroOrder.addEventListener('click', openModal);
  btnModelOrder.addEventListener('click', openModal);
  modalCloseBtn.addEventListener('click', closeModal);
  
  // Close on backdrop click
  preorderModal.addEventListener('click', (e) => {
    if (e.target === preorderModal) {
      closeModal();
    }
  });

  // Modal Step 1: Model Selection click handlers
  function selectModalModel(modelId) {
    preorderState.model = modelId;
    
    if (modelId === 'se') {
      selModelSE.classList.add('active');
      selModelVenice.classList.remove('active');
    } else {
      selModelVenice.classList.add('active');
      selModelSE.classList.remove('active');
    }
    
    // Update color select options dynamically
    modalColorSelect.innerHTML = '';
    const modelData = MODELS_DATA[modelId];
    modelData.colors.forEach((col, idx) => {
      const opt = document.createElement('option');
      opt.value = col.name;
      opt.textContent = col.name;
      if (idx === 0) opt.selected = true;
      modalColorSelect.appendChild(opt);
    });
    
    preorderState.color = modelData.colors[0].name;
  }

  selModelSE.addEventListener('click', () => selectModalModel('se'));
  selModelVenice.addEventListener('click', () => selectModalModel('venice'));
  modalColorSelect.addEventListener('change', (e) => {
    preorderState.color = e.target.value;
  });
  modalChargerSelect.addEventListener('change', (e) => {
    preorderState.upgrade = e.target.value;
  });

  // Step Wizard flow controller
  function goToFormStep(stepNum) {
    currentStep = stepNum;
    
    // Show/hide correct form panels
    steps.forEach((step, idx) => {
      if (idx + 1 === stepNum) {
        step.classList.add('active');
      } else {
        step.classList.remove('active');
      }
    });

    // Update header progress bubbles & tracking line
    bubbles.forEach((bubble, idx) => {
      const bubbleStep = idx + 1;
      if (bubbleStep < stepNum) {
        bubble.className = 'step-bubble completed';
        bubble.textContent = '✓';
      } else if (bubbleStep === stepNum) {
        bubble.className = 'step-bubble active';
        bubble.textContent = bubbleStep;
      } else {
        bubble.className = 'step-bubble';
        bubble.textContent = bubbleStep;
      }
    });

    // Update tracking line length
    const percentMap = { 1: 0, 2: 50, 3: 100 };
    stepProgressLine.style.width = `${percentMap[stepNum]}%`;

    // Manage Prev/Next action button texts
    if (stepNum === 1) {
      btnStepPrev.style.visibility = 'hidden';
      btnStepNext.textContent = 'Next Step';
      btnStepNext.className = 'btn btn-primary';
    } else if (stepNum === 2) {
      btnStepPrev.style.visibility = 'visible';
      btnStepNext.textContent = 'Verify & Generate Receipt';
      btnStepNext.className = 'btn btn-primary';
    } else if (stepNum === 3) {
      btnStepPrev.style.visibility = 'hidden';
      btnStepNext.textContent = 'Finish Order';
      btnStepNext.className = 'btn btn-accent';
    }
  }

  // Validate inputs for Step 2
  function validateStep2() {
    let isValid = true;
    
    // Name check
    if (!userName.value.trim()) {
      highlightInputError(userName, true);
      isValid = false;
    } else {
      highlightInputError(userName, false);
    }
    
    // Email check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userEmail.value.trim())) {
      highlightInputError(userEmail, true);
      isValid = false;
    } else {
      highlightInputError(userEmail, false);
    }
    
    // Phone check (10 digit starting with 6-9)
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(userPhone.value.trim())) {
      highlightInputError(userPhone, true);
      isValid = false;
    } else {
      highlightInputError(userPhone, false);
    }
    
    // City check
    if (!userCity.value) {
      highlightInputError(userCity, true);
      isValid = false;
    } else {
      highlightInputError(userCity, false);
    }

    return isValid;
  }

  function highlightInputError(inputEl, isError) {
    if (isError) {
      inputEl.style.borderColor = 'var(--color-accent)';
      inputEl.style.boxShadow = '0 0 8px rgba(181, 23, 158, 0.3)';
    } else {
      inputEl.style.borderColor = 'rgba(255, 255, 255, 0.08)';
      inputEl.style.boxShadow = 'none';
    }
  }

  // Generate Receipt Markup
  function generateReceipt() {
    const model = MODELS_DATA[preorderState.model];
    const selectOpt = modalChargerSelect.options[modalChargerSelect.selectedIndex];
    const upgradeLabel = selectOpt.textContent.split('[+')[0].trim();
    const upgradePrice = parseFloat(selectOpt.getAttribute('data-price')) || 0;
    
    const subtotal = model.price + upgradePrice;
    
    // 5% token booking amount
    const bookingFee = 2500; // Standard booking fee
    const remainingAmount = subtotal - bookingFee;
    
    // Random elements
    const bookingId = `VS-${2026}-${Math.floor(100000 + Math.random() * 900000)}`;
    const deliveryDate = new Date();
    deliveryDate.setDate(deliveryDate.getDate() + 15);
    const dateStr = deliveryDate.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

    receiptDetails.innerHTML = `
      <div class="receipt-row">
        <span class="label">Booking ID</span>
        <span class="value" style="font-weight: 700; color: var(--color-primary);">${bookingId}</span>
      </div>
      <div class="receipt-row">
        <span class="label">Customer Name</span>
        <span class="value">${userName.value.trim()}</span>
      </div>
      <div class="receipt-row">
        <span class="label">Model Configured</span>
        <span class="value" style="font-weight: 600;">${model.title}</span>
      </div>
      <div class="receipt-row">
        <span class="label">Color Selected</span>
        <span class="value">${preorderState.color}</span>
      </div>
      <div class="receipt-row">
        <span class="label">Charging Upgrade</span>
        <span class="value">${upgradePrice > 0 ? upgradeLabel : 'Standard Charger'}</span>
      </div>
      <div class="receipt-row">
        <span class="label">Delivery Location</span>
        <span class="value">${userCity.value} dealership</span>
      </div>
      <div class="receipt-row">
        <span class="label">Est. Delivery Date</span>
        <span class="value" style="font-weight: 600; color: var(--color-success);">${dateStr}</span>
      </div>
      
      <div class="receipt-row" style="margin-top: 1rem; border-top: 1px solid rgba(255, 255, 255, 0.05); padding-top: 0.5rem;">
        <span class="label">Vehicle Cost (ex-showroom)</span>
        <span class="value">₹${model.price.toLocaleString('en-IN')}</span>
      </div>
      ${upgradePrice > 0 ? `
      <div class="receipt-row">
        <span class="label">Upgrade Cost</span>
        <span class="value">₹${upgradePrice.toLocaleString('en-IN')}</span>
      </div>` : ''}
      
      <div class="receipt-row total">
        <span class="label">Total Price</span>
        <span class="value">₹${subtotal.toLocaleString('en-IN')}</span>
      </div>
      
      <div class="receipt-row" style="margin-top: 0.5rem; background: rgba(0, 245, 212, 0.05); padding: 0.8rem; border-radius: var(--border-radius-sm); border: 1px solid rgba(0, 245, 212, 0.15);">
        <div style="width: 100%; display: flex; justify-content: space-between;">
          <span class="label" style="color: var(--text-primary); font-weight: 600;">Pre-order Deposit Paid</span>
          <span class="value" style="color: var(--color-success); font-weight: 800;">₹${bookingFee.toLocaleString('en-IN')}</span>
        </div>
        <div style="font-size: 0.75rem; color: var(--text-secondary); margin-top: 0.2rem; width: 100%;">
          ₹${remainingAmount.toLocaleString('en-IN')} balance to be settled at dealership prior to registration.
        </div>
      </div>
    `;

    // Save configuration in Local Storage
    const orderDetails = {
      bookingId,
      name: userName.value.trim(),
      email: userEmail.value.trim(),
      phone: userPhone.value.trim(),
      city: userCity.value,
      model: model.title,
      color: preorderState.color,
      totalCost: subtotal,
      deposit: bookingFee,
      estDelivery: dateStr
    };
    localStorage.setItem('lastVoltScootOrder', JSON.stringify(orderDetails));
  }

  // Wizard Nav Button handlers
  btnStepNext.addEventListener('click', () => {
    if (currentStep === 1) {
      goToFormStep(2);
    } else if (currentStep === 2) {
      if (validateStep2()) {
        generateReceipt();
        goToFormStep(3);
      }
    } else if (currentStep === 3) {
      closeModal();
      // Reset form
      preorderForm.reset();
      preorderState = {
        model: 'se',
        color: '',
        upgrade: 'standard',
        name: '',
        email: '',
        phone: '',
        city: ''
      };
      // Force default select
      selectModalModel('se');
    }
  });

  btnStepPrev.addEventListener('click', () => {
    if (currentStep === 2) {
      goToFormStep(1);
    }
  });

  // Bind footer links to update model in showcase and scroll
  const footLinkSE = document.getElementById('foot-link-se');
  const footLinkVenice = document.getElementById('foot-link-venice');
  
  if (footLinkSE && footLinkVenice) {
    footLinkSE.addEventListener('click', () => {
      tabSE.click();
    });
    footLinkVenice.addEventListener('click', () => {
      tabVenice.click();
    });
  }

  // Pre-load check: check if user has a previous booking in local storage
  const savedBooking = localStorage.getItem('lastVoltScootOrder');
  if (savedBooking) {
    try {
      const order = JSON.parse(savedBooking);
      console.log(`VoltScoot: Loaded existing booking for ${order.name} - ${order.bookingId}`);
    } catch(e) {
      // Clear corrupt data
      localStorage.removeItem('lastVoltScootOrder');
    }
  }

});
