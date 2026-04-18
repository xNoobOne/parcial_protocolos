async function cargarDatos() {
  const estado = document.getElementById("estado");
  const nombre = document.getElementById("nombre");
  const imagen = document.getElementById("imagen");

  try {
    
    const respuesta = await fetch("https://pokeapi.co/api/v2/pokemon/corphish");

    if (!respuesta.ok) {
      throw new Error("No se pudo obtener la información");
    }

    const data = await respuesta.json();

    nombre.textContent = data.name;
    imagen.src = data.sprites.other["official-artwork"].front_default;
    imagen.style.display = "block";
    estado.textContent = "Datos cargados correctamente";
  } catch (error) {
    estado.textContent = "Error al consumir la API";
    nombre.textContent = "";
    imagen.style.display = "none";
    console.error(error);
  }
}

cargarDatos();
