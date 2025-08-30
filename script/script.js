
window.addEventListener("load", () => {
  const loader = document.getElementById("loader");
  loader.classList.add("hidden");
});

document.addEventListener("DOMContentLoaded", () => {
  function initDropdown(dropdown) {
    const selected = dropdown.querySelector(".dropdown-selected span");
    const options = dropdown.querySelectorAll(".dropdown-list li");

    // Toggle dropdown
    dropdown
      .querySelector(".dropdown-selected")
      .addEventListener("click", () => {
        document
          .querySelectorAll(".custom-dropdown")
          .forEach((d) => d.classList.remove("active"));
        dropdown.classList.toggle("active");
      });

    // Handle option click
    options.forEach((option) => {
      option.addEventListener("click", () => {
        // Remove previous selected
        options.forEach((o) => o.classList.remove("selected"));

        // Add selected class
        option.classList.add("selected");

        // Update selected text
        selected.textContent = option.dataset.value;

        // Close dropdown
        dropdown.classList.remove("active");

        // ✅ Fix: only find "project-dropdown" in the same form
        if (dropdown.classList.contains("main-dropdown")) {
          const parentForm = dropdown.closest("form");
          const projectDropdown = parentForm.querySelector(".project-dropdown");

          if (option.dataset.value === "Projects") {
            projectDropdown.style.display = "block";
          } else {
            projectDropdown.style.display = "none";
          }
        }
      });
    });
  }

  // Initialize all dropdowns
  document.querySelectorAll(".custom-dropdown").forEach(initDropdown);

  // Close when clicking outside
  document.addEventListener("click", (e) => {
    document.querySelectorAll(".custom-dropdown").forEach((dropdown) => {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove("active");
      }
    });
  });
});

const breadcrumb = document.getElementById("breadcrumb");
const dropdownList = document.getElementById("dropdownList");
const links = dropdownList.querySelectorAll("a");

breadcrumb.addEventListener("click", () => {
  dropdownList.classList.toggle("show");
});

// Make clicked item active
links.forEach((link) => {
  link.addEventListener("click", (e) => {
    links.forEach((l) => l.classList.remove("active"));
    e.target.classList.add("active");
  });
});

const enquiryBtn = document.querySelector(".enquiry-btn");
const popup = document.getElementById("popup");
const closeBtn = document.querySelector(".close-btn");

enquiryBtn.addEventListener("click", () => {
  popup.style.display = "flex"; // show popup
});

closeBtn.addEventListener("click", () => {
  popup.style.display = "none"; // hide popup
});

// Close popup when clicking outside
popup.addEventListener("click", (e) => {
  if (e.target === popup) {
    popup.style.display = "none";
  }
});

const navbar = document.querySelector(".navbar");

let lastScroll = 0;
window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;

  // background toggle
  if (currentScroll > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }

  // scroll direction detection
  if (currentScroll > lastScroll && currentScroll > 100) {
    // scrolling down
    navbar.classList.remove("show");
    navbar.classList.add("hide");
  } else {
    // scrolling up or stopped
    navbar.classList.remove("hide");
    navbar.classList.add("show");
  }

  lastScroll = currentScroll;
});
