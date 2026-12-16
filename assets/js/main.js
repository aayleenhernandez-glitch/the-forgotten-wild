// main.js

const svg = d3.select("#globe");
const width = 600;
const height = 600;
const radius = 280;

// world

const projection = d3.geoOrthographic()
    .scale(radius)
    .translate([width / 2, height / 2])
    .rotate([-110, -20])
    .clipAngle(90);

// shapes
const path = d3.geoPath(projection);

// sphere
const defs = svg.append("defs");
const oceanGradient = defs.append("radialGradient")
    .attr("id", "oceanGradient")
    .attr("cx", "35%")
    .attr("cy", "30%");

oceanGradient.append("stop")
    .attr("offset", "0%")
    .attr("stop-color", "#159b9e");

oceanGradient.append("stop")
    .attr("offset", "100%")
    .attr("stop-color", "#005461");

svg.append("circle")
    .attr("cx", 300)
    .attr("cy", 300)
    .attr("r", radius)
    .attr("fill", "url(#oceanGradient)");

