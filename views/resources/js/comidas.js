document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formComida");
  const nombre = document.getElementById("campoNombre");
  const hora = document.getElementById("campoHora");
  const calorias = document.getElementById("campoCalorias");
  const lista = document.getElementById("listaComidas");

  if (!form || !nombre || !hora || !calorias || !lista) {
    console.warn("No se encontraron elementos del formulario. Revisa los IDs.");
    return;
  }

 
  form.setAttribute("novalidate", "");

  const STORAGE_KEY = "ft_historial_comidas";

  const cargar = () => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  };

  const guardar = (items) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  };

  const renderizar = (items) => {
    lista.innerHTML = "";
    items.forEach((it) => {
      const li = document.createElement("li");
      li.className = "list-group-item";
      li.textContent = `${it.nombre} - ${it.hora} - ${it.calorias} kcal`;
      lista.appendChild(li);
    });
  };

  let datos = cargar();
  renderizar(datos);

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nombreVal = (nombre.value || "").trim();
    const horaVal = hora.value || "";
    const caloriasVal = (calorias.value || "").trim();

    if (!nombreVal) {
      alert('El campo "Nombre de la comida" es obligatorio.');
      nombre.focus();
      return;
    }
    if (!horaVal) {
      alert('El campo "Hora" es obligatorio.');
      hora.focus();
      return;
    }
    if (!caloriasVal) {
      alert('El campo "Calorías" es obligatorio.');
      calorias.focus();
      return;
    }

    const nuevo = { nombre: nombreVal, hora: horaVal, calorias: caloriasVal };
    datos.push(nuevo);
    guardar(datos);
    renderizar(datos);

    form.reset();
    nombre.focus();
  });
});
