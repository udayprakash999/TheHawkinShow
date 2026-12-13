// variables
const loading = document.getElementById("loading");
const nav = document.querySelector("nav");
const navIcon = document.querySelector(".nav-icon");
const navClose = document.querySelector(".nav-close");
const appWrapper = document.getElementById("app-wrapper");
const aboutWrapper = document.getElementById("aboutWrapper");
const seasonsWrapper = document.getElementById("seasonsWrapper");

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

const baseURL = `https://api.tvmaze.com/shows/2993`;

async function fetchData(url) {
  const response = await fetch(url);
  const result = await response.json();
  return result;
}

async function aboutData() {
  const data = await fetchData(baseURL);
  const rating = data.rating.average * 10;
  const aboutShow = document.createElement("div");
  aboutShow.classList.add("aboutShow");
  aboutShow.innerHTML = `
  <div class="aboutProfile">
    <img src="${data.image.original}" alt="" />
  </div>
  <div class="aboutContent">
    <h2>${data.name}</h2>
    <p>${data.summary}</p>
    <div class="aboutInfo">
    <span>Finished: ${data.ended}</span>
    <span>Language: ${data.language}</span>
    <span>Avg. Runtime: ${data.averageRuntime}mins</span>
    </div>
    <div class="genereTags">
      <div class="genereTag">${data.genres[0]}</div>
      <div class="genereTag">${data.genres[1]}</div>
      <div class="genereTag">${data.genres[2]}</div>
    </div>
    <a href=${data.officialSite}>Check Out</a>
  </div>
  `;
  // <div class="aboutRating">
  // <div class="ratingWrapper">
  // <div class="ratingBar"></div>
  // <div class="ratingOverlay">
  // <div class="ratingTag">${rating}%</div>
  // </div>
  // </div>
  // </div>
  aboutWrapper.appendChild(aboutShow);
}
aboutData();

async function fetchSeasons() {
  const seasons = await fetchData(`${baseURL}/seasons`);
  seasons.forEach((season) => {
    console.log(season);
    const seasonDiv = document.createElement("div");
    seasonDiv.innerHTML = `<h1>${season.name}</h1>`;
    seasonsWrapper.appendChild(seasonDiv);
  });
}
fetchSeasons();
async function fetchEpisodes() {
  const episodes = await fetchData(`${baseURL}/episodes`);
  const season1 = episodes.filter((ep) => ep.season === 1);
  const season2 = episodes.filter((ep) => ep.season === 2);
  const season3 = episodes.filter((ep) => ep.season === 3);
  const season4 = episodes.filter((ep) => ep.season === 4);
  const season5 = episodes.filter((ep) => ep.season === 5);
  console.log(season1);
}
fetchEpisodes();
