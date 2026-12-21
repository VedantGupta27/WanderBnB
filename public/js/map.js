//// MAPBOX API FOR MAP

mapboxgl.accessToken = mapToken;
const map = new mapboxgl.Map({
  container: "map", // container ID
  style: "mapbox://styles/mapbox/streets-v12", // NEW: fixes the blank map
  center: listing.geometry.coordinates, // [lng, lat]
  zoom: 9, // starting zoom
});

// custom marker
const customMarkerElement = document.createElement("img");
customMarkerElement.className = "custom-marker-image";
customMarkerElement.src = "/images/map-custom-marker.png";
customMarkerElement.style.width = "40px";
customMarkerElement.style.height = "60px";

const marker = new mapboxgl.Marker({
  element: customMarkerElement,
  anchor: "bottom",
})
  .setLngLat(listing.geometry.coordinates)
  .setPopup(
    new mapboxgl.Popup({ offset: 25 })
      .setHTML(
        `<h4>${listing.title}</h4><p>Exact Location will be provided after booking</p>`
      )
      .setMaxWidth("300px")
  )
  .addTo(map);