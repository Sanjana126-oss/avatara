// ================= LIGHT/DARK THEME =================
const themeBtn = document.getElementById("themeToggle");
themeBtn.addEventListener("click", () => {
  if(document.documentElement.getAttribute("data-theme") === "dark"){
    document.documentElement.setAttribute("data-theme","light");
    themeBtn.textContent = "🌙";
  } else {
    document.documentElement.setAttribute("data-theme","dark");
    themeBtn.textContent = "☀️";
  }
});

// ================= SCROLL REVEAL =================
function reveal() {
  const reveals = document.querySelectorAll(".reveal");
  for(let i = 0; i < reveals.length; i++){
    let windowHeight = window.innerHeight;
    let elementTop = reveals[i].getBoundingClientRect().top;
    let elementVisible = 100;
    if(elementTop < windowHeight - elementVisible){
      reveals[i].classList.add("active");
    } else {
      reveals[i].classList.remove("active");
    }
  }
}

window.addEventListener("scroll", reveal);
window.addEventListener("load", reveal);
