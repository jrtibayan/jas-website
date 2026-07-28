/* ==========================================================================
   JAS PRIME SOLUTIONS - MAIN INTERACTIVE LOGIC
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initMobileMenu();
  initRevenueCalculator();
  initInteractiveDemo();
  initSmoothScroll();
  initContactForm();
  initCurrentYear();
});

/* ==========================================================================
   NAVBAR SCROLL STATE
   ========================================================================== */

function initNavbar() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();
}

/* ==========================================================================
   MOBILE MENU TOGGLE
   ========================================================================== */

function initMobileMenu() {
  const toggleBtn = document.querySelector(".mobile-toggle");
  const navMenu = document.querySelector(".nav-menu");

  if (!toggleBtn || !navMenu) return;

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    toggleBtn.setAttribute("aria-expanded", !isExpanded);
    navMenu.classList.toggle("active");
  });

  // Close menu on link click
  navMenu.querySelectorAll(".nav-link, .btn").forEach((link) => {
    link.addEventListener("click", () => {
      toggleBtn.setAttribute("aria-expanded", "false");
      navMenu.classList.remove("active");
    });
  });
}

/* ==========================================================================
   REVENUE LOSS CALCULATOR
   ========================================================================== */

function initRevenueCalculator() {
  const dealSlider = document.getElementById("deal-value");
  const missedSlider = document.getElementById("missed-leads");
  const dealValDisplay = document.getElementById("deal-value-val");
  const missedValDisplay = document.getElementById("missed-leads-val");
  const lossDisplay = document.getElementById("annual-loss");

  if (!dealSlider || !missedSlider || !lossDisplay) return;

  function calculate() {
    const dealVal = parseInt(dealSlider.value, 10);
    const missedWeekly = parseInt(missedSlider.value, 10);

    if (dealValDisplay) dealValDisplay.textContent = `$${dealVal.toLocaleString()}`;
    if (missedValDisplay) missedValDisplay.textContent = missedWeekly;

    // Calculation: Deal Value * Missed Leads per week * 52 weeks * 30% conservative conversion rate
    const annualLoss = dealVal * missedWeekly * 52 * 0.35;

    lossDisplay.textContent = `$${Math.round(annualLoss).toLocaleString()}`;
  }

  dealSlider.addEventListener("input", calculate);
  missedSlider.addEventListener("input", calculate);
  calculate();
}

/* ==========================================================================
   INTERACTIVE DEMO CENTERPIECE ENGINE
   ========================================================================== */

