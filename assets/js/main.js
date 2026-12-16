// main.js

const svg = d3.select(#globe);
const width = 600;
const height = 600;
const radius = 280;

// world

const projection = d3.geo0rthographic()
    .scale(radius)
    .translate([width / 2, height / 2])
    .rotate([-110, -20]);
    .clipAngle(90);

// shapes
const path = d3.geoPath(projection);