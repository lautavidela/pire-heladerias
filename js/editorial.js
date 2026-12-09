(() => {
  "use strict";

  const movimiento = matchMedia("(prefers-reduced-motion: no-preference)");
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) return;
      target.classList.add(target.matches("li") ? "sabor-entrante" : "en-escena");
      observador.unobserve(target);
    });
  }, { threshold: .14 });
  document.querySelectorAll("[data-entrada]").forEach((elemento) => observador.observe(elemento));

  const galeria = document.getElementById("galeria-pire");
  const pasos = document.querySelector(".pasos-galeria");
  const [anterior, siguiente] = pasos.querySelectorAll("button");
  function actualizarGaleria() {
    const recorrido = galeria.scrollWidth - galeria.clientWidth;
    pasos.hidden = recorrido < 2;
    anterior.disabled = galeria.scrollLeft < 2;
    siguiente.disabled = galeria.scrollLeft >= recorrido - 2;
  }
  function avanzar(direccion) {
    const [primera, segunda] = galeria.children;
    const paso = segunda.offsetLeft - primera.offsetLeft;
    galeria.scrollBy({ left: direccion * paso, behavior: movimiento.matches ? "smooth" : "instant" });
  }
  anterior.addEventListener("click", () => avanzar(-1));
  siguiente.addEventListener("click", () => avanzar(1));
  galeria.addEventListener("scroll", actualizarGaleria, { passive: true });
  new ResizeObserver(actualizarGaleria).observe(galeria);
  actualizarGaleria();

  const catalogo = document.getElementById("catalogo");
  const categorias = document.getElementById("categorias");
  const campo = document.getElementById("buscar");
  const lista = document.getElementById("resultados");
  const recuento = document.getElementById("recuento");
  const paginas = document.querySelector(".paginas-cartel");
  const [retroceder, adelantar] = paginas.querySelectorAll("button");
  const sabores = window.SABORES_CATEGORIAS;
  const normalizar = (texto) => texto.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
  const grupos = [{ id: "todos", nombre: "Todos" }, ...sabores, { id: "productos", nombre: "Tortas y postres" }];
  const nombres = new Map(sabores.map((grupo) => [grupo.id, grupo]));
  const carta = window.SABORES.map(({ nombre, categoria, subgrupo }) => {
    const grupo = nombres.get(categoria);
    const detalle = grupo.subgrupos?.find(({ id }) => id === subgrupo)?.nombre;
    return { nombre, categoria, detalle: [grupo.nombre, detalle].filter(Boolean).join(" · ") };
  });
  const productos = window.TORTAS.map(({ nombre, descripcion }) => ({
    nombre, categoria: "productos", detalle: descripcion,
  }));
  const botones = new Map();
  const movil = matchMedia("(max-width: 720px)");
  let categoria = "todos";
  let inicio = 0;

  function mostrar() {
    const consulta = normalizar(campo.value.trim());
    const fuente = categoria === "productos" ? productos : carta;
    const resultados = fuente.filter((item) => (
      (categoria === "todos" || categoria === item.categoria) &&
      normalizar(item.nombre).includes(consulta)
    ));
    const fin = Math.min(inicio + (movil.matches ? 4 : 6), resultados.length);
    const visibles = resultados.slice(inicio, fin);
    [...lista.children].forEach(fila => observador.unobserve(fila));
    lista.replaceChildren();
    const filas = visibles.map(({ nombre, detalle }, indice) => {
      const fila = document.createElement("li");
      const titulo = document.createElement("strong");
      const tipo = document.createElement("span");
      titulo.textContent = nombre;
      tipo.textContent = detalle;
      fila.append(titulo, tipo);
      if (movimiento.matches) {
        fila.style.setProperty("--demora", `${Math.min(indice, 6) * 28}ms`);
        observador.observe(fila);
      }
      return fila;
    });
    lista.append(...filas);
    const sustantivo = categoria === "productos" ? "tortas y postres" : "sabores";
    recuento.textContent = resultados.length
      ? `${inicio + 1}–${fin} de ${resultados.length} ${sustantivo}`
      : "No encontramos coincidencias. Probá con otro nombre.";
    paginas.hidden = inicio === 0 && fin === resultados.length;
    retroceder.disabled = inicio === 0;
    adelantar.disabled = fin === resultados.length;
  }

  function elegir(id) {
    categoria = id;
    document.querySelector("#titulo-cartel").textContent = id === "todos" ? "Sabores" : grupos.find(grupo => grupo.id === id).nombre;
    inicio = 0;
    botones.forEach((boton, clave) => boton.setAttribute("aria-pressed", String(clave === id)));
    campo.placeholder = id === "productos" ? "Buscá una torta o un postre" : "Buscá un sabor";
    mostrar();
  }

  grupos.forEach(({ id, nombre }) => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.textContent = nombre;
    boton.addEventListener("click", () => elegir(id));
    botones.set(id, boton);
    categorias.append(boton);
  });
  campo.addEventListener("input", () => {
    inicio = 0;
    mostrar();
  });
  function cambiarPagina(direccion) {
    inicio += direccion * (movil.matches ? 4 : 6);
    mostrar();
    if (document.activeElement.disabled) (direccion > 0 ? retroceder : adelantar).focus();
  }
  retroceder.addEventListener("click", () => cambiarPagina(-1));
  adelantar.addEventListener("click", () => cambiarPagina(1));
  movil.addEventListener("change", () => {
    inicio = 0;
    mostrar();
  });
  document.querySelector("[data-productos]").addEventListener("click", () => {
    campo.value = "";
    elegir("productos");
  });
  catalogo.hidden = false;
  elegir("todos");

})();
