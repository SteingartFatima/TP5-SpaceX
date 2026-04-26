import { getLaunchById } from "../api/spacexApi.js";
import { formatDate } from "../utils/formatDate.js";

export async function DetailPage(id) {
  const app = document.getElementById("app");

  app.innerHTML = `
    <section class="container">
      <p class="loading">Cargando detalle...</p>
    </section>
  `;

  try {
    const launch = await getLaunchById(id);

    if (!launch) {
      throw new Error("No se encontró el lanzamiento.");
    }

    const image =
      launch.links?.patch?.small ||
      "https://placehold.co/300x300/111111/ff2d2d?text=SpaceX";

    const failures =
      launch.failures.length > 0
        ? launch.failures
            .map(
              (failure) => `
                <li>${failure.reason || "Falla sin descripción disponible"}</li>
              `
            )
            .join("")
        : "<li>No se registraron fallas.</li>";

    app.innerHTML = `
      <section class="container">
        <a href="#/" class="back-link">← Volver al inicio</a>

        <article class="detail-card">
          <img src="${image}" alt="Imagen de ${launch.name}" class="detail-image" />

          <div class="detail-content">
            <p class="detail-label">Detalle del lanzamiento</p>
            <h1>${launch.name}</h1>

            <div class="detail-item">
              <span>Número de vuelo</span>
              <p>${launch.flight_number}</p>
            </div>

            <div class="detail-item">
              <span>Fecha y hora de despegue</span>
              <p>${formatDate(launch.date_utc)}</p>
            </div>

            <div class="detail-item">
              <span>Detalle</span>
              <p>${launch.details || "No hay detalles disponibles."}</p>
            </div>

            <div class="detail-item">
              <span>Fallas</span>
              <ul>${failures}</ul>
            </div>
          </div>
        </article>
      </section>
    `;
  } catch (error) {
    app.innerHTML = `
      <section class="container">
        <a href="#/" class="back-link">← Volver al inicio</a>
        <p class="error">${error.message}</p>
      </section>
    `;
  }
}