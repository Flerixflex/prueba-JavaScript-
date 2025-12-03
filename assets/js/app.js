const btn = document.getElementById("btnConvertir");
const resultado = document.getElementById("resultado");
const errorMsg = document.getElementById("error");
const ctx = document.getElementById("grafico");

let grafico = null; // para destruir y actualizar

btn.addEventListener("click", async () => {

  const monto = Number(document.getElementById("monto").value);
  const moneda = document.getElementById("moneda").value;

  resultado.textContent = "";
  errorMsg.textContent = "";

  if (!monto || !moneda) {
    errorMsg.textContent = "Debe ingresar un monto y seleccionar una moneda.";
    return;
  }

  try {
    // 1. Obtener datos API
    const res = await fetch(`https://mindicador.cl/api/${moneda}`);
    if (!res.ok) throw new Error("Error consultando API");

    const data = await res.json();

    // 2. Calcular conversión
    const valorHoy = data.serie[0].valor;
    const totalConvertido = (monto / valorHoy).toFixed(2);

    resultado.textContent = `Resultado: ${totalConvertido} ${moneda}`;

    // 3. Tomar últimos 10 días
    const ultimos10 = data.serie.slice(0, 10).reverse();

    const labels = ultimos10.map(d => d.fecha.substring(0, 10));
    const valores = ultimos10.map(d => d.valor);

    // 4. Renderizar gráfico
    if (grafico) grafico.destroy();

    grafico = new Chart(ctx, {
      type: "line",
      data: {
        labels: labels,
        datasets: [{
          label: `Historial últimos 10 días (${moneda})`,
          data: valores
        }]
      }
    });

  } catch (error) {
    console.log(error);
    errorMsg.textContent = "No fue posible obtener los datos. Intente más tarde.";
  }

});
