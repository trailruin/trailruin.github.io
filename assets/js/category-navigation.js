const categoryLinks = document.querySelectorAll(".category-index .category-card");

function updateSelectedCategory() {
  for (const link of categoryLinks) {
    const isSelected = window.location.hash !== "" && link.hash === window.location.hash;
    link.classList.toggle("is-selected", isSelected);
    if (isSelected) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

window.addEventListener("hashchange", updateSelectedCategory);
updateSelectedCategory();
