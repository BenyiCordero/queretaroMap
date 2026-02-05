var map = L.map('map', {
    center: [20.59209, -100.39601],
    zoom : 15,
    minZoom : 10,
    zoomControl: false
}); 

var osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
        
var cartoDB = L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png', {
    attribution: 'CARTO'
    });
        
var satelite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{
    attribution: '© Esri, Maxar, Earthstar Geographics'
    });

 
var baseLayers = {
    'Open Street Map' : osm,
    'CartoDB Voyager' : cartoDB,
    'Satelite': satelite
};

var museoIcono = L.icon({
    iconUrl: 'img/museoIcon.png',
    iconSize: [30,30]
});

var teatroIcono = L.icon({
    iconUrl: 'img/teatroIcon.png',
    iconSize: [30,30]
});

var jardinIcono = L.icon({
    iconUrl: 'img/jardinIcon.png',
    iconSize: [30,30]
});

var arqueologicaIcono = L.icon({
    iconUrl: 'img/arqueologicaIcon.png',
    iconSize: [30,30]
});

var centroHistoricoIcono = L.icon({
    iconUrl: 'img/centroHistoricoIcon.png',
    iconSize: [30,30]
});

var plazaIcono = L.icon({
    iconUrl: 'img/plazaIcon.png',
    iconSize: [30,30]
});

var puebloMagicoIcono = L.icon({
    iconUrl: 'img/puebloMagicoIcon.png',
    iconSize: [30,30]
});

var museos = L.layerGroup([
    L.marker([20.59251, -100.39138], {
        icon: museoIcono 
    }).bindTooltip('Museo Regional de Querétaro', { permanent: false, direction: 'top' }),
    L.marker([20.59112, -100.39343], {
        icon: museoIcono
    }).bindTooltip('Museo de Arte de Querétaro', { permanent: false, direction: 'top' }),
    L.marker([20.60093, -100.39685], {
        icon: museoIcono
    }).bindTooltip('Museo del Ferrocarril de Querétaro', { permanent: false, direction: 'top' }),
    L.marker([20.59128, -100.39561], {
        icon: museoIcono
    }).bindTooltip('Museo del Calendario', { permanent: false, direction: 'top' })
]).addTo(map);

var monumentos = L.layerGroup([
    L.marker([20.59427, -100.39290], {
        icon: teatroIcono 
    }).bindTooltip('Teatro de la Republica', { permanent: false, direction: 'top' }),
    L.marker([20.59200, -100.39512], {
        icon: jardinIcono
    }).bindTooltip('Jardín Guerrero', { permanent: false, direction: 'top' }),
    L.marker([20.59221, -100.37927], {
        icon: jardinIcono
    }).bindTooltip('Acueducto de Querétaro', { permanent: false, direction: 'top' })
]).addTo(map);

var arqueologicas = L.layerGroup([
    L.marker([20.55122, -100.43986], {
        icon: arqueologicaIcono
    }).bindTooltip('Zona Arqueológica el Cerrito', { permanent: false, direction: 'top' }),
    L.marker([20.92584, -99.56467], {
        icon: arqueologicaIcono
    }).bindTooltip('Zona Arqueológica las Ranas', { permanent: false, direction: 'top' })
]).addTo(map);

var plazas = L.layerGroup([
    L.marker([20.59654, -100.38659], {
        icon: centroHistoricoIcono 
    }).bindTooltip('Centro Histórico de Santiago de Querétaro', { permanent: false, direction: 'top' }),
    L.marker([20.59301, -100.38970], {
        icon: plazaIcono
    }).bindTooltip('Plaza de Armas', { permanent: false, direction: 'top' })
]).addTo(map);

var pueblosMagicos = L.layerGroup([
    L.marker([20.74129, -99.94063], {
        icon: puebloMagicoIcono 
    }).bindTooltip('Pueblo Mágico de Bernal', { permanent: false, direction: 'top' })
]).addTo(map);

var poligono1 = L.polygon([
   [20.59325, -100.38995], 
   [20.59338, -100.38962],
   [20.59286, -100.38935], 
   [20.59268, -100.38968]  
], {
   color: 'red',
   fillOpacity: 0.3
}).addTo(map);

var poligonoTeatroRepublica = L.polygon([
   [20.59443, -100.39295], 
   [20.59450, -100.39267], 
   [20.59420, -100.39255], 
   [20.59415, -100.39287]  
], {
   color: 'purple',
   weight: 2,
   fillOpacity: 0.35
}).addTo(map);


var overLayMaps = {
  'Museos': museos,
  'Monumentos': monumentos,
  'Zonas Arqueológicas': arqueologicas,
  'Plazas': plazas,
  'Pueblos Mágicos': pueblosMagicos
};

L.control.layers(baseLayers, overLayMaps, {
    collapsed: true,
    position: 'topright'
}).addTo(map);

L.control.scale({
    maxWidth : 200,
    metric: true,
    imperial: false,
    position: 'bottomleft'
}).addTo(map);

L.control.zoom({
    position: 'bottomright',
    zoomInText: '+',
    zoomOutText : '-',
    zoomInTitle: 'Acercarse',
    zoomOutTitle: 'Alejarse'
}).addTo(map);