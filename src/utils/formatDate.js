export function formatDate(dateUTC) {
  const date = new Date(dateUTC);

  return date.toLocaleString("es-AR", {
    dateStyle: "short",
    timeStyle: "short",
  });
}