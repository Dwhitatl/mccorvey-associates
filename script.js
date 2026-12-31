// McCorvey & Associates LLC — Interactive Controls & Consultation Form

document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic footer year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile navigation toggle
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    primaryNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Consulting division tabs
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".division-panel");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetKey = btn.dataset.tab;

      tabButtons.forEach((b) => {
        const isSelected = b === btn;
        b.classList.toggle("active", isSelected);
        b.setAttribute("aria-selected", String(isSelected));
      });

      tabPanels.forEach((panel) => {
        const match = panel.id === `panel-${targetKey}`;
        panel.classList.toggle("active", match);
        panel.hidden = !match;
      });
    });
  });

  // 4. Consultation Request Form (GitHub Pages static-friendly mailto + clipboard)
  // Note: To connect a serverless form backend later (e.g., Formspree or Web3Forms),
  // replace the mailto handler below with a fetch() POST to your form endpoint.
  const form = document.getElementById("consultationForm");
  const copyBtn = document.getElementById("copyInquiryBtn");
  const statusEl = document.getElementById("formStatus");
  const RECIPIENT_EMAIL = "info@mccorveyassociates.com";

  function buildInquiryPayload() {
    const fullName = document.getElementById("fullName").value.trim();
    const organization = document.getElementById("organization").value.trim() || "Not specified";
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim() || "Not specified";
    const division = document.getElementById("division").value;
    const message = document.getElementById("message").value.trim();

    return {
      fullName,
      organization,
      email,
      phone,
      division,
      message,
      formattedText: [
        "Consultation Request — McCorvey & Associates LLC",
        "--------------------------------------------------",
        `Name: ${fullName}`,
        `Organization: ${organization}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Area of Interest: ${division}`,
        "",
        "Project Objectives:",
        message,
      ].join("\n"),
    };
  }

  function validateForm(payload) {
    if (!payload.fullName || !payload.email || !payload.message) {
      statusEl.textContent = "Please complete your name, email address, and project objectives.";
      return false;
    }
    return true;
  }

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const payload = buildInquiryPayload();
      if (!validateForm(payload)) return;

      const subject = encodeURIComponent(`Consultation Request: ${payload.division} — ${payload.fullName}`);
      const body = encodeURIComponent(payload.formattedText);
      window.location.href = `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
      statusEl.textContent = `Opening your email client addressed to ${RECIPIENT_EMAIL}...`;
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const payload = buildInquiryPayload();
      if (!validateForm(payload)) return;

      try {
        await navigator.clipboard.writeText(payload.formattedText);
        statusEl.textContent = `Inquiry summary copied! You can paste and email it directly to ${RECIPIENT_EMAIL}.`;
      } catch {
        statusEl.textContent = `Unable to access clipboard automatically. Please email ${RECIPIENT_EMAIL} directly.`;
      }
    });
  }

  // 5. Legal Modals (Privacy Policy & Terms/Disclaimers)
  const modalTriggers = document.querySelectorAll("[data-modal-open]");
  let activeModal = null;

  function closeActiveModal() {
    if (!activeModal) return;
    activeModal.hidden = true;
    document.body.style.overflow = "";
    activeModal = null;
  }

  modalTriggers.forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = trigger.getAttribute("data-modal-open");
      const modal = document.getElementById(targetId);
      if (!modal) return;
      closeActiveModal();
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      activeModal = modal;
    });
  });

  document.querySelectorAll("[data-modal-close]").forEach((el) => {
    el.addEventListener("click", closeActiveModal);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeActiveModal();
  });
});
