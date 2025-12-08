// Cargar todos los héroes al iniciar
fetch("http://localhost:3000/heroes")
  .then(res => res.json())
  .then(data => loadHeroIcons(data));

function loadHeroIcons(heroes) {
  const container = document.querySelector(".heroes-grid");
  container.innerHTML = "";

  heroes.forEach(hero => {
    const icon = document.createElement("img");
    icon.src = hero.icon;        // viene del backend
    icon.classList.add("hero-icon");

    icon.onclick = () => loadHero(hero.id);
    container.appendChild(icon);
  });
}

function loadHero(id) {
  fetch(`http://localhost:3000/heroes/${id}`)
    .then(res => res.json())
    .then(data => renderHeroData(data));
}

function renderHeroData(hero) {
  document.querySelector(".hero-name").textContent = hero.nombre;
  document.querySelector(".hero-mugshot").src = hero.mugshot;
  document.querySelector(".hero-main").src = hero.main;

  // Y actualizar atributos
  document.querySelector("#combat-bar").style.width = `${hero.combate * 10}%`;
}
