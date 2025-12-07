//// MAPBOX API FOR MAP

mapboxgl.accessToken = mapToken; 
const map = new mapboxgl.Map({
  container: "map", // container ID
  center: listing.geometry.coordinates, 
  zoom: 9, // starting zoom
});

// in mapbox = center = (lng , lat)


console.log(listing.geometry.coordinates);



// custom marker
const customMarkerElement = document.createElement('img');
customMarkerElement.className = 'custom-marker-image'; 
customMarkerElement.src= '/images/map-custom-marker.png'; // specific app icon here
customMarkerElement.style.width = '40px'; 
customMarkerElement.style.height = '60px'; 


// Create a default Marker and add it to the map. 

const marker = new mapboxgl.Marker({ 
    element: customMarkerElement,
    anchor: 'bottom' // Crucial for custom CSS shapes
})

  .setLngLat(listing.geometry.coordinates) 

  //popup
  .setPopup(
    new mapboxgl.Popup({ offset: 25 })
      .setHTML(
        `<h4>${listing.title}</h4><p>Exact Location will be provided after booking`
      )
      .setMaxWidth("300px")
  )

  .addTo(map);