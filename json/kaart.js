const plekNaam = "Moerbeke";
const coordinaten = [51.1744, 3.9378];

const kaart = L.map("kaart").setView(coordinaten, 10);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 20,
  attribution: "&copy; OpenStreetMap contributors"
}).addTo(kaart);

const eigenIcoon = L.icon({
  iconUrl: "images/logo.png",
  iconSize: [64, 64],
  iconAnchor: [32, 32],
  popupAnchor: [0, -32],
});

L.marker(coordinaten, {
  icon: eigenIcoon,
  alt: `Eigen logo op ${plekNaam}`,
  title: plekNaam,
})
  .addTo(kaart)
  .bindPopup(plekNaam);

L.rectangle(
  [
    [51.1695, 3.9280],
    [51.1795, 3.9480]
  ],
  {
    color: "#0284C7",
    weight: 2,
    fillColor: "#0284C7",
    fillOpacity: 0.2
  }
).addTo(kaart);