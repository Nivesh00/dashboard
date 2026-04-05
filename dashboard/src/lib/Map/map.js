import * as L from 'leaflet'

// const map = L.map('map', {
//     center: [51.505, -0.09],
//     zoom: 13
// })

// Basemaps
const baseMaps = {
    "OpenStreetMap": L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap'
    }),
    "<span style='color: red'>OpenStreetMap.HOT</span>": L.tileLayer('https://{s}.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '© OpenStreetMap contributors, Tiles style by Humanitarian OpenStreetMap Team hosted by OpenStreetMap France'
    }),
}

// Markers
const testMarker = L.marker([51.5, -0.09])

// Circle
const testCircle = L.circle([51.508, -0.11], {
    color: 'red',
    fillColor: '#f03',
    fillOpacity: 0.5,
    radius: 500
})

// Setup
function setupMap(){
    const map = L.map('map', {
        center: [51.505, -0.09],
        zoomControl: false,
        zoom: 13,
    })

    // Set zoom control in topright corner
    L.control.zoom({
        position: 'topright'
    }).addTo(map)

    const layerControl = L.control.layers(baseMaps).addTo(map);

    return map
}

export {setupMap}