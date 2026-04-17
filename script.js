// 🌙 Dark Mode Toggle
document.getElementById("toggle").onclick = () => {
  document.body.classList.toggle("light");
};

// 🎯 Scroll to Projects
function scrollToProjects() {
  document.getElementById("projects").scrollIntoView({
    behavior: "smooth"
  });
}

// 🎮 XP System (Gamified Feature)
let xp = 0;

function gainXP() {
  xp += 10;
  document.getElementById("xp").innerText = xp;

  // 🎉 Simple feedback
  alert("You gained 10 XP!");
}s
