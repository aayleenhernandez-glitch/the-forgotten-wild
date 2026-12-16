// vaquta.js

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
        updateAnimals();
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

// animal info
const animals = [
    {
        name: "Vaquita",
        image: "./assets/img/Vaquita icon.png",
        status: "Critically Endangered",
        location: "Gulf of california, Mexico",
        coordinates: [-114.7, 31],
        description: "The vaquita is a small marine mammal found only in Mexico's northern Gulf of California. Illegal fishing nets trap vaquitas underwater, preventing them from reaching the surface to breathe. Protecting their habitat and supporting sustainable fishing practices can help prevent their extinction.",
        link: "./vaquita.html"
    },
    {
        name: "Black Rhino",
        image: "./assets/img/Blck rhino icon.png",
        status: "Critically Endangered",
        location: "Namibia, Africa",
        coordinates: [14, -20],
        description: "Black rhinos are threatened by illegal poaching for their horns and the destruction of their natural habitats. Human demand for wildlife products continues to endanger their survival. Supporting wildlife conservation and anti-poaching programs can help protect them.",
        link: "./black rhino.html"
    },
    {
        name: "Sumatran Tiger",
        image: "./assets/img/Sumatran tiger icon.png",
        status: "Critically Endangered",
        location: "Sumatra, Indonesia",
        coordinates: [101, -1],
        description: "The Sumatran tiger lives in the forests of Indonesia. Deforestation, agricultural expansion and illegal hunting have reduced its natural habitat. Supporting responsible agricultural practices and forest conservation can help protect the remaining population.",
        link: "./sumatran tiger.html"
    }
];

// animal pins
const pins = svg.append("g")
    .selectAll("g")
    .data(animals)
    .join("g")
    .attr("class", "animal-pin")
    .attr("role", "button")
    .attr("tabindex", 0)
    .attr("aria-label", d => d.name);

// shape of pins
pins.append("path")
    .attr("class", "pin-shape")
    .attr("d", "M 0 0 " + "C -5 -12 -30 -32 -30 -52 " + "A 30 30 0 1 1 30 -52 " + "C 30 -32 5 -12 0 0 Z");

pins.append("circle")
    .attr("class", "pin-dot")
    .attr("cx", 0)
    .attr("cy", 0)
    .attr("r", 4);

// movement with globe
function updateAnimals() {
    const center = projection.invert([300, 300]);
    pins.attr("transform", function(d) {
        const position = projection(d.coordinates);
       return `translate(${position[0]}, ${position[1]})`;
    });

pins.attr("display", function(d) {
    const distance = d3.geoDistance(
        d.coordinates,
        center
    );
    if (distance < Math.PI / 2) {
        return null;
    } else {
        return "none";
    }
});
}
updateAnimals(); 

// clicking on pins
pins.on("click", function(event, d) {
    document.getElementById("animal-name")
    .textContent = d.name;
    document.getElementById("animal-location")
    .textContent = d.location;
    document.getElementById("animal-status")
    .textContent = "Critically Endangered";
    document.getElementById("animal-description")
    .textContent = d.description;
const button = document.getElementById("help-button");
    button.href = d.link;
    button.hidden = false;
if (d.name === "Vaquita") {
    button.textContent = "Experience My Story";
    button.target = "_self";
} else {
    button.textContent = "How to Help";
    button.target = "_blank";
}
    document.getElementById("animal-info")
    .scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });
});

// animal icons
pins.append("image")
    .attr("href", d => d.image)
    .attr("x", -24)
    .attr("y", -76)
    .attr("width", 48)
    .attr("height", 48)
    .attr("preserveAspectRatio", "xMidYMid meet")
    .attr("pointer-events", "none");