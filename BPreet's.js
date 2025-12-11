const menuBtn = document.getElementById("menu_btn");
const navLink = document.getElementById("nav_link");

menuBtn.addEventListener("click", () => {
  navLink.classList.toggle("active");
});

window.addEventListener("scroll", function () {
  const socialSidebar = document.getElementById("socialSidebar");
  const heroHeight = document.querySelector(".hero_scetion").offsetHeight;

  if (window.scrollY > heroHeight) {
    socialSidebar.style.display = "flex"; // show
  } else {
    socialSidebar.style.display = "none"; // hide
  }
});

/* Summary Card */
function showSummary() {
  document.getElementById("summaryCard").classList.remove("hidden");
  document.getElementById("sumDate").innerText = selectedDateInput.value;
  document.getElementById("sumTime").innerText = selectedTimeInput.value;
}