const INDUSTRY_DATA = {
  wedding: {
    name: "Grand Estate Weddings",
    category: "Luxury Event Venue",
    avatar: "GE",
    initialMsg: "Hello! Thank you for reaching out to Grand Estate Weddings. How can I help you plan your special day?",
    prompts: [
      "What are your venue rental rates?",
      "Can I schedule a tour this weekend?",
      "What is your maximum guest capacity?"
    ],
    responses: {
      "What are your venue rental rates?": "Our weekend wedding packages start at $8,500, which includes full exclusive access to the estate grounds, bridal suite, and reception hall. Would you like me to send our complete pricing brochure to your email or book a private walkthrough?",
      "Can I schedule a tour this weekend?": "We have tour slots open this Saturday at 11:00 AM and 2:30 PM. Shall I reserve one of these times for you? I'll just need your name and phone number to confirm.",
      "What is your maximum guest capacity?": "Our indoor Grand Ballroom accommodates up to 250 seated guests, while our outdoor garden grounds can host up to 400 guests. Would you like to check availability for a specific date range?"
    }
  },
  dental: {
    name: "Apex Dental Care",
    category: "Modern Dental Clinic",
    avatar: "AD",
    initialMsg: "Welcome to Apex Dental Care! Are you looking to book an appointment or do you have a question about our dental services?",
    prompts: [
      "Do you accept emergency visits?",
      "How much is teeth whitening?",
      "I'd like to book a hygiene cleaning."
    ],
    responses: {
      "Do you accept emergency visits?": "Yes! We reserve daily emergency slots for severe tooth pain or dental injuries. We can see you today at 2:00 PM. Would you like me to reserve this emergency slot for you now?",
      "How much is teeth whitening?": "Our professional in-office whitening treatment is currently $350 and includes custom takeaway touch-up trays. Would you like to schedule a quick consultation?",
      "I'd like to book a hygiene cleaning.": "Wonderful! We have hygiene openings this Thursday at 9:00 AM and Friday at 1:30 PM. Which time works best for your schedule?"
    }
  },
  law: {
    name: "Vanguard Legal Group",
    category: "Corporate & Private Counsel",
    avatar: "VL",
    initialMsg: "Welcome to Vanguard Legal Group. We advise on Business Law, Litigation, and Estate Planning. How may our legal team assist you today?",
    prompts: [
      "How do I schedule a confidential consultation?",
      "What areas of law do you practice?",
      "What are your retainer fees?"
    ],
    responses: {
      "How do I schedule a confidential consultation?": "We offer initial 30-minute confidential consultations with an attorney. We have availability tomorrow at 10:00 AM or 3:00 PM. May I have your full name and legal subject matter to hold a spot?",
      "What areas of law do you practice?": "Our core practice areas include Corporate Law, Contract Review, Commercial Litigation, and High-Net-Worth Estate Planning. What specific matter are you facing?",
      "What are your retainer fees?": "Retainers vary based on the complexity of the matter. After a brief 10-minute discovery call, our senior partner can outline exact terms. Would you like to schedule that call today?"
    }
  },
  medical: {
    name: "Pacific Medical Center",
    category: "Healthcare Practice",
    avatar: "PM",
    initialMsg: "Hello from Pacific Medical Center! How can our patient concierge team assist you today?",
    prompts: [
      "Are you accepting new patients?",
      "What are your clinic operating hours?",
      "Can I book a specialist consultation?"
    ],
    responses: {
      "Are you accepting new patients?": "Yes, we are currently accepting new primary care patients! We accept most major health insurance plans. Would you like to start your registration online or schedule a first visit?",
      "What are your clinic operating hours?": "Our clinic is open Monday through Friday from 8:00 AM to 6:00 PM, and Saturdays from 9:00 AM to 1:00 PM. Urgent after-hours calls are handled 24/7 by our Concierge system.",
      "Can I book a specialist consultation?": "Certainly! Our internal medicine and cardiology specialists are available next week. What day of the week works best for your visit?"
    }
  },
  business: {
    name: "Prime Business Services",
    category: "B2B Professional Services",
    avatar: "PB",
    initialMsg: "Welcome to Prime Business Services! How can we help elevate and streamline your business operations today?",
    prompts: [
      "What services do you offer?",
      "How quickly can we get started?",
      "I'd like to request a customized quote."
    ],
    responses: {
      "What services do you offer?": "We specialize in Technology Consulting, AI & Workflow Automation, Business Website Development, and SEO Architecture. Which area is your primary focus right now?",
      "How quickly can we get started?": "Our onboarding process begins with a 20-minute discovery audit. We can typically initiate new client implementation within 3 to 5 business days. Would you like to pick a discovery call slot?",
      "I'd like to request a customized quote.": "I would be glad to gather details for a tailored proposal. Could you briefly share your industry and main technical goal?"
    }
  }
};

let currentIndustryKey = "wedding";

