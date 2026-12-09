(() => {
  const armador = document.querySelector(".armador");
  const selector = document.querySelector("#sabor-pedido");
  const lista = document.querySelector("#bochas-pedido");
  const estado = document.querySelector("#estado-pedido");
  const enviar = document.querySelector("#enviar-pedido");
  const elegidos = new Set();
  const tamanos = {
    cuarto: { nombre: "un cuarto de kilo", limite: 3 },
    medio: { nombre: "medio kilo", limite: 3 },
    kilo: { nombre: "un kilo", limite: 4 },
  };
  const colores = [
    [/chocolate blanco/i, "#fff1c9"], [/chocolate amargo/i, "#56352c"],
    [/chocolate|chocotorta|marroc/i, "#96674e"], [/dulce de leche|flan|coco quemado/i, "#d39964"],
    [/menta/i, "#a1d7b5"], [/pistacho/i, "#b8c783"], [/frambuesa|cereza|fiordibosco/i, "#c75c79"],
    [/frutilla|pico dulce/i, "#f6a4af"], [/limón|lemon|piña/i, "#fff2ae"],
    [/mandarina|naranja|kinotos|durazno/i, "#ffba78"], [/pomelo/i, "#ffc4b2"],
    [/manzana|melón/i, "#cfeab7"], [/banana|ananá|sambayón|maracuyá|caribe/i, "#f7d980"],
    [/moka|tiramisú|almendr/i, "#c79f80"], [/cielito/i, "#b5dcf4"],
    [/coco|chantilly|granizado/i, "#f6f3e9"],
  ];
  const opciones = window.SABORES.map(({ nombre, categoria, subgrupo }) => {
    const variante = [categoria === "livianos" ? "light" : "", subgrupo ? "de " + subgrupo : ""].filter(Boolean);
    return {
      nombre: variante.length ? nombre + " (" + variante.join(", ") + ")" : nombre,
      color: colores.find(([patron]) => patron.test(nombre))?.[1] || "#f2dfbb",
      categoria,
    };
  });
  const instruccion = new Option("Seleccioná un sabor", "");
  selector.add(instruccion);
  for (const categoria of window.SABORES_CATEGORIAS) {
    const grupo = document.createElement("optgroup");
    grupo.label = categoria.nombre;
    opciones.forEach((opcion, indice) => {
      if (opcion.categoria === categoria.id) grupo.append(new Option(opcion.nombre, String(indice)));
    });
    selector.append(grupo);
  }
  function actualizar() {
    const { nombre, limite } = tamanos[armador.querySelector("input:checked").value];
    const cantidad = elegidos.size;
    const valido = cantidad > 0 && cantidad <= limite;
    selector.disabled = cantidad >= limite;
    instruccion.textContent = selector.disabled ? "Llegaste al máximo de sabores" : "Seleccioná un sabor";
    selector.value = "";
    for (const opcion of selector.options) opcion.disabled = opcion === instruccion || elegidos.has(opcion.value);
    estado.textContent = cantidad > limite
      ? "Este tamaño admite hasta " + limite + " sabores. Quitá un sabor para continuar."
      : cantidad + " de " + limite + " sabores elegidos";
    lista.replaceChildren();
    for (const id of elegidos) {
      const sabor = opciones[id];
      const fila = document.createElement("li");
      const bocha = document.createElement("span");
      bocha.className = "bocha-pedido";
      bocha.style.setProperty("--color", sabor.color);
      bocha.setAttribute("aria-hidden", "true");
      const quitar = document.createElement("button");
      quitar.type = "button";
      quitar.textContent = "×";
      quitar.setAttribute("aria-label", "Quitar " + sabor.nombre);
      quitar.addEventListener("click", () => {
        elegidos.delete(id);
        actualizar();
        (selector.disabled ? lista.querySelector("button") : selector).focus();
      });
      fila.append(bocha, sabor.nombre, quitar);
      lista.append(fila);
    }
    enviar.setAttribute("aria-disabled", String(!valido));
    if (!valido) {
      enviar.removeAttribute("href");
      return;
    }
    const nombres = Array.from(elegidos, id => opciones[id].nombre);
    const gustos = new Intl.ListFormat("es-AR").format(nombres);
    const mensaje = "¡Hola! Quería pedir por delivery " + nombre + " de helado.\n" +
      (cantidad === 1 ? "El sabor es " : "Los sabores son ") + gustos + ".";
    enviar.href = "https://wa.me/542625424589?text=" + encodeURIComponent(mensaje);
  }
  selector.addEventListener("change", () => {
    if (selector.value) elegidos.add(selector.value);
    actualizar();
    if (selector.disabled) lista.lastElementChild.querySelector("button").focus();
  });
  armador.querySelector("fieldset").addEventListener("change", actualizar);
  actualizar();
  armador.hidden = false;
})();
