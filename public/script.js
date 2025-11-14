const apiBase = "https://rickandmortyapi.com/api/character";
let currentPage = 1;
let lastQuery = "";

const cards = document.getElementById("cards");
const statusBox = document.getElementById("status");
const searchInput = document.getElementById("search");
const btnSearch = document.getElementById("btnSearch");
const btnLoadMore = document.getElementById("btnLoadMore");
const clearBtn = document.getElementById("clearBtn");

function log(...args) {
  console.log("[app]", ...args);
}
function setStatus(msg) {
  statusBox.textContent = msg;
}

function createCard(character) {
  const card = document.createElement("article");
  card.className = "card";

  const thumb = document.createElement("img");
  thumb.src = character.image;
  thumb.alt = character.name + " thumbnail";

  const info = document.createElement("div");
  info.className = "info";

  const title = document.createElement("h3");
  title.textContent = character.name;

  const status = document.createElement("span");
  status.className = "badge status";
  status.textContent = character.status;

  const species = document.createElement("span");
  species.className = "badge species";
  species.textContent = character.species;

  const txt = document.createElement("p");
  txt.textContent =
    "Localização: " + (character.location?.name || "Desconhecido");

  info.appendChild(title);
  info.appendChild(status);
  info.appendChild(species);
  info.appendChild(txt);

  card.appendChild(thumb);
  card.appendChild(info);

  return card;
}

async function fetchCharacters(page = 1, nameQuery = "") {
  const url = new URL(apiBase);
  url.searchParams.set("page", page);
  if (nameQuery) url.searchParams.set("name", nameQuery);

  setStatus("Carregando...");
  log("Fetching", url.toString());

  try {
    const res = await fetch(url.toString());
    if (!res.ok) throw new Error("Erro na requisição: " + res.status);
    const json = await res.json();
    setStatus("Sucesso: " + json.results.length + " personagens carregados");
    return json;
  } catch (err) {
    console.error(err);
    setStatus("Erro: Personagem não encontrado.");
    return null;
  }
}

async function loadAndRender(page = 1, name = "") {
  const data = await fetchCharacters(page, name);
  if (!data) return;
  for (const ch of data.results) {
    const card = createCard(ch);
    cards.appendChild(card);
  }
}

async function searchAndReplace(name) {
  cards.innerHTML = "";
  currentPage = 1;
  lastQuery = name;
  await loadAndRender(1, name);
}

btnSearch.addEventListener("click", () => {
  const q = searchInput.value.trim();
  searchAndReplace(q);
});
btnLoadMore.addEventListener("click", () => {
  currentPage += 1;
  loadAndRender(currentPage, lastQuery);
});

searchAndReplace("");