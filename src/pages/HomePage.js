import { getLaunches } from "../api/spacexApi.js";
import { LaunchCard } from "../components/LaunchCard.js";

export async function HomePage() {
  const app = document.getElementById("app");

  app.innerHTML = `
    <section class="container">
      <div class="header">
        <h1 class="main-title">Lanzamientos espaciales</h1>
      </div>

      <p class="loading">Cargando lanzamientos...</p>
    </section>
  `;

  try {
    const launches = await getLaunches();

    app.innerHTML = `
      <section class="container">
        <div class="header">
          <h1 class="main-title">Lanzamientos espaciales</h1>
        </div>

        <div class="grid">
          ${launches.map((launch) => LaunchCard(launch)).join("")}
        </div>

        <footer class="signature">
            © FatimaSteingart
        </footer>
      </section>
    `;
  } catch (error) {
    app.innerHTML = `
      <section class="container">
        <p class="error">${error.message}</p>
      </section>
    `;
  }
}