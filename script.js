const seasonContent = {
  christmas: {
    eyebrow: "Christmas 2026",
    title: "A place to begin.",
    copy: "May this season bring good decisions, new beginnings and a place you can call yours.",
    accent: "#b89a62",
    banner: "#12382d"
  },
  newyear: {
    eyebrow: "Welcome 2027",
    title: "A new year of possibility.",
    copy: "Here's to confident decisions and a place you can proudly call yours.",
    accent: "#c7a968",
    banner: "#12382d"
  },
  valentine: {
    eyebrow: "For your next chapter",
    title: "Make room for more.",
    copy: "A considered investment for the life you are building.",
    accent: "#6f2a2d",
    banner: "#4d2528"
  },
  eid: {
    eyebrow: "Eid greetings",
    title: "Peace begins at home.",
    copy: "Celebrate the season with thoughtful choices for a lasting future.",
    accent: "#b89a62",
    banner: "#12382d"
  },
  easter: {
    eyebrow: "Easter greetings",
    title: "New beginnings.",
    copy: "Take the next step toward a secure and confident future.",
    accent: "#b89a62",
    banner: "#12382d"
  },
  independence: {
    eyebrow: "Nigeria at 66",
    title: "Build with confidence.",
    copy: "A new chapter for Nigeria and the future you are creating.",
    accent: "#7b9c83",
    banner: "#12382d"
  },
  everyday: {
    eyebrow: "Haffy Estates",
    title: "Your next move.",
    copy: "Explore Abuja properties with clarity and guidance.",
    accent: "#b89a62",
    banner: "#12382d"
  }
};

function getSeason() {
  const preview = new URLSearchParams(window.location.search).get("preview");
  if (preview && seasonContent[preview]) return preview;

  const now = new Date();
  const month = now.getMonth() + 1;
  const day = now.getDate();

  if (month === 12) return "christmas";
  if (month === 1) return "newyear";
  if (month === 2) return "valentine";
  if (month === 10 && day >= 1) return "independence";
  return "everyday";
}

const seasonKey = getSeason();
const season = seasonContent[seasonKey];
document.documentElement.style.setProperty("--gold", season.accent);
document.getElementById("seasonEyebrow").textContent = season.eyebrow;
document.getElementById("seasonModalEyebrow").textContent = season.eyebrow;
document.getElementById("seasonModalTitle").textContent = season.title;
document.getElementById("seasonModalCopy").textContent = season.copy;
document.title = `${season.eyebrow} | Haffy Estates`;

const modal = document.getElementById("seasonModal");
const previewMode = new URLSearchParams(window.location.search).has("preview");
if (!previewMode && !sessionStorage.getItem("haffyWelcomeSeen")) {
  setTimeout(() => modal.classList.add("open"), 900);
  sessionStorage.setItem("haffyWelcomeSeen", "1");
}
if (previewMode) {
  setTimeout(() => modal.classList.add("open"), 300);
}

document.getElementById("modalClose").addEventListener("click", () => modal.classList.remove("open"));
document.getElementById("modalAction").addEventListener("click", () => {
  modal.classList.remove("open");
  document.getElementById("estates").scrollIntoView({ behavior: "smooth" });
});
modal.addEventListener("click", (event) => {
  if (event.target === modal) modal.classList.remove("open");
});

function updateCountdown() {
  const now = new Date();
  const target = new Date(now.getFullYear() + 1, 0, 1);
  if (now.getMonth() === 0 && now.getDate() === 1) target.setFullYear(now.getFullYear());
  const difference = Math.max(0, target - now);
  const days = Math.floor(difference / 86400000);
  const hours = Math.floor((difference / 3600000) % 24);
  const minutes = Math.floor((difference / 60000) % 60);
  const seconds = Math.floor((difference / 1000) % 60);
  document.getElementById("days").textContent = String(days).padStart(3, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("inspectionForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const name = data.get("name");
  const estate = data.get("estate");
  const date = data.get("date");
  const message = `Hello Hafsat, my name is ${name}. I would like to arrange an inspection for ${estate} on ${date}.`;
  window.open(`https://wa.me/2348112060935?text=${encodeURIComponent(message)}`, "_blank", "noopener");
});
