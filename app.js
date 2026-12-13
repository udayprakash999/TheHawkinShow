// variables
const loading = document.getElementById("loading");
const nav = document.querySelector("nav");
const navIcon = document.querySelector(".nav-icon");
const navClose = document.querySelector(".nav-close");
const appWrapper = document.getElementById("app-wrapper");

const loadingTimeline = gsap.timeline();

loadingTimeline.to(loading, {
  opacity: "0",
  scale: 2,
  duration: 2.5,
});
loadingTimeline.to(appWrapper, {
  opacity: "1",
  duration: 0.5,
});

navIcon.addEventListener("click", () => {
  nav.classList.add("open");
});
navClose.addEventListener("click", () => {
  nav.classList.remove("open");
});
