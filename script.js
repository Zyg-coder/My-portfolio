// 1. Đợi trình duyệt tải xong toàn bộ HTML
document.addEventListener("DOMContentLoaded", () => {
  // --- TÍNH NĂNG 1: CUỘN TRANG MƯỢT MÀ (SMOOTH SCROLL) ---
  // Khi bấm vào các link trên Nav, trang sẽ lướt đi thay vì nhảy xoẹt một cái
  const navLinks = document.querySelectorAll("nav ul li a");

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault(); // Chặn hành vi nhảy mặc định của trình duyệt
      const targetId = link.getAttribute("href"); // Lấy id ví dụ: #projects
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: "smooth", // Hiệu ứng mượt
          block: "start", // Căn lề trên của section
        });
      }
    });
  });

  // --- TÍNH NĂNG 2: HIỆU ỨNG HIỆN HÌNH (REVEAL ON SCROLL) ---
  // Các section sẽ mờ ảo hiện ra khi bạn cuộn chuột tới
  const observerOptions = {
    threshold: 0.15, // Section hiện ra 15% thì bắt đầu chạy hiệu ứng
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  const sections = document.querySelectorAll("section");
  sections.forEach((section) => {
    // Thiết lập trạng thái ẩn ban đầu qua JS
    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";
    section.style.transition = "all 0.8s ease-out";

    revealObserver.observe(section);
  });

  // --- TÍNH NĂNG 3: THÔNG BÁO KHI BẤM LIÊN HỆ ---
  const contactCard = document.querySelectorAll(".contact-card");
  contactCard.forEach((card) => {
    card.addEventListener("click", () => {
      const name = card.querySelector("span").textContent;

      const toast = document.createElement("div");
      toast.className = "toast-msg";
      toast.innerText = `Đang kết nối tới ${name}...`;

      document.body.appendChild(toast);
      setTimeout(() => {
        toast.classList.add("hide");
        setTimeout(() => toast.remove(), 500);
      }, 3000);
    });
  });

  // --- TÍNH NĂNG 4: CHUYỂN ĐỔI GIAO DIỆN SÁNG/TỐI ---
  const toggleBtn = document.getElementById("theme-toggle");
  const icon = toggleBtn.querySelector("i");

  toggleBtn.addEventListener("click", () => {
    // 1. Lấy trạng thái hiện tại
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const newTheme = currentTheme === "light" ? "dark" : "light";

    // 2. Ép trình duyệt chuẩn bị tinh thần cho việc thay đổi layout
    document.body.style.pointerEvents = "none"; // Chặn click tạm thời để tránh loạn hiệu ứng

    // 3. Thực hiện thay đổi trong một khung hình duy nhất
    requestAnimationFrame(() => {
      document.documentElement.setAttribute("data-theme", newTheme);

      // Đổi icon
      if (newTheme === "light") {
        icon.classList.replace("fa-moon", "fa-sun");
      } else {
        icon.classList.replace("fa-sun", "fa-moon");
      }

      // Mở lại click sau khi transition hoàn tất (0.4s)
      setTimeout(() => {
        document.body.style.pointerEvents = "all";
      }, 400);
    });
  });
});
