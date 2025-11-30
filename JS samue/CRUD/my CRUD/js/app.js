import { Gift } from "./clases.js";
import datosJson from "../Data/Data.json" assert { type: "json" };
let datos = Array.isArray(datosJson) ? datosJson : [];
let idGiftUpdate = null;

const cuerpoTabla = document.querySelector("#cuerpo-tabla");
const formAgregar = document.querySelector("#form-gift");
const formModal = document.querySelector("#form-modal");
const myModal = new bootstrap.Modal(document.getElementById("modal-gift"));
const guardarEnLocalStorage = () => {
  localStorage.setItem("misGifts", JSON.stringify(datos));
};

const cargarDesdeLocalStorage = () => {
  const guardado = localStorage.getItem("misGifts");
  if (guardado) {
    try {
      datos = JSON.parse(guardado);
    } catch (e) {
      console.error("Error parseando localStorage:", e);
    }
  }
};

const cargarTabla = () => {
  cuerpoTabla.innerHTML = "";
  if (!Array.isArray(datos) || datos.length === 0) {
    cuerpoTabla.innerHTML = `<tr><td colspan="5" class="text-center">No hay gift cards</td></tr>`;
    return;
  }
  datos.map(item => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${item.gift}</td>
      <td>${item.tipo}</td>
      <td>${item.tiempo}</td>
      <td>$${Number(item.precio).toFixed(2)}</td>
      <td>
        <div class="d-flex gap-2">
          <button class="btn btn-warning btn-sm" onclick="window.MostrarModal(${item.id})">Editar</button>
          <button class="btn btn-danger btn-sm" onclick="window.BorrarGift(${item.id})">Eliminar</button>
        </div>
      </td>
    `;
    cuerpoTabla.appendChild(fila);
  });
};

window.BorrarGift = (id) => {
  const index = datos.findIndex(i => i.id === id);
  if (index === -1) {
    alert("Elemento no encontrado");
    return;
  }
  const confirmar = confirm(`¿Eliminar ${datos[index].gift}?`);
  if (!confirmar) return;
  datos.splice(index, 1);
  guardarEnLocalStorage();
  cargarTabla();
};


formAgregar.addEventListener("submit", (e) => {
  e.preventDefault();

  const nuevoId = (datos.length === 0) ? 1 : (datos.at(-1).id + 1);
  const gift = document.querySelector("#gift").value.trim();
  const tipo = document.querySelector("#tipo").value.trim();
  const tiempo = document.querySelector("#tiempo").value.trim();
  const precio = parseFloat(document.querySelector("#precio").value) || 0;
  const imagen = document.querySelector("#imagen").value.trim();

  if (!gift || !tipo || !tiempo || precio <= 0) {
    alert("Por favor completa los campos y usa precio mayor que 0.");
    return;
  }

  datos.push(new Gift(nuevoId, gift, tipo, tiempo, precio, imagen));
  formAgregar.reset();
  guardarEnLocalStorage();
  cargarTabla();
});


window.MostrarModal = (id) => {
  idGiftUpdate = id;
  const index = datos.findIndex(i => i.id === id);
  if (index === -1) return alert("Elemento no encontrado");

  document.querySelector("#gift-modal").value = datos[index].gift;
  document.querySelector("#tipo-modal").value = datos[index].tipo;
  document.querySelector("#tiempo-modal").value = datos[index].tiempo;
  document.querySelector("#precio-modal").value = datos[index].precio;
  document.querySelector("#imagen-modal").value = datos[index].imagen || "";

  myModal.show();
};

formModal.addEventListener("submit", (e) => {
  e.preventDefault();
  const index = datos.findIndex(i => i.id === idGiftUpdate);
  if (index === -1) return alert("Elemento no encontrado");

  const gift = document.querySelector("#gift-modal").value.trim();
  const tipo = document.querySelector("#tipo-modal").value.trim();
  const tiempo = document.querySelector("#tiempo-modal").value.trim();
  const precio = parseFloat(document.querySelector("#precio-modal").value) || 0;
  const imagen = document.querySelector("#imagen-modal").value.trim();

  if (!gift || !tipo || !tiempo || precio <= 0) {
    alert("Por favor completa los campos y usa precio mayor que 0.");
    return;
  }

  datos[index].gift = gift;
  datos[index].tipo = tipo;
  datos[index].tiempo = tiempo;
  datos[index].precio = precio;
  datos[index].imagen = imagen;

  guardarEnLocalStorage();
  cargarTabla();
  myModal.hide();
});
cargarDesdeLocalStorage();
cargarTabla();

// Samuel Puerto Matallana