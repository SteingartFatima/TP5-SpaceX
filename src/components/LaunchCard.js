export function LaunchCard(launch) {
  const image =
  launch.links?.patch?.small || "https://placehold.co/300x300/111111/ff2d2d?text=SpaceX";

  return `
    <article class="card">
      <a href="#/launch/${launch.id}">
        <img 
          src="${image}" 
          alt="Imagen de ${launch.name}" 
          class="card-image"
        />
      </a>

      <div class="card-content">
        <h2>${launch.name}</h2>
      </div>
    </article>
  `;
}