// Aquí guardo todos los héroes con sus datos. 
// Es como una mini-base de datos en JavaScript.
const heroData = {
    sonar: {
        nombre: "Sonar (Victor)",
        main: "img/sonar/sonar_main.jpg",
        mugshot: "img/sonar/sonar_mugshot.jpg",
        edad: 32,
        nacimiento: "San Francisco, CA",
        reclutamiento: "28/10/2024",
        activo: "Sí",
        mutante: "Sí",
        altura: "1.83 m",
        descripcion: "Se convierte en un murcielago tajo guapo",
        atributos: { combate: 20, fuerza: 30, intelecto: 70, carisma: 50, movilidad: 60 },
        theme: "theme-sonar"
    },

    ganchomortal: {
        nombre: "Gancho Mortal (Colm)",
        main: "img/ganchomortal/ganchomortal_main.jpg",
        mugshot: "img/ganchomortal/ganchomortal_mugshot.jpg",
        edad: 43,
        nacimiento: "Galway, Irlanda",
        reclutamiento: "04/09/2024",
        activo: "Sí",
        mutante: "No",
        altura: "1.05 m",
        descripcion: "Nada le puede hacer daño",
        atributos: { combate: 80, fuerza: 70, intelecto: 40, carisma: 30, movilidad: 20 },
        theme: "theme-ganchomortal"
    },

    coupe: {
        nombre: "Coupe (Janelle)",
        main: "img/coupe/coupe_main.jpg",
        mugshot: "img/coupe/coupe_mugshot.jpg",
        edad: "Desconocido",
        nacimiento: "Desconocido",
        reclutamiento: "04/09/2024",
        activo: "Sí",
        mutante: "No",
        altura: "1.77 m",
        descripcion: "Gran poder en combate",
        atributos: { combate: 60, fuerza: 50, intelecto: 40, carisma: 30, movilidad: 70 },
        theme: "theme-coupe"
    },

    invisigal: {
        nombre: "Invisigal (Courtney)",
        main: "img/invisigal/invisigal_main.jpg",
        mugshot: "img/invisigal/invisigal_mugshot.jpg",
        edad: 27,
        nacimiento: "Los Angeles, CA",
        reclutamiento: "15/11/2024",
        activo: "Sí",
        mutante: "No",
        altura: "1.65 m",
        descripcion: "Se puede hacer invisible, tiene asma",
        atributos: { combate: 40, fuerza: 30, intelecto: 60, carisma: 40, movilidad: 80 },
        theme: "theme-invisigal"
    },

    flambae: {
        nombre: "Flambae (Chad)",
        main: "img/flambae/flambae_main.jpg",
        mugshot: "img/flambae/flambae_mugshot.jpg",
        edad: 36,
        nacimiento: "Herat, Afganistán",
        reclutamiento: "02/10/2024",
        activo: "Sí",
        mutante: "No",
        altura: "1.83 m",
        descripcion: "Controla el fuego y es inmune a él",
        atributos: { combate: 70, fuerza: 80, intelecto: 30, carisma: 40, movilidad: 50 },
        theme: "theme-flambae"
    },

    malevola: {
        nombre: "Malévola",
        main: "img/malevola/malevola_main.jpg",
        mugshot: "img/malevola/malevola_mugshot.jpg",
        edad: 33,
        nacimiento: "Desconocido",
        reclutamiento: "28/10/2024",
        activo: "Sí",
        mutante: "Sí",
        altura: "2.0666 m",
        descripcion: "Viene del infierno, es atea",
        atributos: { combate: 90, fuerza: 95, intelecto: 40, carisma: 60, movilidad: 30 },
        theme: "theme-malevola"
    },

    golem: {
        nombre: "Gólem (Bruno)",
        main: "img/golem/golem_main.jpg",
        mugshot: "img/golem/golem_mugshot.jpg",
        edad: 20,
        nacimiento: "Desconocido",
        reclutamiento: "13/12/2024",
        activo: "Sí",
        mutante: "Sí",
        altura: "2.10 m",
        descripcion: "Un golem",
        atributos: { combate: 60, fuerza: 100, intelecto: 20, carisma: 25, movilidad: 10 },
        theme: "theme-golem"
    },

    prisma: {
        nombre: "Prisma (Alice)",
        main: "img/prisma/prisma_main.jpg",
        mugshot: "img/prisma/prisma_mugshot.jpg",
        edad: 26,
        nacimiento: "Flint, MI",
        reclutamiento: "18/10/2024",
        activo: "Sí",
        mutante: "No",
        altura: "1.63 m",
        descripcion: "Controla la luz y puede crear ilusiones",
        atributos: { combate: 40, fuerza: 20, intelecto: 50, carisma: 90, movilidad: 40 },
        theme: "theme-prisma"
    }
};


// Aquí selecciono los elementos que voy a modificar cuando cambie de héroe
const icons = document.querySelectorAll("#hero-list img");
const card = document.getElementById("hero-card");
const mainDiv = document.getElementById("hero-main-img");
const mugshot = document.getElementById("hero-mugshot");


// Esta función sirve para que la animación se repita cada vez que cambio de héroe
function restartAnimation(element) {
    element.classList.remove("animar");
    void element.offsetWidth; 
    element.classList.add("animar");
}


// Aquí pongo el evento de clic a cada icono
icons.forEach(icon => {
    icon.addEventListener("click", () => {

        const id = icon.dataset.hero;
        const data = heroData[id];
        if (!data) return;

        // Muestro la tarjeta si estaba oculta
        card.classList.remove("hidden");

        // Quito el “activo” de los demás y lo pongo en el icono pulsado
        icons.forEach(i => i.classList.remove("active"));
        icon.classList.add("active");

        // Actualizo los textos
        document.getElementById("hero-name").textContent = data.nombre;
        document.getElementById("edad").textContent = data.edad;
        document.getElementById("nacimiento").textContent = data.nacimiento;
        document.getElementById("reclutamiento").textContent = data.reclutamiento;
        document.getElementById("activo").textContent = data.activo;
        document.getElementById("mutante").textContent = data.mutante;
        document.getElementById("altura").textContent = data.altura;
        document.getElementById("descripcion").textContent = data.descripcion;

        // Imagen grande
        mainDiv.style.backgroundImage = `url("${data.main}")`;
        restartAnimation(mainDiv);

        // Mugshot
        mugshot.src = data.mugshot;
        restartAnimation(mugshot);

        // Barras de atributos
        const a = data.atributos;
        document.getElementById("combate-bar").style.width = a.combate + "%";
        document.getElementById("fuerza-bar").style.width = a.fuerza + "%";
        document.getElementById("intelecto-bar").style.width = a.intelecto + "%";
        document.getElementById("carisma-bar").style.width = a.carisma + "%";
        document.getElementById("movilidad-bar").style.width = a.movilidad + "%";

        // Tema de colores del héroe
        card.className = "";
        card.classList.add(data.theme);
    });
});