function initInteractiveDemo() {
  const tabs = document.querySelectorAll(".demo-tab");
  const messagesContainer = document.querySelector(".demo-chat-messages");
  const bizNameEl = document.querySelector(".demo-biz-name");
  const bizCatEl = document.querySelector(".demo-biz-category");
  const bizAvatarEl = document.querySelector(".demo-biz-avatar");
  const promptsListEl = document.querySelector(".demo-prompts-list");
  const inputEl = document.querySelector(".demo-input");
  const sendBtn = document.querySelector(".demo-send-btn");

  if (!tabs.length || !messagesContainer) return;

  function loadIndustry(key) {
    currentIndustryKey = key;
    const data = INDUSTRY_DATA[key];

    // Update UI headers
    if (bizNameEl) bizNameEl.textContent = data.name;
    if (bizCatEl) bizCatEl.textContent = data.category;
    if (bizAvatarEl) bizAvatarEl.textContent = data.avatar;

    // Update active tab styling
    tabs.forEach((tab) => {
      const isActive = tab.dataset.industry === key;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", isActive);
    });

    // Update prompt buttons
    if (promptsListEl) {
      promptsListEl.innerHTML = "";
      data.prompts.forEach((promptText) => {
        const btn = document.createElement("button");
        btn.className = "demo-prompt-btn";
        btn.textContent = promptText;
        btn.addEventListener("click", () => handleUserMessage(promptText));
        promptsListEl.appendChild(btn);
      });
    }

    // Reset Chat Messages with initial greeting
    messagesContainer.innerHTML = "";
    appendBotMessage(data.initialMsg);
  }

  function appendUserMessage(text) {
    const msg = document.createElement("div");
    msg.className = "chat-msg user";
    msg.textContent = text;
    messagesContainer.appendChild(msg);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  function appendBotMessage(text, hasBooking = false) {
    const msg = document.createElement("div");
    msg.className = "chat-msg bot";
    msg.textContent = text;

    if (hasBooking) {
      const bookingCard = document.createElement("div");
      bookingCard.className = "demo-booking-card";
      bookingCard.innerHTML = `
        <div class="booking-card-header">📅 Instant Appointment Booking</div>
        <div class="booking-card-slots">
          <button class="slot-btn">Tomorrow @ 10:00 AM</button>
          <button class="slot-btn">Tomorrow @ 2:30 PM</button>
          <button class="slot-btn">Thursday @ 11:15 AM</button>
        </div>
      `;
      bookingCard.querySelectorAll(".slot-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          appendUserMessage(`Selected: ${btn.textContent}`);
          showTyping(() => {
            appendBotMessage("✨ Excellent! Your appointment request has been logged. Our concierge will send a confirmation SMS to your number shortly. Is there anything else I can help with?");
          });
        });
      });
      msg.appendChild(bookingCard);
    }

    messagesContainer.appendChild(msg);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  function showTyping(callback) {
    const typing = document.createElement("div");
    typing.className = "chat-typing";
    typing.innerHTML = `
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    `;
    messagesContainer.appendChild(typing);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    setTimeout(() => {
      typing.remove();
      callback();
    }, 1100);
  }

  function handleUserMessage(text) {
    if (!text.trim()) return;

    appendUserMessage(text);
    if (inputEl) inputEl.value = "";

    const data = INDUSTRY_DATA[currentIndustryKey];
    const knownResponse = data.responses[text];

    showTyping(() => {
      if (knownResponse) {
        const isBookingPrompt = text.toLowerCase().includes("schedule") || text.toLowerCase().includes("book") || text.toLowerCase().includes("visit");
        appendBotMessage(knownResponse, isBookingPrompt);
      } else {
        // Generic intelligent fallback response
        appendBotMessage(`Thank you for your inquiry about "${text}". Our Lead Concierge evaluates customer questions 24/7 and seamlessly captures your details so your team never misses an opportunity. Would you like to schedule a 10-minute consultation?`, true);
      }
    });
  }

  // Tab click events
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      loadIndustry(tab.dataset.industry);
    });
  });

  // Input & Send button
  if (sendBtn && inputEl) {
    sendBtn.addEventListener("click", () => {
      handleUserMessage(inputEl.value);
    });

    inputEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        handleUserMessage(inputEl.value);
      }
    });
  }

  // Initial load
  loadIndustry("wedding");
}

/* ==========================================================================
   SMOOTH SCROLLING
   ========================================================================== */

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#") return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });
}

/* ==========================================================================
   CURRENT YEAR FOR FOOTER
   ========================================================================== */

function initCurrentYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* ==========================================================================
   CONTACT FORM HANDLER
   ========================================================================== */

function initContactForm() {
  const form = document.getElementById("contact-form");
  const formFeedback = document.getElementById("form-feedback");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = "Submitting Consultation Request...";
    }

    setTimeout(() => {
      if (formFeedback) {
        formFeedback.style.display = "block";
        formFeedback.className = "form-feedback success";
        formFeedback.textContent = "Thank you! Your request has been received. A JAS Prime Solutions technical strategist will review your business needs and reach out within 24 hours.";
      }
      form.reset();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit Consultation Request";
      }
    }, 1200);
  });
}
