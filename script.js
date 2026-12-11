document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  const navLinks = document.querySelectorAll(".nav-link");
  const selectButtons = document.querySelectorAll(".select-product-btn");
  const productCards = document.querySelectorAll(".product-card");
  const selectedMenuText = document.getElementById("selectedMenuText");
  const applyPromoBtn = document.getElementById("applyPromoBtn");
  const clearSelectionBtn = document.getElementById("clearSelectionBtn");
  const promoStatusText = document.getElementById("promoStatusText");
  const yearEl = document.getElementById("currentYear");

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Toggle mobile navigation
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isExpanded));
      primaryNav.classList.toggle("is-open", !isExpanded);
    });

    // Close menu when a link is clicked on mobile
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navToggle.setAttribute("aria-expanded", "false");
        primaryNav.classList.remove("is-open");
      });
    });

    // Close menu when clicking outside header
    document.addEventListener("click", (event) => {
      const target = event.target;
      if (
        target instanceof Node &&
        !primaryNav.contains(target) &&
        !navToggle.contains(target) &&
        primaryNav.classList.contains("is-open")
      ) {
        navToggle.setAttribute("aria-expanded", "false");
        primaryNav.classList.remove("is-open");
      }
    });
  }

  // Active navigation highlight on scroll
  const sections = document.querySelectorAll("main section[id], footer[id]");
  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 130;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");
      if (scrollPos >= top && scrollPos < top + height && id) {
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute("href") === `#${id}`;
          link.classList.toggle("active", isMatch);
        });
      }
    });
  };

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // Interactive product selection & promo check
  let selectedItem = null;

  const renderSummary = () => {
    if (!selectedMenuText) return;
    if (!selectedItem) {
      selectedMenuText.textContent =
        "ยังไม่ได้เลือกเมนู — กดปุ่ม “เลือกเมนูนี้” เพื่อดูรายละเอียด";
      if (promoStatusText) promoStatusText.textContent = "";
      return;
    }

    selectedMenuText.textContent = `เลือกแล้ว: ${selectedItem.name} ราคา ${selectedItem.price}.- (เข้าเงื่อนไขจับคู่เครื่องดื่มไม่เกิน 89.-)`;
  };

  selectButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const name = btn.getAttribute("data-name") || "";
      const price = Number(btn.getAttribute("data-price") || "0");
      selectedItem = { name, price };

      productCards.forEach((card) => {
        const isSelected = card.getAttribute("data-product-name") === name;
        card.classList.toggle("is-selected", isSelected);
      });

      renderSummary();
      if (promoStatusText) {
        promoStatusText.textContent = `เมนู ${name} (${price}.-) พร้อมจับคู่รับส่วนลดครัวซองต์ 15.- เมื่อซื้อคู่กันหน้าร้าน`;
      }
    });
  });

  if (applyPromoBtn) {
    applyPromoBtn.addEventListener("click", () => {
      if (!promoStatusText) return;
      if (!selectedItem) {
        promoStatusText.textContent =
          "กรุณาเลือกเมนู Iced Latte (65.-) หรือ Orange Coffee (75.-) ก่อนครับ ทั้งสองเมนูมูลค่าไม่เกิน 89.- รับส่วนลดครัวซองต์ 15.- ได้เลย";
        return;
      }

      if (selectedItem.price <= 89) {
        promoStatusText.textContent = `ยอดเยี่ยม! ${selectedItem.name} (${selectedItem.price}.-) อยู่ในเงื่อนไขเครื่องดื่มไม่เกิน 89.- รับส่วนลดครัวซองต์ 15.- เมื่อซื้อคู่กัน (พิเศษเฉพาะลูกค้าหน้าร้านเท่านั้น)`;
      } else {
        promoStatusText.textContent =
          "โปรโมชั่นนี้สำหรับเครื่องดื่มเมนูใดก็ได้ มูลค่าไม่เกิน 89.- เมื่อซื้อคู่กับครัวซองต์หน้าร้านครับ";
      }
    });
  }

  if (clearSelectionBtn) {
    clearSelectionBtn.addEventListener("click", () => {
      selectedItem = null;
      productCards.forEach((card) => card.classList.remove("is-selected"));
      renderSummary();
    });
  }
});