
let carrito = [];
let productoSeleccionado = null;

function obtenerSectores() {
  return [...new Set(productos.map((p) => p.sector))];
}
// Mostrar productos
function renderProductos() {
  $("#sem-productos").html("");

  let sectores = obtenerSectores();

  sectores.forEach((sector) => {
    $("#sem-productos").append(
      `<div class="sem-sector" id="contenedor-${sector}"><h2>${sector}<\/h2><div class="contenedor-productos" id="sector-${sector}"><\/div><\/div>`
    );

    const productosFiltrados = productos.filter((p) => p.sector === sector);

    productosFiltrados.forEach((p) => {
      const index = productos.indexOf(p);
      $(`#sector-${sector}`).append(`
        <div class="sem-producto sem-p-${p.sector}">
          <div class="sem-prod-nombre">${p.nombre}<\/div>
          <div class="sem-prod-info">
            <div><img src="${p.imagen}"\/><\/div>
            <div>
              <precio><i class="fi fi-sr-piggy-bank"><\/i><span>${p.precio}<\/span><\/precio>
              <button onclick="abrirModal(${index})"><i class="fi fi-sr-shopping-cart-add" title="Agregar al carrito"><\/i><\/button>
                <\/div>
          <\/div> 
        <\/div>
      `);
    });
  });
}

// abrir modal
function abrirModal(index) {
  const producto = productos[index];
  productoSeleccionado = producto;

  $("#modal-producto").text(producto.nombre);
  $("#modal").show();

  // limpiar inputs
  $("#modal-destinatario").val("");
  $("#modal-dedicatoria").val("");
}

$(document).ready(function () {
  $("#cerrar").click(function () {
    $("#modal").hide();
  });
});

// logica carrito
$(document).on("click", "#confirmar", function () {
  const destinatario = $("#modal-destinatario").val().trim();
  const dedicatoria = $("#modal-dedicatoria").val().trim();

  if (!destinatario) {
    alert("Debes ingresar el nombre del destinatario");
    return;
  }

  carrito.push({
    id: productoSeleccionado.id,
    nombre: productoSeleccionado.nombre,
    precio: productoSeleccionado.precio,
    sector: productoSeleccionado.sector,
    destinatario,
    dedicatoria
  });

  $("#modal").hide();

  renderCarrito();
});

function eliminarItem(index) {
  carrito.splice(index, 1);
  renderCarrito();
}

function renderCarrito() {
  $("#carrito").html("");

  if (carrito.length === 0) {
    $("#carrito").html("<p>El carrito no tiene items.</p>");
    return;
  }

  carrito.forEach((item, index) => {
    $("#carrito").append(`
      <div class="carrito-item">
        <h4>${item.nombre}<\/h4>
        <p><strong>Para:<\/strong> ${item.destinatario}<\/p>
        <p><strong>Dedicatoria:<\/strong> ${
          item.dedicatoria || "sin dedicatoria"
        }<\/p>
        <p><strong>Precio:<\/strong> $${item.precio}<\/p>
        <button onclick="eliminarItem(${index})" title="Eliminar item del carrito"><i class="fi fi-sr-delete"><\/i><\/button>
      <\/div>
    `);
  });

  // total
  const total = carrito.reduce((acc, item) => acc + item.precio, 0);

  if (carrito.length > 0) {
    $("#carrito").append(`
    <h3>Total: $${total}<\/h3>
    <input name="post" value="Terminar la compra" type="submit" \/>
  `);
  }
}
function ver_carrito() {
  $("#carrito-contenedor")[0].classList.toggle("ocultar");
}

function generarTextoCarrito() {
  let texto = `<b>Nombre del Personaje<\/b>: ` + _userdata.username + `\n`;
  carrito.forEach((item, index) => {
    texto += `<b>Nombre del regalo<\/b>: ${item.nombre}\n`;
    texto += `<b>Nombre del destinatario<\/b>: ${item.destinatario}\n`;

    if (item.dedicatoria) {
      texto += `<b>Mensaje que acompaÃ±e el regalo<\/b>: "${item.dedicatoria}"\n`;
    }

    texto += `<b>Dólares a restar<\/b>: $${item.precio}\n\n`;
  });

  const total = carrito.reduce((acc, item) => acc + item.precio, 0);

  texto += `<b>Total a restar<\/b>: $${total}`;

  return texto;
}

var auth1;
var auth2;




function enviarMensaje(form) {
  // Crear mensaje a partir de los datos suministrados
  var txt_message = generarTextoCarrito();
  // Ahora se insertarÃ¡ todo lo que hayamos metido en el formulario
  form.message.value = txt_message;

  jQuery("#hidden")
    .find("input[name='auth[]']")
    .each(function (index) {
      if (index == 0) auth1 = jQuery(this).attr("value");
      if (index == 1) auth2 = jQuery(this).attr("value");
    });

  jQuery("input#auth1").attr("value", auth1);
  jQuery("input#auth2").attr("value", auth2);

  jQuery("#titulo").val("Ficha de presentaciÃ³n de " + jQuery("#pseudo").val());

  jQuery("input#lt1").attr(
    "value",
    jQuery("#hidden").find("input[name='lt']").attr("value")
  );
  jQuery("input#mt").attr(
    "value",
    jQuery("#hidden").find("input[name='t']").attr("value")
  );
}


// Init
$(document).ready(function () {
  renderProductos();
  renderCarrito();
});
