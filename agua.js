function calcularAgua() {
  let personas = parseFloat(document.getElementById("personas").value);
  let litros = parseFloat(document.getElementById("litros").value);

  if (isNaN(personas) || isNaN(litros) || personas <= 0 || litros <= 0) {
    alert("Por favor ingrese valores válidos.");
    return;
  }

  let diario = personas * litros;
  let semanal = diario * 7;
  let mensual = diario * 30;

  let recomendacion = "";
  if (litros > 150) {
    recomendacion = "El consumo por persona es elevado. Intente reducir el tiempo en la ducha y reparar fugas.";
  } else {
    recomendacion = "¡Excelente! El consumo de agua está dentro de los rangos eficientes.";
  }

  let divRes = document.getElementById("resultado");
  divRes.style.display = "block";
  divRes.innerHTML = `
    <p><strong>Consumo diario total:</strong> ${diario.toFixed(2)} litros</p>
    <p><strong>Consumo semanal:</strong> ${semanal.toFixed(2)} litros</p>
    <p><strong>Consumo mensual:</strong> ${mensual.toFixed(2)} litros</p>
    <p><strong>Recomendación:</strong> ${recomendacion}</p>
  `;
}
