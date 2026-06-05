// Obtener y mostrar todos los gastos
async function obtenerGastos() {
  const res = await fetch('/gastos');
  const gastos = await res.json();

  const tbody = document.getElementById('tablaGastos');
  tbody.innerHTML = '';

  let total = 0;

  gastos.forEach(g => {
    total += g.monto;
tbody.innerHTML += `
  <tr>
    <td>${g.id}</td>
    <td>${g.descripcion}</td>
    <td>$${g.monto.toLocaleString()}</td>
    <td>${g.categoria}</td>
    <td>
      <button class="btn-actualizar"
        onclick="cargarGasto(${g.id}, '${g.descripcion}', ${g.monto}, '${g.categoria}')">
        Editar
      </button>

      <button class="btn-eliminar"
        onclick="eliminarGasto(${g.id})">
        Eliminar
      </button>
    </td>
  </tr>
`;
  });

  document.getElementById('totalGastado').textContent = `$${total.toLocaleString()}`;
}

// Crear un nuevo gasto
async function crearGasto() {
  const descripcion = document.getElementById('inputDescripcion').value;
  const monto = document.getElementById('inputMonto').value;
  const categoria = document.getElementById('inputCategoria').value;

  if (!descripcion || !monto || !categoria) {
    alert('Todos los campos son obligatorios');
    return;
  }

  const res = await fetch('/gastos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ descripcion, monto, categoria })
  });

  const nuevo = await res.json();

  if (res.status === 400) {
    alert(nuevo.mensaje);
    return;
  }

  alert(`Gasto agregado: ${nuevo.descripcion}`);
  limpiarFormulario();
  obtenerGastos();
}

// Actualizar un gasto
async function actualizarGasto() {
  const id = document.getElementById('inputActualizarId').value;
  const descripcion = document.getElementById('inputActualizarDescripcion').value;
  const monto = document.getElementById('inputActualizarMonto').value;
  const categoria = document.getElementById('inputActualizarCategoria').value;

  if (!id || !descripcion || !monto || !categoria) {
    return res.status(400).json({mensaje: 'Todos los campos son obligatorios'});
  }

  const res = await fetch(`/gastos/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      descripcion,
      monto,
      categoria
    })
  });

  const data = await res.json();

  if (!res.ok) {
    alert(data.mensaje);
    return;
  }

  alert('Gasto actualizado correctamente');

  limpiarFormularioActualizar();
  obtenerGastos();
}

// Eliminar un gasto
async function eliminarGasto(id) {
  const confirmar = confirm('¿Estás seguro de eliminar este gasto?');
  if (!confirmar) return;

  const res = await fetch(`/gastos/${id}`, {
    method: 'DELETE'
  });

  const data = await res.json();
  alert(data.mensaje);
  obtenerGastos();
}

// Buscar gasto por ID
async function buscarGasto() {
  const id = document.getElementById('inputId').value;

  if (!id) {
    alert('Ingresa un ID');
    return;
  }

  const res = await fetch(`/gastos/${id}`);
  const data = await res.json();
  const div = document.getElementById('resultadoBusqueda');

  if (res.status === 404) {
    div.innerHTML = `<p class="error">Gasto no encontrado</p>`;
  } else {
    div.innerHTML = `
      <p><strong>ID:</strong> ${data.id}</p>
      <p><strong>Descripción:</strong> ${data.descripcion}</p>
      <p><strong>Monto:</strong> $${data.monto.toLocaleString()}</p>
      <p><strong>Categoría:</strong> ${data.categoria}</p>
    `;
  }
}

// Limpiar formulario
function limpiarFormulario() {
  document.getElementById('inputDescripcion').value = '';
  document.getElementById('inputMonto').value = '';
  document.getElementById('inputCategoria').value = '';
}

function limpiarFormularioActualizar() {
  document.getElementById('inputActualizarId').value = '';
  document.getElementById('inputActualizarDescripcion').value = '';
  document.getElementById('inputActualizarMonto').value = '';
  document.getElementById('inputActualizarCategoria').value = '';
}

function cargarGasto(id, descripcion, monto, categoria) {
  document.getElementById('inputActualizarId').value = id;
  document.getElementById('inputActualizarDescripcion').value = descripcion;
  document.getElementById('inputActualizarMonto').value = monto;
  document.getElementById('inputActualizarCategoria').value = categoria;

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// Cargar gastos al abrir la página
obtenerGastos();