/* =========================================================
   LÓGICA INTERACTIVA - ACADEMIA AMAUTA PREP
   Cumple R09, R10, R11 y R17 (Test diagnóstico con funciones puras)
   ========================================================= */

// =========================================================
// 1. FUNCIONES PURAS DEL TEST DIAGNÓSTICO (Criterio R17)
// Separadas completamente de la manipulación del DOM
// =========================================================

function calcularPuntajeTest(respuestasUsuario, preguntas) {
  let puntaje = 0;
  for (let i = 0; i < preguntas.length; i++) {
    if (respuestasUsuario[i] === preguntas[i].correcta) {
      puntaje++;
    }
  }
  return puntaje;
}

function obtenerRecomendacionCiclo(puntaje) {
  if (puntaje <= 2) {
    return {
      nivel: "Nivel Base",
      ciclo: "Ciclo Regular Mañana (4 meses)",
      mensaje: "Te recomendamos iniciar desde cero con teoría detallada, seminarios semanales y asesoría constante."
    };
  } else if (puntaje <= 4) {
    return {
      nivel: "Nivel Intermedio",
      ciclo: "Intensivo Verano (2 meses)",
      mensaje: "Tienes buena base. Un ciclo intensivo potenciará tu velocidad y resolución de problemas tipo admisión."
    };
  } else {
    return {
      nivel: "Nivel Avanzado",
      ciclo: "Ciclo Repaso Final",
      mensaje: "¡Excelente nivel! Estás listo para maratones de bancos de preguntas y simulacros semanales."
    };
  }
}

// =========================================================
// 2. INICIALIZACIÓN AL CARGAR EL DOM
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  iniciarMenuAccesible();
  iniciarCatalogo();
  iniciarTestDiagnostico();
  iniciarLightboxGaleria();
  iniciarFormularioPrematricula();
});

// =========================================================
// 3. MENÚ HAMBURGUESA Y ACCESIBILIDAD (R09 / R15)
// =========================================================

function iniciarMenuAccesible() {
  const btnMenu = document.getElementById("btn-menu");
  const navMenu = document.getElementById("menu-principal");
  if (!btnMenu || !navMenu) return;

  btnMenu.addEventListener("click", () => {
    const expandido = btnMenu.getAttribute("aria-expanded") === "true";
    btnMenu.setAttribute("aria-expanded", String(!expandido));
    navMenu.classList.toggle("show");
  });
}

// =========================================================
// 4. CATÁLOGO DINÁMICO DESDE JSON CON FILTROS (R11)
// =========================================================

let listaProductos = [];

async function iniciarCatalogo() {
  const contenedor = document.getElementById("contenedor-catalogo");
  if (!contenedor) return;

  try {
    const respuesta = await fetch("data/productos.json");
    listaProductos = await respuesta.json();
    renderizarProductos(listaProductos);

    const filtroCategoria = document.getElementById("filtro-categoria");
    const filtroTurno = document.getElementById("filtro-turno");

    const aplicarFiltros = () => {
      const cat = filtroCategoria ? filtroCategoria.value : "Todos";
      const tur = filtroTurno ? filtroTurno.value : "Todos";

      const filtrados = listaProductos.filter((item) => {
        const coincideCat = cat === "Todos" || item.categoria === cat;
        const coincideTur = tur === "Todos" || item.turno === tur;
        return coincideCat && coincideTur;
      });

      renderizarProductos(filtrados);
    };

    if (filtroCategoria) filtroCategoria.addEventListener("change", aplicarFiltros);
    if (filtroTurno) filtroTurno.addEventListener("change", aplicarFiltros);
  } catch (error) {
    contenedor.innerHTML = `<p class="alert alert-danger">No se pudo cargar el catálogo de ciclos. Abre el proyecto con Live Server.</p>`;
  }
}

