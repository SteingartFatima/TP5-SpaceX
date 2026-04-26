const API_URL = "https://api.spacexdata.com/v5/launches";

export async function getLaunches() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("No se pudieron obtener los lanzamientos.");
  }

  return response.json();
}

export async function getLaunchById(id) {
  const launches = await getLaunches();
  return launches.find((launch) => launch.id === id);
}