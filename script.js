// HEADER IMAGE POPUP
const header_image = document.getElementById("header-img");
const header_image_popup_container = document.getElementById("header-image-popup");
header_image.addEventListener("click", function() {
  if(header_image_popup_container.style.display === "none" || header_image_popup_container.style.display === "") {
    header_image_popup_container.style.display = "block";
    const rect = header_image.getBoundingClientRect();
    header_image_popup_container.style.top = rect.bottom + "px";
    header_image_popup_container.style.left = rect.left + "px";
  } else {
    header_image_popup_container.style.display = "none";
  }
});

// HEADER PLACEHOLDER CHANGE
document.addEventListener("DOMContentLoaded", function () {
  const searchBox = document.querySelector("#header-placeholder-change input");
  if (searchBox) {
    const container = document.querySelector("#header-placeholder-change");
    container.addEventListener("click", function () {
      setTimeout(() => {
        searchBox.placeholder = "Personalization Gifts";
      }, 1000);
    });
  }
});


// HEADER ICON
document.addEventListener("DOMContentLoaded", function() {
  const header_icon = document.getElementById("header-icon");
  const header_container = document.getElementById("header-icon-container");
  const header_closeBtn = document.getElementById("header-icon-container-close-btn");
  header_icon.addEventListener("click", function() {
    header_container.style.display = "block";
  });
  header_closeBtn.addEventListener("click", function() {
    header_container.style.display = "none";
  });
});

// HEART ICON CHANGE
document.querySelectorAll('.heart_change_icon').forEach(icon => {
    icon.addEventListener('click', () => {
        if (icon.classList.contains('heart_change_icon')) {
            icon.classList.toggle('ri-heart-fill');
        }
    });
});

// OFFER TEXT
const offerText = document.getElementById("offerText");
if (offerText) {
  let isFirst = true;
  setInterval(() => {
    if (isFirst) {
      offerText.innerHTML =
        'SEASON <span>COLLECTIONS</span> GET <span>30%</span>';
    } else {
      offerText.innerHTML =
        'OFF SEASON <span>COLLECTIONS</span> GET <span>30%</span>';
    }
    isFirst = !isFirst;
  }, 1000);
}

// Dropdown
if (document.querySelector(".dropdown_icon")) {
    const arrows = document.querySelectorAll(".dropdown_icon");
    arrows.forEach(arrow => {
        arrow.addEventListener("click", (e) => {
            e.stopPropagation();
            document.querySelectorAll(".dropdown_content").forEach(box => {
                box.style.display = "none";
            });
            const targetId = arrow.getAttribute("data-target");
            const targetBox = document.getElementById(targetId);
            targetBox.style.display = "block";
        });
    });
    document.addEventListener("click", (event) => {
        const inside = event.target.closest(".dropdown_box");
        if (!inside) {
            document.querySelectorAll(".dropdown_content").forEach(box => {
                box.style.display = "none";
            });
        }
    });
}

// CUSTOMIZE
const customize_buttons = document.querySelectorAll(".open-customize-container");
const customize_container = document.getElementById("customize-container");
const customize_submit_btn =
  document.getElementById("open-customize-part-1-container");
if (customize_buttons.length && customize_container) {
  customize_buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      customize_container.style.display = "block";
      const customize_inputs =
        customize_container.querySelectorAll(".placeholder_change");
      const placeholders = [
        "David Jhonson",
        "Golden Theme",
        "19/09/2025",
        "Italic Style",
        "Wishing you a day filled with love, laughter, and gifts"
      ];
      customize_inputs.forEach((field, index) => {
        field.addEventListener("click", () => {
          setTimeout(() => {
            field.placeholder =
              placeholders[index] || "Type here...";
          }, 1000);
        });
      });
    });
  });
}
if (customize_submit_btn && customize_container) {
  const customize_success =
    customize_container.querySelector(".customize_success");
  customize_submit_btn.addEventListener("click", () => {
    Array.from(customize_container.children).forEach(child => {
      child.style.display = "none";
    });
    if (customize_success) {
      customize_success.style.display = "flex";
    }
  });
}

// UPLOAD IMAGE
const customize_uploadBtn = document.getElementById("customize_uploadBtn");
const customize_loader = document.getElementById("customize_loader");
const customize_resultImg = document.getElementById("customize_resultImg");
if (customize_uploadBtn && customize_loader && customize_resultImg) {
  customize_uploadBtn.addEventListener("click", () => {
    customize_uploadBtn.style.display = "none";
    customize_loader.style.display = "block";
    setTimeout(() => {
      customize_loader.style.display = "none";
      customize_resultImg.style.display = "block";
    }, 2000);
  });
}

const open_category_btn = document.getElementById("open-category-container-4");
const category_container_1 = document.getElementById("category-container-1");
const category_container_2 = document.getElementById("category-container-2");
const category_container_3 = document.getElementById("category-container-3");
const category_container_4 = document.getElementById("category-container-4");
if (open_category_btn && category_container_4) {
  open_category_btn.addEventListener("click", () => {
    if (category_container_1)
      category_container_1.style.display = "none";
    if (category_container_2)
      category_container_2.style.display = "none";
    if (category_container_3)
      category_container_3.style.display = "none";
    category_container_4.style.display = "block";
  });
}