function renderizarProductos(items) {
  const contenedor = document.getElementById("contenedor-catalogo");
  const contador = document.getElementById("contador-resultados");
  if (!contenedor) return;

  if (contador) {
    contador.textContent = `Mostrando ${items.length} opciones académicas`;
  }

  if (items.length === 0) {
    contenedor.innerHTML = `<p class="text-center fw-bold py-4">No hay ciclos que coincidan con los filtros elegidos.</p>`;
    return;
  }

  contenedor.innerHTML = items
    .map(
      (prod) => `
      <article class="card-amauta">
        <div>
          <span class="badge bg-primary mb-2">${prod.categoria}</span>
          <span class="badge bg-warning text-dark mb-2">Turno ${prod.turno}</span>
          <h3 class="h5 mt-1">${prod.nombre}</h3>
          <p class="small text-muted mb-2">${prod.duracion}</p>
          <p class="mb-3">${prod.descripcion}</p>
        </div>
        <div class="pt-2 border-top d-flex justify-content-between align-items-center">
          <span class="fw-bold fs-5 text-primary">S/ ${prod.precio}</span>
          <a href="contacto.html?ciclo=${encodeURIComponent(prod.nombre)}&turno=${encodeURIComponent(prod.turno)}" class="btn-amauta btn-sm">
            Pre-matricularme
          </a>
        </div>
      </article>
    `
    )
    .join("");
}

// =========================================================
// 5. TEST DIAGNÓSTICO DE 5 PREGUNTAS DESDE JSON (R17)
// =========================================================

let preguntasTest = [];

async function iniciarTestDiagnostico() {
  const contenedorTest = document.getElementById("contenedor-preguntas-test");
  const formTest = document.getElementById("form-test-diagnostico");
  if (!contenedorTest || !formTest) return;

  try {
    const respuesta = await fetch("data/test.json");
    preguntasTest = await respuesta.json();

    contenedorTest.innerHTML = preguntasTest
      .map(
        (q, index) => `
        <fieldset class="mb-4 p-3 bg-white rounded border">
          <legend class="h6 fw-bold text-primary mb-2">${q.pregunta}</legend>
          ${q.opciones
            .map(
              (opcion, idxOpcion) => `
              <div class="form-check">
                <input class="form-check-input" type="radio" name="pregunta_${index}" id="p${index}_op${idxOpcion}" value="${idxOpcion}" required>
                <label class="form-check-label" for="p${index}_op${idxOpcion}">
                  ${opcion}
                </label>
              </div>
            `
            )
            .join("")}
        </fieldset>
      `
      )
      .join("");

    formTest.addEventListener("submit", (e) => {
      e.preventDefault();
      const respuestasUsuario = [];

      for (let i = 0; i < preguntasTest.length; i++) {
        const seleccionada = document.querySelector(`input[name="pregunta_${i}"]:checked`);
        respuestasUsuario.push(seleccionada ? Number(seleccionada.value) : -1);
      }

      const puntaje = calcularPuntajeTest(respuestasUsuario, preguntasTest);
      const recomendacion = obtenerRecomendacionCiclo(puntaje);

      // Guardamos también en localStorage como respaldo
      localStorage.setItem("cicloRecomendadoAmauta", recomendacion.ciclo);

      const cajaResultado = document.getElementById("resultado-test");
      cajaResultado.classList.remove("d-none");
      cajaResultado.innerHTML = `
        <h3 class="h5 fw-bold text-primary">Resultado: ${puntaje} de ${preguntasTest.length} respuestas correctas (${recomendacion.nivel})</h3>
        <p class="mb-2"><strong>Ciclo recomendado:</strong> <span class="badge bg-warning text-dark fs-6">${recomendacion.ciclo}</span></p>
        <p class="mb-3">${recomendacion.mensaje}</p>
        <a href="contacto.html?ciclo=${encodeURIComponent(recomendacion.ciclo)}" class="btn-amauta">
          Ir a Pre-matrícula con este ciclo
        </a>
      `;
      cajaResultado.focus();
    });
  } catch (error) {
    contenedorTest.innerHTML = `<p class="alert alert-danger">Error al cargar el test diagnóstico.</p>`;
  }
}

// =========================================================
// 6. LIGHTBOX ACCESIBLE PARA GALERÍA (R10)
// =========================================================

function iniciarLightboxGaleria() {
  const botonesGaleria = document.querySelectorAll(".btn-lightbox");
  const modalLightbox = document.getElementById("modal-lightbox");
  if (!botonesGaleria.length || !modalLightbox) return;

  const imgModal = document.getElementById("lightbox-imagen");
  const captionModal = document.getElementById("lightbox-caption");
  const btnCerrar = document.getElementById("btn-cerrar-lightbox");
  let ultimoFoco = null;

  const cerrarModal = () => {
    modalLightbox.classList.add("d-none");
    modalLightbox.setAttribute("aria-hidden", "true");
    if (ultimoFoco) ultimoFoco.focus();
  };

  botonesGaleria.forEach((btn) => {
    btn.addEventListener("click", () => {
      ultimoFoco = btn;
      imgModal.src = btn.dataset.src;
      imgModal.alt = btn.dataset.alt;
      captionModal.textContent = btn.dataset.titulo;
      modalLightbox.classList.remove("d-none");
      modalLightbox.setAttribute("aria-hidden", "false");
      btnCerrar.focus();
    });
  });

  if (btnCerrar) btnCerrar.addEventListener("click", cerrarModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modalLightbox.classList.contains("d-none")) {
      cerrarModal();
    }
  });
}

