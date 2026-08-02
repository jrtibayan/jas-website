/* ==========================================================================
   JAS PRIME SOLUTIONS - MAIN INTERACTIVE LOGIC
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initMobileMenu();
  initRevenueCalculator();
  initPhoneMockup();
  initIndustryTabs();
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
   PHONE MOCKUP VISUAL (Static Conversation Preview)
   ========================================================================== */

const PHONE_MOCKUP_DATA = {
  wedding: {
    name: "Grand Estate Weddings",
    category: "Luxury Event Venue",
    avatar: "GE",
    messages: [
      { type: "bot", text: "Hello! Thank you for reaching out to Grand Estate Weddings. How can I help you plan your special day?", time: "8:45 PM" },
      { type: "user", text: "What are your venue rental rates for a Saturday wedding?", time: "8:45 PM" },
      { type: "bot", text: "Our weekend wedding packages start at $8,500, which includes full exclusive access to the estate grounds, bridal suite, and reception hall. Would you like me to send our complete pricing brochure or book a private walkthrough?", time: "8:45 PM" },
      { type: "user", text: "Can I schedule a tour this weekend?", time: "8:46 PM" },
      { type: "bot", text: "We have tour slots open this Saturday at 11:00 AM and 2:30 PM. Shall I reserve one of these times for you? I'll just need your name and phone number to confirm.", time: "8:46 PM" },
      { type: "system", text: "✓ Lead Qualified • Appointment Confirmed", time: "8:46 PM" },
      { type: "bot", text: "Perfect! Your tour is confirmed for Saturday at 11:00 AM. You'll receive a confirmation SMS shortly. We look forward to showing you the estate!", time: "8:46 PM" }
    ],
    quickReplies: ["View Availability", "Request Brochure", "Book Tour"]
  },
  dental: {
    name: "Apex Dental Care",
    category: "Modern Dental Clinic",
    avatar: "AD",
    messages: [
      { type: "bot", text: "Welcome to Apex Dental Care! Are you looking to book an appointment or do you have a question about our dental services?", time: "9:12 PM" },
      { type: "user", text: "Do you accept emergency visits for tooth pain?", time: "9:12 PM" },
      { type: "bot", text: "Yes! We reserve daily emergency slots for severe tooth pain or dental injuries. We can see you today at 2:00 PM. Would you like me to reserve this emergency slot for you now?", time: "9:12 PM" },
      { type: "user", text: "Yes, please book it for 2 PM.", time: "9:13 PM" },
      { type: "bot", text: "Excellent! Your emergency appointment is confirmed for today at 2:00 PM. Our concierge will send a confirmation SMS with check-in details. Is there anything else you need?", time: "9:13 PM" },
      { type: "system", text: "✓ Emergency Appointment Booked • SMS Sent", time: "9:13 PM" }
    ],
    quickReplies: ["Book Cleaning", "Insurance Check", "Emergency Slot"]
  },
  law: {
    name: "Vanguard Legal Group",
    category: "Corporate & Private Counsel",
    avatar: "VL",
    messages: [
      { type: "bot", text: "Welcome to Vanguard Legal Group. We advise on Business Law, Litigation, and Estate Planning. How may our legal team assist you today?", time: "7:28 PM" },
      { type: "user", text: "How do I schedule a confidential consultation?", time: "7:28 PM" },
      { type: "bot", text: "We offer initial 30-minute confidential consultations with an attorney. We have availability tomorrow at 10:00 AM or 3:00 PM. May I have your full name and legal subject matter to hold a spot?", time: "7:28 PM" },
      { type: "user", text: "Tomorrow 10 AM works. Corporate contract review.", time: "7:29 PM" },
      { type: "bot", text: "Confirmed. Your 30-minute consultation is scheduled for tomorrow at 10:00 AM with a senior partner. A secure calendar invite will be emailed shortly.", time: "7:29 PM" },
      { type: "system", text: "✓ Consultation Booked • Calendar Invite Sent", time: "7:29 PM" }
    ],
    quickReplies: ["Corporate Law", "Estate Planning", "Litigation"]
  },
  medical: {
    name: "Pacific Medical Center",
    category: "Healthcare Practice",
    avatar: "PM",
    messages: [
      { type: "bot", text: "Hello from Pacific Medical Center! How can our patient concierge team assist you today?", time: "10:03 AM" },
      { type: "user", text: "Are you accepting new patients for primary care?", time: "10:03 AM" },
      { type: "bot", text: "Yes, we are currently accepting new primary care patients! We accept most major health insurance plans. Would you like to start your registration online or schedule a first visit?", time: "10:03 AM" },
      { type: "user", text: "I'd like to schedule a first visit.", time: "10:04 AM" },
      { type: "bot", text: "Wonderful! We have new patient openings Thursday at 9:00 AM or Friday at 1:30 PM. Which time works best? I'll also need your preferred contact method for intake forms.", time: "10:04 AM" },
      { type: "system", text: "✓ New Patient Registered • Intake Forms Sent", time: "10:04 AM" }
    ],
    quickReplies: ["Book Appointment", "Insurance Verify", "Specialist Referral"]
  },
  business: {
    name: "Prime Business Services",
    category: "B2B Professional Services",
    avatar: "PB",
    messages: [
      { type: "bot", text: "Welcome to Prime Business Services! How can we help elevate and streamline your business operations today?", time: "2:15 PM" },
      { type: "user", text: "What services do you offer for workflow automation?", time: "2:15 PM" },
      { type: "bot", text: "We specialize in AI & Workflow Automation, custom Business Systems, CRM Integration, and Autonomous Lead Concierges that capture inquiries 24/7. Which area is your primary focus right now?", time: "2:15 PM" },
      { type: "user", text: "Lead Concierge sounds right. How fast to deploy?", time: "2:16 PM" },
      { type: "bot", text: "Our onboarding begins with a 20-minute discovery audit. We typically deploy a trained Lead Concierge within 3–5 business days. Would you like to pick a discovery call slot?", time: "2:16 PM" },
      { type: "system", text: "✓ Discovery Scheduled • Concierge Deployment Queued", time: "2:16 PM" }
    ],
    quickReplies: ["Discovery Audit", "See Live Demo", "Custom Quote"]
  }
};

