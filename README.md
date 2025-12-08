Raúl Martín Rodríguez.
1ºDAW San Valero.

1. Introducción

Este proyecto forma parte de las asignaturas donde trabajamos tanto backend como frontend.
La idea era crear y manejar una base de datos de héroes (Del videojuego Dispatch) y después mostrar esos datos en una web con una interfaz tipo ficha de personaje (Sin conectar el backend y el frontend todavia).

El trabajo se divide en dos partes:

🔹 Backend: Servidor con Express + base de datos SQLite.

🔹 Frontend: Página web donde el usuario puede ver a los héroes, sus datos y sus atributos.

Además de programar, se pedía documentar bien el proceso, así que aquí explico lo que hicimos, los problemas que fueron saliendo y cómo se solucionaron.

2. Backend (Servidor + Base de Datos)

El backend lo hice en Node.js con el framework Express, y guardé la información en una base de datos SQLite, que es ligera y perfecta para este tipo de proyectos de clase.


Funcionalidades del backend

Creamos una API con las rutas básicas:


GET	/heroes	Devuelve todos los héroes
GET	/heroes/:id	Devuelve un héroe concreto
POST	/heroes	Añade un héroe nuevo
PUT	/heroes/:id	Modifica un héroe existente
DELETE	/heroes/:id	Elimina un héroe

Estas rutas se probaron con Postman para asegurarnos de que funcionaba todo correctamente.


La base de datos

Cree una tabla llamada Heroes con columnas como:

nombre

poder

descripcion

nivel

id

(Es distinto al frontend actual, porque el backend se hizo antes y con otra estructura, pero eso lo explico luego).


Pruebas con Postman

Con Postman pude comprobar:

que la API respondía

que los datos se añadían a la base real

que se podía modificar y borrar héroes

que los errores salían bien si faltaba algún campo

Fue útil para entender cómo funcionan realmente los servidores.


3. Frontend (Página web)

Más adelante hice una web completa para mostrar fichas de héroes como en el juego.

Estructura del frontend

index.html → estructura de la web

style.css → diseño, colores, animaciones

script.js → carga dinámica de la ficha y funcionamiento de los iconos


Interfaz principal

La web tiene:

Una fila de iconos con las caras de los héroes

Una ficha completa que aparece al pulsar uno

Imagen grande del héroe

Foto tipo “mugshot” (La foto así en plan carcel)

Datos del personaje

Barras de atributos animadas


Datos del frontend

Aquí los héroes se cargan desde un objeto JavaScript (no desde el backend).
Decidí hacerlo así ya que me aportaba la comodidad de apoyarme en un archivo js, sin tener que aprender desde 0 todo lo necesario para unir la base de datos creada.


Animaciones y estilo

Incluye:

animación suave al mostrar la imagen principal

estilos diferentes por héroe (“temas”)

fichas con organización consistente

diseño responsive para móvil


4. Problemas encontrados y soluciones
✔ Problema 1: Las fichas cambiaban de tamaño

Solución: usar un grid fijo y altura mínima para que todas se vean iguales.

✔ Problema 2: Las barras de atributos se salían

Solución: ajustar anchos, padding, box-sizing y reorganizar columnas.

🏁 6. Conclusión general

Después de acabar el backend y el frontend, el proyecto completo cumple los requisitos del curso:

✔ Backend funcional con rutas REST

✔ Base de datos SQLite

✔ Pruebas con Postman

✔ Web organizada y bonita

✔ Interacción con JavaScript

✔ Buen uso de HTML y CSS