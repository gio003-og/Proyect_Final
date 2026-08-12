function simularReforestacion() {
  let numVoluntarios = parseInt(document.getElementById("voluntarios").value);
  let arbolesPorVoluntario = parseInt(document.getElementById("arboles").value);

  if (isNaN(numVoluntarios) || isNaN(arbolesPorVoluntario) || numVoluntarios <= 0 || arbolesPorVoluntario <= 0) {
    alert("Por favor ingrese valores numéricos válidos.");
    return;
  }

  let totalArboles = 0;
  let contador = 0;
  let listaHTML = "<ul>";

  for (let i = 1; i <= numVoluntarios; i++) {
    totalArboles += arbolesPorVoluntario;
    contador++;
    listaHTML += `<li>Voluntario ${i} sembró ${arbolesPorVoluntario} árboles</li>`;
  }

  listaHTML += "</ul>";

  let promedio = totalArboles / contador;

  let divRes = document.getElementById("resultado");
  divRes.style.display = "block";
  divRes.innerHTML = `
    <h3>Detalle de la jornada:</h3>
    ${listaHTML}
    <br>
    <p><strong>Total de árboles sembrados:</strong> ${totalArboles}</p>
    <p><strong>Promedio por voluntario:</strong> ${promedio.toFixed(2)}</p>
    <p><strong>Mensaje ecológico:</strong> ¡Gracias por ayudar a reforestar Guatemala! Cada árbol cuenta para combatir el cambio climático.</p>
  `;
}