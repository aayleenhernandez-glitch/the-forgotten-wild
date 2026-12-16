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

// continents
const land = svg.append("g");
d3.json(
    "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"
).then(function(world) {
    const countries = topojson.feature(
        world, world.objects.countries
    );

land.selectAll("path")
        .data(countries.features)
        .join("path")
        .attr("d", path)
        .attr("fill", "#ace8dc")
        .attr("stroke", "#85cfc8")
        .attr("stroke-width", 0.4);
}).catch(function(error) {
    console.error("World map failed to load:", error);
});

// draggable
function updateGlobe() {
    land.selectAll("path")
        .attr("d", path);
}

svg.call(
        d3.drag()
            .on("drag", function(event) {
                const rotation = projection.rotate();
                projection.rotate([
                    rotation[0] + event.dx * 0.4, 
                    Math.max(-90, Math.min(90, rotation [1] - event.dy * 0.4))
                ]);
                updateGlobe();
        })
);