// =========================================================
// 7. VALIDACIÓN DE FORMULARIO DE PRE-MATRÍCULA (R09 / R17)
// =========================================================

function iniciarFormularioPrematricula() {
  const form = document.getElementById("form-prematricula");
  if (!form) return;

  // Autorrelleno del ciclo recomendado desde URL o localStorage (Criterio R17)
  const params = new URLSearchParams(window.location.search);
  const cicloParam = params.get("ciclo") || localStorage.getItem("cicloRecomendadoAmauta");
  const turnoParam = params.get("turno");

  const selectCiclo = document.getElementById("ciclo");
  const selectTurno = document.getElementById("turno");

  if (cicloParam && selectCiclo) {
    for (let option of selectCiclo.options) {
      if (option.value === cicloParam) {
        selectCiclo.value = cicloParam;
        break;
      }
    }
  }

  if (turnoParam && selectTurno) {
    selectTurno.value = turnoParam;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let esValido = true;

    const limpiarError = (id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = "";
    };

    const mostrarError = (id, msg) => {
      const el = document.getElementById(id);
      if (el) el.textContent = msg;
      esValido = false;
    };

    ["err-nombre", "err-dni", "err-colegio", "err-anio", "err-ciclo", "err-turno", "err-celular", "err-correo"].forEach(limpiarError);

    const nombre = document.getElementById("nombre").value.trim();
    const dni = document.getElementById("dni").value.trim();
    const colegio = document.getElementById("colegio").value.trim();
    const anio = document.getElementById("anio").value;
    const ciclo = document.getElementById("ciclo").value;
    const turno = document.getElementById("turno").value;
    const celular = document.getElementById("celular").value.trim();
    const correo = document.getElementById("correo").value.trim();

    // Expresiones regulares obligatorias de tu ficha
    const regexNombre = /^[a-zA-ZÁÉÍÓÚáéíóúÑñ\s]{3,60}$/;
    const regexDni = /^\d{8}$/;
    const regexCelular = /^9\d{8}$/;
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regexNombre.test(nombre)) {
      mostrarError("err-nombre", "Ingresa un nombre válido (solo letras, mínimo 3 caracteres).");
    }
    if (!regexDni.test(dni)) {
      mostrarError("err-dni", "El DNI debe tener exactamente 8 dígitos numéricos.");
    }
    if (colegio.length < 3) {
      mostrarError("err-colegio", "Ingresa el nombre de tu colegio de procedencia.");
    }
    if (!anio) {
      mostrarError("err-anio", "Selecciona tu año de estudios.");
    }
    if (!ciclo) {
      mostrarError("err-ciclo", "Selecciona un ciclo de interés.");
    }
    if (!turno) {
      mostrarError("err-turno", "Selecciona un turno.");
    }
    if (!regexCelular.test(celular)) {
      mostrarError("err-celular", "El celular del apoderado debe tener 9 dígitos y empezar con 9.");
    }
    if (!regexCorreo.test(correo)) {
      mostrarError("err-correo", "Ingresa un correo electrónico válido (ejemplo@correo.com).");
    }

    if (esValido) {
      const confirmacion = document.getElementById("mensaje-confirmacion");
      confirmacion.classList.remove("d-none");
      confirmacion.innerHTML = `
        <strong>¡Pre-matrícula registrada con éxito! (Simulación académica)</strong><br>
        Postulante: <strong>${nombre}</strong> (DNI: ${dni})<br>
        Ciclo elegido: <strong>${ciclo}</strong> - Turno: <strong>${turno}</strong>.<br>
        Nos comunicaremos al <strong>${celular}</strong> para completar tu inscripción en nuestra sede de Trujillo.
      `;
      confirmacion.focus();
      form.reset();
    }
  });
}