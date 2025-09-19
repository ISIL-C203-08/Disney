
const API_URL = "https://api.disneyapi.dev/character";

document.addEventListener("DOMContentLoaded", () => {
  const navForm = document.getElementById("nav-search-form");
  const navInput = document.getElementById("nav-search-input");

  navForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = navInput.value.trim().toLowerCase();
    if (q) {
      fetchCharacters(q);
    } else {
      fetchCharacters();
    }
  });

  fetchCharacters();
});
async function fetchCharacters(query = "") {
  const container = document.getElementById("character-container");
  showLoading(container);
  try {
    const url = query ? `${API_URL}?name=${query}` : API_URL;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const chars = data.data || [];
    renderCharacters(chars);
  } catch (err) {
    console.error(err);
    container.innerHTML = `
      <div class="col-12">
        <p class="text-danger text-center">No se pudieron cargar los personajes.</p>
      </div>
    `;
  }
}
function renderCharacters(list) {
  const container = document.getElementById("character-container");
  container.innerHTML = "";
  if (!list || list.length === 0) {
    container.innerHTML = `<div class="col-12"><p class="text-muted text-center">No hay personajes para mostrar.</p></div>`;
    return;
  }
  list.forEach(char => {
    const img = char.imageUrl || "https://via.placeholder.com/400x300?text=Sin+imagen";
    const films = (char.films && char.films.length) ? char.films.slice(0, 2).join(", ") : "N/A";
    const tv = (char.tvShows && char.tvShows.length) ? char.tvShows.slice(0, 2).join(", ") : "N/A";
    const card = document.createElement("div");
    card.className = "col-sm-6 col-md-4 col-lg-3";
    card.innerHTML = `
      <div class="card h-100 shadow-sm">
        <img src="${img}" class="card-img-top" alt="${char.name}" loading="lazy">
        <div class="card-body d-flex flex-column">
          <h5 class="card-title">${char.name}</h5>
          <p class="card-text mb-1"><small class="text-muted">Películas: ${films}</small></p>
          <p class="card-text mb-2"><small class="text-muted">TV: ${tv}</small></p>
          <div class="mt-auto">
            <a href="https://api.disneyapi.dev/character/${char._id}" target="_blank" class="btn btn-sm btn-outline-primary">Más info</a>
          </div>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}
function showLoading(container) {
  container.innerHTML = `
    <div class="col-12 text-center">
      <div class="spinner-border" role="status">
        <span class="visually-hidden">Cargando...</span>
      </div>
    </div>
  `;
}
