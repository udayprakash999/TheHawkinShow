// variables
const loading = document.getElementById("loading");
const nav = document.querySelector("nav");
const navIcon = document.querySelector(".nav-icon");
const navClose = document.querySelector(".nav-close");
const appWrapper = document.getElementById("app-wrapper");
const aboutWrapper = document.getElementById("aboutWrapper");
const seasonsWrapper = document.getElementById("seasonsWrapper");
const episodesWrapper = document.getElementById("episodesWrapper");
const charactersWrapper = document.getElementById("charactersWrapper");
const crewWrapper = document.getElementById("crewWrapper");
const seasonTabs = document.querySelectorAll(".seasonsTab .tab");
const navLinks = document.querySelectorAll(".navLink");
const upside = document.getElementById("upside");

const loadingTimeline = gsap.timeline();

loadingTimeline.to(loading, {
  opacity: "0",
  scale: 2,
  duration: 4,
});
loadingTimeline.from(appWrapper, {
  opacity: "1",
  transform: "translateX(100%)",
  duration: 1,
});

navIcon.addEventListener("click", () => {
  nav.classList.add("open");
  document.body.style.overflow = "hidden";
});
navClose.addEventListener("click", () => {
  document.body.style.overflow = "auto";
  nav.classList.remove("open");
});
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    document.body.style.overflow = "auto";
    nav.classList.remove("open");
  });
});

let isUpside = false;
upside.addEventListener("click", () => {
  document.body.classList.toggle("upside");
  document.querySelector('.upsideFog').classList.toggle('upsideOn')
});
const baseURL = `https://api.tvmaze.com/shows/2993`;

async function fetchData(url) {
  const response = await fetch(url);
  const result = await response.json();
  return result;
}

async function aboutData() {
  const data = await fetchData(baseURL);
  const rating = data.rating.average;
  const aboutShow = document.createElement("div");
  aboutShow.classList.add("aboutShow");
  aboutShow.innerHTML = `
  <div class="aboutProfile">
    <img src="${data.image.original}" alt="" />
  </div>
  <div class="aboutContent">
    <div class="aboutHeader">
    <h2>${data.name}</h2>
    <div class="aboutRating"><span>${rating}/10</span></div>
    </div>
    <p>${data.summary}</p>
    <div class="aboutInfo">
    <span>Premiered: ${data.premiered}</span>
    <span>Finished: ${data.ended}</span>
    <span>Language: ${data.language}</span>
    <span>Rating: ${rating}</span>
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

async function fetchSeason(n) {
  const seasons = await fetchData(`${baseURL}/seasons`);
  if (n || n < seasons.length) {
    const curr = seasons[n - 1];
    seasonsWrapper.innerHTML = `
    <img src="${curr.image.original}" alt="${curr.name}">
    <h3>${curr.name}</h3>
    <p>${curr.summary}</p>
    `;
  }
}
fetchSeason(1);
fetchEpisodes(1);
seasonTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    seasonTabs.forEach((t) => {
      t.classList.remove("active");
    });
    tab.classList.add("active");
    fetchSeason(tab.dataset.season);
    fetchEpisodes(tab.dataset.season);
  });
});
async function fetchEpisodes(n) {
  const data = await fetchData(`${baseURL}/episodes`);
  const episodes = data.filter((ep) => ep.season == n);
  episodesWrapper.innerHTML = ``;
  episodes.forEach((ep) => {
    const episodeCard = document.createElement("div");
    episodeCard.classList.add("episodeCard");
    episodeCard.innerHTML = `
  <div class="thumbnail">
    <img src="${ep.image.original}" alt="${ep.name}">
  </div>
  <div class="episodeInfo">
    <h3>${ep.name}</h3>
    <div class="episodeTags">
      <div class="episodeTag">${ep.runtime}mins</div>
      <div class="episodeTag">${ep.airdate}</div>
    </div>
    <p>${ep.summary}</p>
    </div>    `;
    episodesWrapper.appendChild(episodeCard);
  });
}

async function fetchCharacters() {
  const url = `${baseURL}/cast`;
  const data = await fetchData(url);
  console.log(data);
  data.slice(0, 12).forEach((elem) => {
    const character = elem.character;
    const characterCard = document.createElement("div");
    characterCard.classList.add("characterCard");
    characterCard.innerHTML = `
      <div class="characterProfile">
        <img src="${character.image.original}" alt="${character.name}">
      </div>
      <div class="characterName">
        <h3>${character.name}</h3>
        <h4>${elem.person.name}</h4>
        </div>
        `;
    charactersWrapper.appendChild(characterCard);
  });
}
fetchCharacters();

async function fetchCrew() {
  const url = `${baseURL}/crew`;
  const data = await fetchData(url);
  data.slice(0, 15).forEach((crew) => {
    let crewImage;
    let name = crew.person.name
      .split(" ")
      .map((alphabet) => alphabet[0])
      .join("");

    if (crew.person?.image) {
      crewImage = `<img src="${crew.person?.image.original}">`;
    } else {
      crewImage = `<span>${name}</span>`;
    }
    const crewCard = document.createElement("div");
    crewCard.classList.add("crewCard");
    crewCard.innerHTML = `
    <div class="crewImage">
    ${crewImage}
    </div>
    <div class="crewInfo">
    <h3>${crew.person.name}</h3>
    <h4>${crew.type}</h4>
    </div>
    
    `;

    crewWrapper.appendChild(crewCard);
  });
}
fetchCrew();