function initPhoneMockup() {
  const messagesContainer = document.getElementById("chat-messages");
  const quickRepliesContainer = document.getElementById("quick-replies");
  const bizAvatar = document.querySelector(".chat-avatar");
  const bizName = document.querySelector(".chat-name");
  const bizStatus = document.querySelector(".chat-status");

  if (!messagesContainer) return;

  function renderIndustry(key) {
    const data = PHONE_MOCKUP_DATA[key];

    // Update header
    if (bizAvatar) bizAvatar.textContent = data.avatar;
    if (bizName) bizName.textContent = data.name;
    if (bizStatus) bizStatus.textContent = "Autonomous Concierge • Active";

    // Render messages
    messagesContainer.innerHTML = "";
    data.messages.forEach((msg, index) => {
      const msgEl = document.createElement("div");
      msgEl.className = `chat-msg ${msg.type}`;
      msgEl.style.animationDelay = `${index * 150}ms`;
      
      if (msg.type === "system") {
        msgEl.innerHTML = `<span>${msg.text}</span>`;
      } else {
        msgEl.innerHTML = `<span>${msg.text}</span><span class="msg-time">${msg.time}</span>`;
      }
      
      messagesContainer.appendChild(msgEl);
    });

    // Render quick replies (static display)
    if (quickRepliesContainer) {
      quickRepliesContainer.innerHTML = "";
      data.quickReplies.forEach((reply) => {
        const btn = document.createElement("span");
        btn.className = "chat-quick-reply";
        btn.textContent = reply;
        quickRepliesContainer.appendChild(btn);
      });
    }
  }

  // Initial render with wedding
  renderIndustry("wedding");
  
  // Make renderIndustry globally accessible for tabs
  window.renderPhoneIndustry = renderIndustry;
}

/* ==========================================================================
   INDUSTRY TABS (Static Visual Switcher)
   ========================================================================== */

function initIndustryTabs() {
  const tabs = document.querySelectorAll(".industry-tab");
  
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const industry = tab.dataset.industry;
      
      // Update active state
      tabs.forEach((t) => {
        t.classList.toggle("active", t.dataset.industry === industry);
        t.setAttribute("aria-selected", t.dataset.industry === industry);
      });
      
      // Render the selected industry
      if (window.renderPhoneIndustry) {
        window.renderPhoneIndustry(industry);
      }
    });
  });
}

/* ==========================================================================
   NAVBAR SCROLL STATE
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
