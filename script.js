// =========================
// DARK AND LIGHT MODE
// =========================

const themeButton = document.getElementById("theme-toggle");

// Retrieve the previously selected theme.

const savedTheme = localStorage.getItem("theme");

// Apply the saved theme when the page loads.

if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

}

// Update the theme button.

function updateThemeButton() {

    if (themeButton) {

        if (document.body.classList.contains("dark-mode")) {

            themeButton.textContent = "☀";

            themeButton.setAttribute(
                "aria-label",
                "Switch to light mode"
            );

        } else {

            themeButton.textContent = "☾";

            themeButton.setAttribute(
                "aria-label",
                "Switch to dark mode"
            );

        }

    }

}

// Apply the correct button icon when the page loads.

updateThemeButton();

// Change and save the theme when the button is clicked.

if (themeButton) {

    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {

            localStorage.setItem("theme", "dark");

        } else {

            localStorage.setItem("theme", "light");

        }

        updateThemeButton();

    });

}
// =========================
// MOBILE NAVIGATION MENU
// =========================

const menuButton = document.getElementById("menu-toggle");

const navLinks = document.getElementById("nav-links");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", function () {

        navLinks.classList.toggle("show");

        if (navLinks.classList.contains("show")) {

            menuButton.textContent = "✕";

            menuButton.setAttribute(
                "aria-label",
                "Close navigation"
            );

            menuButton.setAttribute(
                "aria-expanded",
                "true"
            );

        } else {

            menuButton.textContent = "☰";

            menuButton.setAttribute(
                "aria-label",
                "Open navigation"
            );

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

}


// =========================
// GLOBAL DESTINATION DATABASE
// =========================

// Each destination contains:
// 1. Destination name
// 2. Continent
// 3. Local currency
// 4. Travel style
// 5. Short description

const worldDestinations = [

    // =====================
    // ASIA - 14 DESTINATIONS
    // =====================

    {
        name: "Bhutan",
        region: "Asia",
        currency: "BTN",
        style: "Culture & Nature",
        description: "Discover peaceful Himalayan monasteries, mountain valleys and traditional Bhutanese culture."
    },

    {
        name: "Vietnam",
        region: "Asia",
        currency: "VND",
        style: "Culture & Food",
        description: "Explore lantern-lit towns, limestone bays, rice terraces and delicious street food."
    },

    {
        name: "Cambodia",
        region: "Asia",
        currency: "KHR",
        style: "History & Culture",
        description: "Discover ancient temples, traditional villages and the magnificent Angkor complex."
    },

    {
        name: "Indonesia",
        region: "Asia",
        currency: "IDR",
        style: "Islands & Adventure",
        description: "Explore volcanic islands, tropical forests, beautiful beaches and diverse local cultures."
    },

    {
        name: "Kyrgyzstan",
        region: "Asia",
        currency: "KGS",
        style: "Adventure & Nature",
        description: "Discover alpine lakes, mountain pastures and traditional nomadic lifestyles."
    },

    {
        name: "Jordan",
        region: "Asia",
        currency: "JOD",
        style: "History & Desert",
        description: "Explore the ancient city of Petra and the extraordinary desert landscapes of Wadi Rum."
    },

    {
        name: "Sri Lanka",
        region: "Asia",
        currency: "LKR",
        style: "Nature & Culture",
        description: "Discover tea plantations, scenic train journeys, historic cities and tropical beaches."
    },

    {
        name: "Nepal",
        region: "Asia",
        currency: "NPR",
        style: "Adventure & Mountains",
        description: "Explore Himalayan trekking trails, historic towns and breathtaking mountain scenery."
    },

    {
        name: "South Korea",
        region: "Asia",
        currency: "KRW",
        style: "Culture & Food",
        description: "Discover historic palaces, vibrant cities, mountain parks and Korean cuisine."
    },

    {
        name: "Uzbekistan",
        region: "Asia",
        currency: "UZS",
        style: "History & Architecture",
        description: "Journey through ancient Silk Road cities and discover spectacular Islamic architecture."
    },

    {
        name: "Malaysia",
        region: "Asia",
        currency: "MYR",
        style: "Wildlife & Food",
        description: "Explore tropical rainforests, multicultural cities and diverse culinary traditions."
    },

    {
        name: "Oman",
        region: "Asia",
        currency: "OMR",
        style: "Desert & Culture",
        description: "Discover dramatic mountains, desert landscapes, coastal towns and hidden wadis."
    },

    {
        name: "Laos",
        region: "Asia",
        currency: "LAK",
        style: "Nature & Culture",
        description: "Explore turquoise waterfalls, peaceful riverside temples and traditional villages."
    },

    {
        name: "Philippines",
        region: "Asia",
        currency: "PHP",
        style: "Islands & Beaches",
        description: "Discover tropical islands, limestone cliffs, coral reefs and turquoise lagoons."
    },


    // =======================
    // EUROPE - 12 DESTINATIONS
    // =======================

    {
        name: "Finland",
        region: "Europe",
        currency: "EUR",
        style: "Nature & Winter",
        description: "Explore peaceful forests, thousands of lakes and magical Arctic landscapes."
    },

    {
        name: "Slovenia",
        region: "Europe",
        currency: "EUR",
        style: "Nature & Relaxation",
        description: "Discover emerald lakes, alpine villages, underground caves and beautiful forests."
    },

    {
        name: "Portugal",
        region: "Europe",
        currency: "EUR",
        style: "Culture & Beaches",
        description: "Explore historic cities, coastal villages and dramatic Atlantic landscapes."
    },

    {
        name: "Albania",
        region: "Europe",
        currency: "ALL",
        style: "Beaches & Adventure",
        description: "Discover mountain villages, historic towns and the beautiful Albanian Riviera."
    },

    {
        name: "Switzerland",
        region: "Europe",
        currency: "CHF",
        style: "Mountains & Nature",
        description: "Explore scenic alpine railways, peaceful lakes and spectacular mountain peaks."
    },

    {
        name: "Ireland",
        region: "Europe",
        currency: "EUR",
        style: "Nature & Culture",
        description: "Discover rugged coastal cliffs, green countryside and historic Irish villages."
    },

    {
        name: "Croatia",
        region: "Europe",
        currency: "EUR",
        style: "Coast & History",
        description: "Explore Adriatic islands, medieval towns and beautiful national parks."
    },

    {
        name: "Italy",
        region: "Europe",
        currency: "EUR",
        style: "Food & Culture",
        description: "Discover historic cities, countryside villages, regional cuisine and artistic heritage."
    },

    {
        name: "Greece",
        region: "Europe",
        currency: "EUR",
        style: "History & Islands",
        description: "Explore ancient archaeological sites, island villages and Mediterranean coastlines."
    },

    {
        name: "Austria",
        region: "Europe",
        currency: "EUR",
        style: "Mountains & Culture",
        description: "Discover alpine towns, scenic mountain landscapes and classical musical heritage."
    },

    {
        name: "Estonia",
        region: "Europe",
        currency: "EUR",
        style: "Culture & Nature",
        description: "Explore medieval streets, Baltic forests and peaceful coastal landscapes."
    },

    {
        name: "Montenegro",
        region: "Europe",
        currency: "EUR",
        style: "Nature & Coast",
        description: "Discover mountain national parks, historic towns and the spectacular Bay of Kotor."
    },


    // =======================
    // AFRICA - 11 DESTINATIONS
    // =======================

    {
        name: "Madagascar",
        region: "Africa",
        currency: "MGA",
        style: "Wildlife & Nature",
        description: "Discover unique wildlife, extraordinary baobab trees and diverse natural landscapes."
    },

    {
        name: "Kenya",
        region: "Africa",
        currency: "KES",
        style: "Wildlife & Adventure",
        description: "Explore vast savannahs, remarkable wildlife and beautiful African landscapes."
    },

    {
        name: "Tanzania",
        region: "Africa",
        currency: "TZS",
        style: "Wildlife & Beaches",
        description: "Discover the Serengeti, Mount Kilimanjaro and the tropical shores of Zanzibar."
    },

    {
        name: "Morocco",
        region: "Africa",
        currency: "MAD",
        style: "Culture & Desert",
        description: "Wander through colourful markets, historic cities and the landscapes of the Sahara."
    },

    {
        name: "South Africa",
        region: "Africa",
        currency: "ZAR",
        style: "Wildlife & Road Trips",
        description: "Explore scenic coastal roads, national parks, mountains and vibrant cities."
    },

    {
        name: "Rwanda",
        region: "Africa",
        currency: "RWF",
        style: "Wildlife & Nature",
        description: "Discover green hills, tropical forests and remarkable wildlife experiences."
    },

    {
        name: "Uganda",
        region: "Africa",
        currency: "UGX",
        style: "Wildlife & Adventure",
        description: "Explore tropical forests, beautiful lakes and diverse wildlife habitats."
    },

    {
        name: "Egypt",
        region: "Africa",
        currency: "EGP",
        style: "History & Culture",
        description: "Discover ancient pyramids, magnificent temples and landscapes along the Nile."
    },

    {
        name: "Mauritius",
        region: "Africa",
        currency: "MUR",
        style: "Beaches & Relaxation",
        description: "Explore coral reefs, tropical mountains and beautiful Indian Ocean beaches."
    },

    {
        name: "Seychelles",
        region: "Africa",
        currency: "SCR",
        style: "Islands & Luxury",
        description: "Discover granite coastlines, tropical islands and crystal-clear waters."
    },

    {
        name: "Zambia",
        region: "Africa",
        currency: "ZMW",
        style: "Adventure & Wildlife",
        description: "Explore river landscapes, national parks and the magnificent Victoria Falls."
    },


    // ==============================
    // NORTH AMERICA - 8 DESTINATIONS
    // ==============================

    {
        name: "Canada",
        region: "North America",
        currency: "CAD",
        style: "Nature & Adventure",
        description: "Explore turquoise lakes, national parks and the spectacular Canadian Rockies."
    },

    {
        name: "United States",
        region: "North America",
        currency: "USD",
        style: "Road Trips & Nature",
        description: "Discover dramatic national parks, diverse cities and unforgettable scenic road trips."
    },

    {
        name: "Mexico",
        region: "North America",
        currency: "MXN",
        style: "Culture & Food",
        description: "Explore historic towns, ancient ruins, colourful markets and regional cuisine."
    },

    {
        name: "Costa Rica",
        region: "North America",
        currency: "CRC",
        style: "Wildlife & Nature",
        description: "Discover tropical rainforests, active volcanoes and extraordinary wildlife."
    },

    {
        name: "Belize",
        region: "North America",
        currency: "BZD",
        style: "Reefs & History",
        description: "Explore spectacular coral reefs, tropical forests and ancient Maya heritage."
    },

    {
        name: "Guatemala",
        region: "North America",
        currency: "GTQ",
        style: "Culture & Adventure",
        description: "Discover volcanic lakes, colourful historic towns and traditional cultures."
    },

    {
        name: "Panama",
        region: "North America",
        currency: "PAB / USD",
        style: "Nature & Culture",
        description: "Explore tropical forests, beautiful coastal islands and historic neighbourhoods."
    },

    {
        name: "Jamaica",
        region: "North America",
        currency: "JMD",
        style: "Music & Beaches",
        description: "Discover beautiful waterfalls, Caribbean beaches and vibrant musical traditions."
    },


    // ==============================
    // SOUTH AMERICA - 8 DESTINATIONS
    // ==============================

    {
        name: "Peru",
        region: "South America",
        currency: "PEN",
        style: "History & Adventure",
        description: "Explore ancient Incan heritage, Machu Picchu and dramatic Andean landscapes."
    },

    {
        name: "Brazil",
        region: "South America",
        currency: "BRL",
        style: "Nature & Culture",
        description: "Discover tropical rainforests, vibrant cities and spectacular natural wonders."
    },

    {
        name: "Argentina",
        region: "South America",
        currency: "ARS",
        style: "Nature & Culture",
        description: "Explore the wilderness of Patagonia, mountain scenery and regional food traditions."
    },

    {
        name: "Chile",
        region: "South America",
        currency: "CLP",
        style: "Adventure & Nature",
        description: "Journey through the Atacama Desert and the extraordinary landscapes of Patagonia."
    },

    {
        name: "Bolivia",
        region: "South America",
        currency: "BOB",
        style: "Adventure & Nature",
        description: "Explore vast salt flats, colourful lagoons and high-altitude mountain landscapes."
    },

    {
        name: "Ecuador",
        region: "South America",
        currency: "USD",
        style: "Wildlife & Nature",
        description: "Discover Andean towns, tropical forests and the unique wildlife of the Galapagos Islands."
    },

    {
        name: "Colombia",
        region: "South America",
        currency: "COP",
        style: "Culture & Nature",
        description: "Explore coffee-growing regions, colourful towns and beautiful Caribbean coastlines."
    },

    {
        name: "Uruguay",
        region: "South America",
        currency: "UYU",
        style: "Coast & Relaxation",
        description: "Discover peaceful coastal towns, beautiful beaches and scenic countryside."
    },


    // =======================
    // OCEANIA - 7 DESTINATIONS
    // =======================

    {
        name: "Australia",
        region: "Oceania",
        currency: "AUD",
        style: "Nature & Road Trips",
        description: "Explore spectacular reefs, vast deserts, coastal routes and unique wildlife."
    },

    {
        name: "New Zealand",
        region: "Oceania",
        currency: "NZD",
        style: "Nature & Adventure",
        description: "Discover breathtaking fjords, mountain landscapes and unforgettable road trips."
    },

    {
        name: "Fiji",
        region: "Oceania",
        currency: "FJD",
        style: "Islands & Relaxation",
        description: "Escape to tropical islands, beautiful coral reefs and crystal-clear turquoise waters."
    },

    {
        name: "French Polynesia",
        region: "Oceania",
        currency: "XPF",
        style: "Islands & Luxury",
        description: "Discover turquoise lagoons, volcanic islands and peaceful tropical escapes."
    },

    {
        name: "Samoa",
        region: "Oceania",
        currency: "WST",
        style: "Culture & Beaches",
        description: "Explore tropical waterfalls, beautiful beaches and traditional island cultures."
    },

    {
        name: "Vanuatu",
        region: "Oceania",
        currency: "VUV",
        style: "Adventure & Culture",
        description: "Discover volcanic landscapes, tropical islands and unique local traditions."
    },

    {
        name: "Palau",
        region: "Oceania",
        currency: "USD",
        style: "Marine Nature & Adventure",
        description: "Explore tropical islands, extraordinary coral reefs and diverse marine ecosystems."
    }

];


// =========================
// SELECTING HTML ELEMENTS
// =========================

const regionSelect = document.getElementById("region-select");

const surpriseButton = document.getElementById("surprise-button");

const surpriseResult = document.getElementById("surprise-result");


// =========================
// VARIABLES FOR THE GENERATOR
// =========================

// Stores destinations that have not yet been discovered.

let remainingDestinations = [];


// Stores the most recently displayed destination.

let lastDestination = null;


// Stores the total number of destinations
// available in the selected region.

let totalDestinations = 0;


// =========================
// RESET DESTINATION COLLECTION
// =========================

function resetDestinations() {

    remainingDestinations = [];

    const selectedRegion = regionSelect.value;

    for (let i = 0; i < worldDestinations.length; i++) {

        if (
            selectedRegion === "Anywhere" ||
            worldDestinations[i].region === selectedRegion
        ) {

            remainingDestinations.push(worldDestinations[i]);

        }

    }

    totalDestinations = remainingDestinations.length;

}


// =========================
// DISPLAY A RANDOM DESTINATION
// =========================

function showRandomDestination() {

    // If all destinations have been explored,
    // begin a new cycle.

    if (remainingDestinations.length === 0) {

        resetDestinations();

    }


    // Generate a random position in the array.

    let randomIndex = Math.floor(
        Math.random() * remainingDestinations.length
    );


    // Avoid repeating the last destination
    // when a new cycle begins.

    if (
        remainingDestinations.length > 1 &&
        remainingDestinations[randomIndex] === lastDestination
    ) {

        randomIndex =
            (randomIndex + 1) % remainingDestinations.length;

    }


    // Select the destination.

    const destination = remainingDestinations[randomIndex];


    // Remove it from the remaining collection
    // so that it cannot appear again in this cycle.

    remainingDestinations.splice(randomIndex, 1);


    // Store the last displayed destination.

    lastDestination = destination;


    // Calculate how many destinations have been discovered.

    const discoveredCount =
        totalDestinations - remainingDestinations.length;


    // Calculate the progress percentage.

    const progress =
        (discoveredCount / totalDestinations) * 100;


    // Display the destination information.

    surpriseResult.innerHTML =

        '<div class="globe-icon">✦</div>' +

        '<p class="result-meta">' +
            destination.region +
        '</p>' +

        '<h3>' +
            destination.name +
        '</h3>' +

        '<p>' +
            destination.description +
        '</p>' +

        '<div class="result-details">' +

            '<p><strong>Travel Style:</strong> ' +
                destination.style +
            '</p>' +

            '<p><strong>Local Currency:</strong> ' +
                destination.currency +
            '</p>' +

        '</div>' +

        '<a href="planner.html?destination=' +

            encodeURIComponent(destination.name) +

            '" class="btn btn-light">' +

    'Plan a Trip Here →' +

        '</a>' +

        '<p class="result-note">' +
            'Travel inspiration only. Availability is subject to agency confirmation.' +
        '</p>' +

        '<p class="result-note">' +
            discoveredCount +
            ' of ' +
            totalDestinations +
            ' destinations discovered' +
        '</p>' +

        '<div class="discovery-progress">' +

            '<div class="progress-fill" style="width:' +
                progress +
            '%"></div>' +

        '</div>';


    // Change the button text after the first discovery.

    surpriseButton.textContent =
        "Discover Another Destination ✦";

}


// =========================
// DESTINATION GENERATOR
// EVENT LISTENERS
// =========================

if (regionSelect && surpriseButton && surpriseResult) {

    // Prepare the initial collection.

    resetDestinations();


    // When the user changes the continent,
    // create a new destination collection.

    regionSelect.addEventListener("change", function () {

        resetDestinations();

        lastDestination = null;

        surpriseResult.innerHTML =

            '<div class="globe-icon">🌍</div>' +

            '<h3>Ready to explore?</h3>' +

            '<p>Click the button to discover a destination.</p>';

        surpriseButton.textContent = "Surprise Me ✦";

    });


    // Display a destination when the button is clicked.

    surpriseButton.addEventListener("click", function () {

        showRandomDestination();

    });

}


// =========================
// DESTINATION EXPLORER
// =========================


// =========================
// DESTINATION DATABASE
// =========================

const explorerDestinations = [

    // =====================
    // INDIA
    // =====================

    {
        name: "Kashmir",
        id: "kashmir",
        region: "India",
        experiences: ["Nature", "Winter"],
        image: "kashmir.jpg",
        description: "Discover peaceful valleys, hidden villages and magnificent Himalayan scenery."
    },

    {
        name: "Spiti Valley",
        id: "spiti",
        region: "India",
        experiences: ["Adventure", "Road Trips"],
        image: "spiti.jpg",
        description: "Explore remote Himalayan villages, ancient monasteries and scenic mountain roads."
    },

    {
        name: "Sikkim",
        id: "sikkim",
        region: "India",
        experiences: ["Nature", "Culture"],
        image: "sikkim.jpg",
        description: "Discover colourful monasteries, mountain trails and beautiful seasonal landscapes."
    },

    {
        name: "Ranthambore",
        id: "ranthambore",
        region: "India",
        experiences: ["Wildlife", "Nature"],
        image: "ranthambore.jpg",
        description: "Explore forest landscapes and experience the excitement of wildlife safaris."
    },

    {
        name: "Meghalaya",
        id: "meghalaya",
        region: "India",
        experiences: ["Nature", "Adventure"],
        image: "meghalaya.jpg",
        description: "Discover living root bridges, waterfalls, mysterious caves and green hills."
    },

    {
        name: "Ladakh",
        id: "ladakh",
        region: "India",
        experiences: ["Adventure", "Road Trips"],
        image: "ladakh.jpg",
        description: "Journey through high mountain passes, dramatic valleys and peaceful monasteries."
    },

    {
        name: "Maharashtra",
        id: "maharashtra",
        region: "India",
        experiences: ["Culture", "Nature"],
        image: "maharashtra.jpg",
        description: "Explore historic forts, the Western Ghats and scenic Konkan coastlines."
    },

    {
        name: "Andaman Islands",
        id: "andaman",
        region: "India",
        experiences: ["Beaches", "Adventure"],
        image: "andaman.jpg",
        description: "Discover tropical islands, turquoise waters, coral reefs and underwater adventures."
    },


    // =====================
    // ASIA
    // =====================

    {
        name: "Mongolia",
        id: "mongolia",
        region: "Asia",
        experiences: ["Adventure", "Culture"],
        image: "mongolia.jpg",
        description: "Experience endless grasslands, nomadic traditions and nights beneath star-filled skies."
    },

    {
        name: "Japan",
        id: "japan",
        region: "Asia",
        experiences: ["Culture", "Winter"],
        image: "japan.jpg",
        description: "Discover peaceful temples, timeless traditions and spectacular seasonal landscapes."
    },

    {
        name: "Georgia",
        id: "georgia",
        region: "Asia",
        experiences: ["Culture", "Nature"],
        image: "georgia.jpg",
        description: "Explore ancient monasteries, charming villages and dramatic Caucasus mountains."
    },

    {
        name: "Bhutan",
        id: "bhutan",
        region: "Asia",
        experiences: ["Culture", "Nature"],
        image: "bhutan.jpg",
        description: "Discover Himalayan monasteries, peaceful mountain valleys and traditional culture."
    },

    {
        name: "Vietnam",
        id: "vietnam",
        region: "Asia",
        experiences: ["Culture", "Nature"],
        image: "vietnam.jpg",
        description: "Explore lantern-lit towns, limestone bays, rice terraces and vibrant local traditions."
    },

    {
        name: "Cambodia",
        id: "cambodia",
        region: "Asia",
        experiences: ["Culture", "Adventure"],
        image: "cambodia.jpg",
        description: "Discover ancient temples, traditional villages and the magnificent Angkor complex."
    },

    {
        name: "Kyrgyzstan",
        id: "kyrgyzstan",
        region: "Asia",
        experiences: ["Adventure", "Nature"],
        image: "kyrgyzstan.jpg",
        description: "Explore alpine lakes, mountain pastures and traditional nomadic lifestyles."
    },

    {
        name: "Indonesia",
        id: "indonesia",
        region: "Asia",
        experiences: ["Beaches", "Luxury"],
        image: "indonesia.jpg",
        description: "Discover volcanic islands, tropical forests, beautiful beaches and cultural traditions."
    },


    // =====================
    // EUROPE
    // =====================

    {
        name: "Iceland",
        id: "iceland",
        region: "Europe",
        experiences: ["Nature", "Winter", "Road Trips"],
        image: "iceland.jpg",
        description: "Explore glaciers, volcanic landscapes, dramatic waterfalls and northern lights."
    },

    {
        name: "Norway",
        id: "norway",
        region: "Europe",
        experiences: ["Nature", "Winter"],
        image: "norway.jpg",
        description: "Discover spectacular fjords, Arctic landscapes and unforgettable northern lights."
    },

    {
        name: "Faroe Islands",
        id: "faroe",
        region: "Europe",
        experiences: ["Nature", "Adventure"],
        image: "faroe.jpg",
        description: "Explore remote Nordic villages, dramatic cliffs and ocean-facing waterfalls."
    },

    {
        name: "Switzerland",
        id: "switzerland",
        region: "Europe",
        experiences: ["Nature", "Luxury", "Winter"],
        image: "switzerland.jpg",
        description: "Discover scenic alpine railways, peaceful lakes and magnificent mountain peaks."
    },

    {
        name: "Finland",
        id: "finland",
        region: "Europe",
        experiences: ["Nature", "Winter"],
        image: "finland.jpg",
        description: "Explore snowy forests, peaceful lakes and magical Arctic landscapes."
    },

    {
        name: "Scotland",
        id: "scotland",
        region: "Europe",
        experiences: ["Nature", "Road Trips"],
        image: "scotland.jpg",
        description: "Journey through dramatic highlands, historic castles and remote coastal villages."
    },

    {
        name: "Albania",
        id: "albania",
        region: "Europe",
        experiences: ["Beaches", "Adventure"],
        image: "albania.jpg",
        description: "Discover mountain villages, historic towns and the beautiful Albanian Riviera."
    },

    {
        name: "Italy",
        id: "italy",
        region: "Europe",
        experiences: ["Culture", "Luxury"],
        image: "italy.jpg",
        description: "Explore historic cities, countryside villages, regional cuisine and artistic heritage."
    },


    // =====================
    // AFRICA
    // =====================

    {
        name: "Botswana",
        id: "botswana",
        region: "Africa",
        experiences: ["Wildlife", "Luxury"],
        image: "botswana.jpg",
        description: "Experience remarkable wildlife, untouched wilderness and extraordinary safari landscapes."
    },

    {
        name: "Namibia",
        id: "namibia",
        region: "Africa",
        experiences: ["Adventure", "Road Trips"],
        image: "namibia.jpg",
        description: "Explore towering sand dunes, dramatic deserts and spectacular night skies."
    },

    {
        name: "Madagascar",
        id: "madagascar",
        region: "Africa",
        experiences: ["Wildlife", "Nature"],
        image: "madagascar.jpg",
        description: "Discover unique wildlife, extraordinary baobab trees and diverse natural landscapes."
    },

    {
        name: "Kenya",
        id: "kenya",
        region: "Africa",
        experiences: ["Wildlife", "Adventure"],
        image: "kenya.jpg",
        description: "Explore vast savannahs, remarkable wildlife and beautiful African landscapes."
    },

    {
        name: "Tanzania",
        id: "tanzania",
        region: "Africa",
        experiences: ["Wildlife", "Beaches"],
        image: "tanzania.jpg",
        description: "Discover the Serengeti, Mount Kilimanjaro and the tropical shores of Zanzibar."
    },

    {
        name: "Morocco",
        id: "morocco",
        region: "Africa",
        experiences: ["Culture", "Adventure"],
        image: "morocco.jpg",
        description: "Wander through colourful markets, historic cities and the landscapes of the Sahara."
    },

    {
        name: "South Africa",
        id: "south-africa",
        region: "Africa",
        experiences: ["Wildlife", "Road Trips"],
        image: "south-africa.jpg",
        description: "Explore scenic coastal roads, national parks, mountains and vibrant cities."
    },


    // =====================
    // NORTH AMERICA
    // =====================

    {
        name: "Canada",
        id: "canada",
        region: "North America",
        experiences: ["Nature", "Road Trips"],
        image: "canada.jpg",
        description: "Explore turquoise lakes, national parks and the spectacular Canadian Rockies."
    },

    {
        name: "United States",
        id: "usa",
        region: "North America",
        experiences: ["Adventure", "Road Trips"],
        image: "usa.jpg",
        description: "Discover dramatic national parks, diverse cities and unforgettable scenic road trips."
    },

    {
        name: "Mexico",
        id: "mexico",
        region: "North America",
        experiences: ["Culture", "Beaches"],
        image: "mexico.jpg",
        description: "Explore historic towns, ancient ruins, colourful markets and tropical coastlines."
    },

    {
        name: "Costa Rica",
        id: "costa-rica",
        region: "North America",
        experiences: ["Wildlife", "Adventure"],
        image: "costa-rica.jpg",
        description: "Discover tropical rainforests, volcanic landscapes and extraordinary wildlife."
    },


    // =====================
    // SOUTH AMERICA
    // =====================

    {
        name: "Peru",
        id: "peru",
        region: "South America",
        experiences: ["Culture", "Adventure"],
        image: "peru.jpg",
        description: "Explore ancient Incan heritage, Machu Picchu and dramatic Andean landscapes."
    },

    {
        name: "Brazil",
        id: "brazil",
        region: "South America",
        experiences: ["Nature", "Culture"],
        image: "brazil.jpg",
        description: "Discover tropical rainforests, vibrant cities and spectacular natural wonders."
    },

    {
        name: "Argentina",
        id: "argentina",
        region: "South America",
        experiences: ["Nature", "Road Trips"],
        image: "argentina.jpg",
        description: "Explore the wilderness of Patagonia, mountain scenery and regional traditions."
    },

    {
        name: "Chile",
        id: "chile",
        region: "South America",
        experiences: ["Adventure", "Nature"],
        image: "chile.jpg",
        description: "Journey through the Atacama Desert and the extraordinary landscapes of Patagonia."
    },

    {
        name: "Bolivia",
        id: "bolivia",
        region: "South America",
        experiences: ["Adventure", "Nature"],
        image: "bolivia.jpg",
        description: "Discover vast salt flats, colourful lagoons and high-altitude mountain landscapes."
    },


    // =====================
    // OCEANIA
    // =====================

    {
        name: "Australia",
        id: "australia",
        region: "Oceania",
        experiences: ["Nature", "Road Trips"],
        image: "australia.jpg",
        description: "Explore spectacular reefs, vast deserts, coastal routes and unique wildlife."
    },

    {
        name: "New Zealand",
        id: "new-zealand",
        region: "Oceania",
        experiences: ["Adventure", "Road Trips"],
        image: "new-zealand.jpg",
        description: "Discover breathtaking fjords, mountain landscapes and unforgettable road trips."
    },

    {
        name: "Fiji",
        id: "fiji",
        region: "Oceania",
        experiences: ["Beaches", "Luxury"],
        image: "fiji.jpg",
        description: "Escape to tropical islands, beautiful coral reefs and crystal-clear turquoise waters."
    },

    {
        name: "French Polynesia",
        id: "french-polynesia",
        region: "Oceania",
        experiences: ["Beaches", "Luxury"],
        image: "french-polynesia.jpg",
        description: "Discover turquoise lagoons, volcanic islands and peaceful tropical escapes."
    }

];


// =========================
// SELECTING HTML ELEMENTS
// =========================

const destinationSearch =
    document.getElementById("destination-search");

const destinationRegion =
    document.getElementById("destination-region");

const destinationExperience =
    document.getElementById("destination-experience");

const destinationContainer =
    document.getElementById("all-destinations");

const destinationCount =
    document.getElementById("destination-count");

const resetFilters =
    document.getElementById("reset-filters");

const noDestinations =
    document.getElementById("no-destinations");


// =========================
// DISPLAY DESTINATION CARDS
// =========================

function displayDestinations(destinations) {

    // Clear the previous destination cards.

    destinationContainer.innerHTML = "";


    // Loop through the destination collection.

    for (let i = 0; i < destinations.length; i++) {

        const destination = destinations[i];


        // Create the experience tags.

        let experienceTags = "";

        for (let j = 0; j < destination.experiences.length; j++) {

            experienceTags +=

                '<span class="destination-tag">' +

                    destination.experiences[j] +

                '</span>';

        }


        // Create the destination card.

        destinationContainer.innerHTML +=

            '<article class="destination-card" id="' +
                destination.id +
            '">' +

                '<img src="images/' +
                    destination.image +
                '" alt="Scenery in ' +
                    destination.name +
                '" loading="lazy">' +

                '<div class="card-content">' +

                    '<p class="card-category">' +
                        destination.region +
                    '</p>' +

                    '<h3>' +
                        destination.name +
                    '</h3>' +

                    '<p>' +
                        destination.description +
                    '</p>' +

                    '<div class="destination-tags">' +
                        experienceTags +
                    '</div>' +

                    '<a href="planner.html?destination=' +
                        encodeURIComponent(destination.name) +
                        '" class="destination-link">' +
                        'Plan a Trip Here →' +
                    '</a>' +

                '</div>' +

            '</article>';

    }


    // Update the number of visible destinations.

    destinationCount.textContent =

        "Showing " +

        destinations.length +

        " of " +

        explorerDestinations.length +

        " destinations";


    // Display a message if no destinations match.

    if (destinations.length === 0) {

        noDestinations.hidden = false;

    } else {

        noDestinations.hidden = true;

    }

}


// =========================
// FILTER DESTINATIONS
// =========================

function filterDestinations() {

    // Convert the search input to lowercase
    // so that capitalisation does not matter.

    const searchText =
        destinationSearch.value.toLowerCase().trim();


    // Get the selected region.

    const selectedRegion =
        destinationRegion.value;


    // Get the selected experience.

    const selectedExperience =
        destinationExperience.value;


    // Create an empty array for matching destinations.

    let matchingDestinations = [];


    // Check every destination in the database.

    for (let i = 0; i < explorerDestinations.length; i++) {

        const destination = explorerDestinations[i];


        // Check whether the destination name or
        // description matches the search text.

        const matchesSearch =

            destination.name.toLowerCase().includes(searchText) ||

            destination.description.toLowerCase().includes(searchText);


        // Check whether the region matches.

        const matchesRegion =

            selectedRegion === "All" ||

            destination.region === selectedRegion;


        // Check whether the experience matches.

        const matchesExperience =

            selectedExperience === "All" ||

            destination.experiences.includes(selectedExperience);


        // All three conditions must be satisfied.

        if (
            matchesSearch &&
            matchesRegion &&
            matchesExperience
        ) {

            matchingDestinations.push(destination);

        }

    }


    // Display only the matching destinations.

    displayDestinations(matchingDestinations);

}


// =========================
// RESET ALL FILTERS
// =========================

function clearDestinationFilters() {

    destinationSearch.value = "";

    destinationRegion.value = "All";

    destinationExperience.value = "All";

    displayDestinations(explorerDestinations);

}


// =========================
// DESTINATION EVENT LISTENERS
// =========================

if (
    destinationContainer &&
    destinationSearch &&
    destinationRegion &&
    destinationExperience &&
    destinationCount &&
    resetFilters &&
    noDestinations
) {

    // Display all destinations when the page opens.

    displayDestinations(explorerDestinations);


    // Filter as the user types in the search bar.

    destinationSearch.addEventListener(
        "input",
        filterDestinations
    );


    // Filter when the region changes.

    destinationRegion.addEventListener(
        "change",
        filterDestinations
    );


    // Filter when the experience changes.

    destinationExperience.addEventListener(
        "change",
        filterDestinations
    );


    // Reset all filters when the button is clicked.

    resetFilters.addEventListener(
        "click",
        clearDestinationFilters
    );

}

// =========================================
// TRAVEL PERSONALITY QUIZ
// =========================================


// =========================
// QUIZ QUESTIONS
// =========================

const travelQuizQuestions = [

    // QUESTION 1

    {
        question: "What does your ideal holiday look like?",

        options: [

            {
                text: "Exploring mountains and trying something adventurous",
                type: "adventure"
            },

            {
                text: "Watching wildlife in its natural habitat",
                type: "wildlife"
            },

            {
                text: "Discovering history, traditions and local communities",
                type: "culture"
            },

            {
                text: "Relaxing in a beautiful and peaceful resort",
                type: "luxury"
            },

            {
                text: "Spending my days beside the ocean",
                type: "beaches"
            },

            {
                text: "Driving through scenic and unexplored landscapes",
                type: "roadtrip"
            },

            {
                text: "Experiencing snow and chasing the northern lights",
                type: "winter"
            },

            {
                text: "Exploring local markets and trying new cuisines",
                type: "food"
            }

        ]
    },


    // QUESTION 2

    {
        question: "Which landscape would you love to wake up to?",

        options: [

            {
                text: "Dramatic mountains and rugged hiking trails",
                type: "adventure"
            },

            {
                text: "An African savannah filled with wildlife",
                type: "wildlife"
            },

            {
                text: "A charming historic town with traditional architecture",
                type: "culture"
            },

            {
                text: "A peaceful lake surrounded by greenery",
                type: "luxury"
            },

            {
                text: "A tropical beach with turquoise water",
                type: "beaches"
            },

            {
                text: "An endless road through a dramatic desert",
                type: "roadtrip"
            },

            {
                text: "A snow-covered forest beneath the aurora",
                type: "winter"
            },

            {
                text: "A lively neighbourhood filled with cafes and markets",
                type: "food"
            }

        ]
    },


    // QUESTION 3

    {
        question: "Which activity would you choose first?",

        options: [

            {
                text: "Trekking, rafting or exploring remote landscapes",
                type: "adventure"
            },

            {
                text: "Going on a safari or photographing animals",
                type: "wildlife"
            },

            {
                text: "Visiting temples, museums and heritage sites",
                type: "culture"
            },

            {
                text: "Enjoying a spa, yoga or a wellness retreat",
                type: "luxury"
            },

            {
                text: "Scuba diving, snorkelling or island hopping",
                type: "beaches"
            },

            {
                text: "Renting a car and exploring at my own pace",
                type: "roadtrip"
            },

            {
                text: "Skiing, snow activities or aurora watching",
                type: "winter"
            },

            {
                text: "Taking a cooking class or going on a food tour",
                type: "food"
            }

        ]
    },


    // QUESTION 4

    {
        question: "What kind of climate do you enjoy the most?",

        options: [

            {
                text: "Cool and refreshing mountain weather",
                type: "adventure"
            },

            {
                text: "Warm, dry weather and open wilderness",
                type: "wildlife"
            },

            {
                text: "Pleasant weather for exploring towns and cities",
                type: "culture"
            },

            {
                text: "Mild and comfortable weather for relaxing",
                type: "luxury"
            },

            {
                text: "Warm sunshine and tropical weather",
                type: "beaches"
            },

            {
                text: "Different climates as I travel from place to place",
                type: "roadtrip"
            },

            {
                text: "Cold weather, snow and winter landscapes",
                type: "winter"
            },

            {
                text: "Any climate, as long as there is great food",
                type: "food"
            }

        ]
    },


    // QUESTION 5

    {
        question: "What is your approximate travel budget per person?",

        options: [

            {
                text: "Below ₹50,000",
                type: "budget",
                value: "economy"
            },

            {
                text: "₹50,000 – ₹1,00,000",
                type: "budget",
                value: "moderate"
            },

            {
                text: "₹1,00,000 – ₹2,50,000",
                type: "budget",
                value: "premium"
            },

            {
                text: "Above ₹2,50,000",
                type: "budget",
                value: "luxury"
            },

            {
                text: "I'm flexible and open to suggestions",
                type: "budget",
                value: "flexible"
            }

        ]
    }

];


// =========================
// TRAVEL PERSONALITIES
// =========================

const travelPersonalities = {

    adventure: {

        title: "The Fearless Explorer",

        emoji: "🏔️",

        description:
            "You crave adventure, extraordinary landscapes and experiences that take you outside your comfort zone.",

        destinations: [
            "Mongolia",
            "Peru",
            "New Zealand"
        ]

    },

    wildlife: {

        title: "The Wild Wanderer",

        emoji: "🦁",

        description:
            "You feel most alive in nature. Remote wilderness, wildlife encounters and untouched landscapes make your perfect journey.",

        destinations: [
            "Botswana",
            "Kenya",
            "Tanzania"
        ]

    },

    culture: {

        title: "The Cultural Soul",

        emoji: "🏯",

        description:
            "You travel to understand the world. History, traditions, local communities and meaningful cultural experiences inspire you.",

        destinations: [
            "Japan",
            "Georgia",
            "Bhutan"
        ]

    },

    luxury: {

        title: "The Slow Traveller",

        emoji: "🌿",

        description:
            "You believe holidays should be about slowing down, finding balance and enjoying beautiful experiences without rushing.",

        destinations: [
            "Switzerland",
            "Bali",
            "Finland"
        ]

    },

    beaches: {

        title: "The Island Dreamer",

        emoji: "🏝️",

        description:
            "Sunshine, turquoise waters and peaceful island escapes are your idea of happiness. The ocean is where you feel most at home.",

        destinations: [
            "Andaman Islands",
            "Fiji",
            "Seychelles"
        ]

    },

    roadtrip: {

        title: "The Road Less Travelled",

        emoji: "🚙",

        description:
            "For you, the journey matters just as much as the destination. You love scenic routes, spontaneous discoveries and the freedom to explore.",

        destinations: [
            "Namibia",
            "Iceland",
            "Spiti Valley"
        ]

    },

    winter: {

        title: "The Winter Chaser",

        emoji: "❄️",

        description:
            "You dream of snowy landscapes, magical winter experiences and unforgettable nights beneath the northern lights.",

        destinations: [
            "Norway",
            "Finland",
            "Iceland"
        ]

    },

    food: {

        title: "The Flavour Hunter",

        emoji: "🍜",

        description:
            "You believe the best way to discover a place is through its food. Local markets, traditional recipes and authentic flavours are your favourite souvenirs.",

        destinations: [
            "Italy",
            "Vietnam",
            "Morocco"
        ]

    }

};


// =========================
// BUDGET RECOMMENDATIONS
// =========================

const travelQuizBudgetAdvice = {

    economy:
        "Consider domestic adventures, nearby international destinations, shorter trips and budget-friendly stays.",

    moderate:
        "Consider regional international holidays, comfortable accommodation and thoughtfully planned itineraries.",

    premium:
        "Explore longer international journeys, distinctive stays and a wider range of personalised experiences.",

    luxury:
        "Consider exclusive experiences, premium accommodation and highly personalised itineraries.",

    flexible:
        "Explore your preferred experiences first and customise your itinerary around the eventual budget."

};


// =========================
// SELECT QUIZ HTML ELEMENTS
// =========================

const quizStartScreen =
    document.getElementById("quiz-start");

const quizQuestionScreen =
    document.getElementById("quiz-questions");

const quizResultScreen =
    document.getElementById("quiz-result");

const startTravelQuizButton =
    document.getElementById("start-quiz");

const quizQuestionText =
    document.getElementById("quiz-question-text");

const quizOptionsContainer =
    document.getElementById("quiz-options");

const quizQuestionCount =
    document.getElementById("quiz-question-count");

const quizPercentage =
    document.getElementById("quiz-percentage");

const quizProgressFill =
    document.getElementById("quiz-progress-fill");

const quizBackButton =
    document.getElementById("quiz-back");

const quizNextButton =
    document.getElementById("quiz-next");


// =========================
// QUIZ VARIABLES
// =========================

let currentTravelQuestion = 0;

let travelQuizAnswers = [];


// =========================
// START THE QUIZ
// =========================

function startTravelQuiz() {

    // Reset the quiz variables.

    currentTravelQuestion = 0;

    travelQuizAnswers = [];


    // Hide the introduction and previous results.

    quizStartScreen.hidden = true;

    quizResultScreen.hidden = true;


    // Show the questions.

    quizQuestionScreen.hidden = false;


    displayTravelQuestion();

}


// =========================
// DISPLAY CURRENT QUESTION
// =========================

function displayTravelQuestion() {

    const question =
        travelQuizQuestions[currentTravelQuestion];


    // Display the question text.

    quizQuestionText.textContent =
        question.question;


    // Update the question number.

    quizQuestionCount.textContent =

        "Question " +

        (currentTravelQuestion + 1) +

        " of " +

        travelQuizQuestions.length;


    // Calculate the progress percentage.

    const percentage =

        ((currentTravelQuestion + 1) /

        travelQuizQuestions.length) * 100;


    quizPercentage.textContent =
        percentage + "%";


    quizProgressFill.style.width =
        percentage + "%";


    // Clear the previous answer options.

    quizOptionsContainer.innerHTML = "";


    // Create a button for every answer option.

    for (let i = 0; i < question.options.length; i++) {

        const optionButton =
            document.createElement("button");


        optionButton.className = "quiz-option";

        optionButton.type = "button";

        optionButton.textContent =
            question.options[i].text;


        // Restore a previously selected answer.

        if (travelQuizAnswers[currentTravelQuestion] === i) {

            optionButton.classList.add("selected");

            optionButton.setAttribute("aria-pressed", "true");

        } else {

            optionButton.setAttribute("aria-pressed", "false");

        }


        // Select an answer when clicked.

        optionButton.addEventListener("click", function () {

            selectTravelAnswer(i);

        });


        quizOptionsContainer.appendChild(optionButton);

    }


    // Disable Back on the first question.

    quizBackButton.disabled =
        currentTravelQuestion === 0;


    // Disable Next until an answer is selected.

    quizNextButton.disabled =
        travelQuizAnswers[currentTravelQuestion] === undefined;


    // Change the button text on the final question.

    if (currentTravelQuestion === travelQuizQuestions.length - 1) {

        quizNextButton.textContent = "Reveal My Result ✦";

    } else {

        quizNextButton.textContent = "Next →";

    }

}


// =========================
// SELECT AN ANSWER
// =========================

function selectTravelAnswer(answerIndex) {

    // Save the selected answer.

    travelQuizAnswers[currentTravelQuestion] =
        answerIndex;


    // Select all the current answer buttons.

    const answerButtons =
        quizOptionsContainer.querySelectorAll(".quiz-option");


    // Remove the selected style from every button.

    for (let i = 0; i < answerButtons.length; i++) {

        answerButtons[i].classList.remove("selected");

        answerButtons[i].setAttribute("aria-pressed", "false");

    }


    // Highlight the chosen answer.

    answerButtons[answerIndex].classList.add("selected");

    answerButtons[answerIndex].setAttribute("aria-pressed", "true");


    // Enable the Next button.

    quizNextButton.disabled = false;

}


// =========================
// NEXT QUESTION
// =========================

function nextTravelQuestion() {

    // Make sure the current question has been answered.

    if (travelQuizAnswers[currentTravelQuestion] === undefined) {

        return;

    }


    // Check whether more questions remain.

    if (currentTravelQuestion < travelQuizQuestions.length - 1) {

        currentTravelQuestion++;

        displayTravelQuestion();

    } else {

        calculateTravelPersonality();

    }

}


// =========================
// PREVIOUS QUESTION
// =========================

function previousTravelQuestion() {

    if (currentTravelQuestion > 0) {

        currentTravelQuestion--;

        displayTravelQuestion();

    }

}


// =========================
// CALCULATE QUIZ RESULT
// =========================

function calculateTravelPersonality() {

    // Create a score for every travel personality.

    const scores = {

        adventure: 0,

        wildlife: 0,

        culture: 0,

        luxury: 0,

        beaches: 0,

        roadtrip: 0,

        winter: 0,

        food: 0

    };


    let selectedBudget = "flexible";


    // Check all the selected answers.

    for (let i = 0; i < travelQuizQuestions.length; i++) {

        const selectedOption =

            travelQuizQuestions[i].options[travelQuizAnswers[i]];


        // Save the budget separately.

        if (selectedOption.type === "budget") {

            selectedBudget = selectedOption.value;

        } else {

            // Give the ideal holiday question
            // slightly more importance.

            if (i === 0) {

                scores[selectedOption.type] += 2;

            } else {

                scores[selectedOption.type] += 1;

            }

        }

    }


    // Use the first answer as the initial personality.

    let winningPersonality =

        travelQuizQuestions[0].options[travelQuizAnswers[0]].type;


    // Find the personality with the highest score.

    for (let personality in scores) {

        if (scores[personality] > scores[winningPersonality]) {

            winningPersonality = personality;

        }

    }


    // Display the personalised result.

    displayTravelResult(
        winningPersonality,
        selectedBudget
    );

}


// =========================
// DISPLAY THE QUIZ RESULT
// =========================

function displayTravelResult(personalityType, budgetType) {
    const personalityInterests = {

    adventure: "Adventure",

    wildlife: "Wildlife",

    culture: "Culture",

    luxury: "Luxury",

    beaches: "Beaches",

    roadtrip: "Road Trips",

    winter: "Winter",

    food: "Food"

};

const recommendedInterest =
    personalityInterests[personalityType];

    const result =
        travelPersonalities[personalityType];


    // Hide the question screen.

    quizQuestionScreen.hidden = true;


    // Generate the recommended destination tags.

    let destinationTags = "";


    for (let i = 0; i < result.destinations.length; i++) {

        destinationTags +=

            "<span>" +

                result.destinations[i] +

            "</span>";

    }


    // Generate the complete result card.

    quizResultScreen.innerHTML =

        '<div class="quiz-result-emoji">' +

            result.emoji +

        '</div>' +


        '<p class="quiz-small-label">' +

            'YOUR TRAVEL PERSONALITY' +

        '</p>' +


        '<h3>' +

            result.title +

        '</h3>' +


        '<p>' +

            result.description +

        '</p>' +


        '<div class="quiz-result-recommendations">' +

            '<h4>YOUR RECOMMENDED DESTINATIONS</h4>' +

            '<div class="quiz-destination-list">' +

                destinationTags +

            '</div>' +

        '</div>' +


        '<div class="quiz-result-budget">' +

            '<strong>Budget Tip:</strong> ' +

            travelQuizBudgetAdvice[budgetType] +

        '</div>' +


        '<div class="quiz-result-actions">' +

        '<a href="planner.html?interest=' +
         encodeURIComponent(recommendedInterest) +
          '" class="quiz-primary-button">' +
                'Plan My Journey →' +

            '</a>' +

            '<button id="retake-travel-quiz" class="quiz-secondary-button">' +

                'Retake Quiz' +

            '</button>' +

        '</div>' +


        '<p class="quiz-result-note">' +

            'Recommendations are for inspiration. Actual trip costs ' +

            'and availability are subject to confirmation.' +

        '</p>';


    // Show the result.

    quizResultScreen.hidden = false;


    // Add functionality to the Retake Quiz button.

    document.getElementById("retake-travel-quiz")
        .addEventListener("click", startTravelQuiz);

}


// =========================
// QUIZ EVENT LISTENERS
// =========================

// Only activate the quiz on the Experiences page.

if (
    startTravelQuizButton &&
    quizStartScreen &&
    quizQuestionScreen &&
    quizResultScreen &&
    quizQuestionText &&
    quizOptionsContainer &&
    quizQuestionCount &&
    quizPercentage &&
    quizProgressFill &&
    quizBackButton &&
    quizNextButton
) {

    startTravelQuizButton.addEventListener(
        "click",
        startTravelQuiz
    );


    quizNextButton.addEventListener(
        "click",
        nextTravelQuestion
    );


    quizBackButton.addEventListener(
        "click",
        previousTravelQuestion
    );

}

// =========================================
// TOUR PACKAGES PAGE
// =========================================


// =========================
// TOUR PACKAGE DATA
// =========================

const tourPackages = [

    // =========================
    // DOMESTIC PACKAGES
    // =========================

    {
        id: "maharashtra-package",

        name: "Explore Maharashtra",

        destination: "Maharashtra",

        country: "India",

        category: "Domestic",

        days: 3,

        nights: 2,

        price: 7999,

        image: "images/maharashtra.jpg",

        tags: [
            "Culture",
            "Nature",
            "Weekend Escape"
        ],

        description:
            "Discover Maharashtra's rich heritage, scenic landscapes and hidden gems on a refreshing short getaway.",

        highlights: [
            "Explore historical landmarks and local heritage",
            "Discover scenic landscapes and countryside",
            "Experience authentic Maharashtrian cuisine",
            "Enjoy a flexible short-break itinerary"
        ]

    },


    {
        id: "sikkim-package",

        name: "Paiyu / Cherry Blossom Tour",

        destination: "Sikkim",

        country: "India",

        category: "Domestic",

        days: 5,

        nights: 4,

        price: 19999,

        image: "images/sikkim.jpg",

        tags: [
            "Nature",
            "Culture",
            "Seasonal"
        ],

        description:
            "Experience Himalayan villages, peaceful monasteries, tea gardens and the seasonal beauty of cherry blossoms.",

        highlights: [
            "Discover Sikkim's scenic Himalayan villages",
            "Explore Buddhist monasteries and local culture",
            "Visit beautiful tea gardens",
            "Experience cherry blossoms during the flowering season"
        ]

    },


    {
        id: "kashmir-package",

        name: "Kashmir Valley Escape",

        destination: "Kashmir",

        country: "India",

        category: "Domestic",

        days: 6,

        nights: 5,

        price: 18999,

        image: "images/kashmir.jpg",

        tags: [
            "Nature",
            "Mountains",
            "Relaxation"
        ],

        description:
            "Escape to breathtaking valleys, peaceful lakes, snow-covered mountains and the timeless beauty of Kashmir.",

        highlights: [
            "Explore Srinagar and Dal Lake",
            "Experience a traditional Shikara ride",
            "Discover the landscapes of Gulmarg",
            "Visit the scenic valleys of Pahalgam"
        ]

    },


    {
        id: "andaman-package",

        name: "Andaman Island Escape",

        destination: "Andaman Islands",

        country: "India",

        category: "Domestic",

        days: 6,

        nights: 5,

        price: 29999,

        image: "images/andaman.jpg",

        tags: [
            "Beaches",
            "Islands",
            "Adventure"
        ],

        description:
            "Discover turquoise waters, pristine beaches, tropical islands and unforgettable coastal experiences.",

        highlights: [
            "Explore Port Blair and its heritage",
            "Visit Havelock Island",
            "Relax at Radhanagar Beach",
            "Explore Neil Island",
            "Optional scuba diving and snorkelling"
        ]

    },


    {
        id: "spiti-package",

        name: "Spiti Valley Adventure",

        destination: "Spiti Valley",

        country: "India",

        category: "Domestic",

        days: 8,

        nights: 7,

        price: 29999,

        image: "images/spiti.jpg",

        tags: [
            "Adventure",
            "Road Trips",
            "Mountains"
        ],

        description:
            "Journey through remote Himalayan villages, dramatic mountain passes and the extraordinary landscapes of Spiti.",

        highlights: [
            "Explore Kaza and surrounding villages",
            "Visit Key Monastery",
            "Discover high-altitude Himalayan landscapes",
            "Experience scenic mountain road journeys",
            "Visit Chandratal Lake when accessible"
        ]

    },


    // =========================
    // INTERNATIONAL PACKAGES
    // =========================

    {
        id: "mongolia-package",

        name: "Mongolia Wilderness Adventure",

        destination: "Mongolia",

        country: "Mongolia",

        category: "International",

        days: 8,

        nights: 7,

        price: 109999,

        image: "images/mongolia.jpg",

        tags: [
            "Adventure",
            "Culture",
            "Nature"
        ],

        description:
            "Discover endless grasslands, nomadic traditions and the remote wilderness of one of Asia's most extraordinary destinations.",

        highlights: [
            "Explore Ulaanbaatar",
            "Experience traditional nomadic culture",
            "Discover Mongolia's open grasslands",
            "Experience a traditional ger stay",
            "Explore dramatic desert landscapes"
        ]

    },


    {
        id: "namibia-package",

        name: "Sossusvlei Desert Expedition",

        destination: "Sossusvlei",

        country: "Namibia",

        category: "International",

        days: 8,

        nights: 7,

        price: 149999,

        image: "images/namibia.jpg",

        tags: [
            "Adventure",
            "Desert",
            "Photography"
        ],

        description:
            "Discover Namibia's iconic red dunes, extraordinary desert landscapes and unforgettable sunrise experiences.",

        highlights: [
            "Explore the iconic dunes of Sossusvlei",
            "Visit the surreal landscapes of Deadvlei",
            "Discover Namibia's desert scenery",
            "Experience spectacular desert sunrises",
            "Enjoy scenic journeys through remote landscapes"
        ]

    },


    {
        id: "hokkaido-package",

        name: "Hokkaido Winter Retreat",

        destination: "Hokkaido",

        country: "Japan",

        category: "International",

        days: 8,

        nights: 7,

        price: 159999,

        image: "images/hokkaido.jpg",

        tags: [
            "Winter",
            "Wellness",
            "Culture"
        ],

        description:
            "Experience powder snow, volcanic hot springs, authentic Japanese cuisine and the beauty of Japan's northern wilderness.",

        highlights: [
            "Explore the city of Sapporo",
            "Discover Hokkaido's snowy landscapes",
            "Experience traditional Japanese hot springs",
            "Enjoy regional Japanese cuisine",
            "Optional winter sports and snow activities"
        ]

    },


    {
        id: "faroe-package",

        name: "Faroe Islands Explorer",

        destination: "Faroe Islands",

        country: "Faroe Islands",

        category: "International",

        days: 7,

        nights: 6,

        price: 159999,

        image: "images/faroe.jpg",

        tags: [
            "Nature",
            "Adventure",
            "Road Trips"
        ],

        description:
            "Journey through dramatic cliffs, remote Nordic villages, breathtaking waterfalls and untouched island landscapes.",

        highlights: [
            "Explore Tórshavn and its surroundings",
            "Discover traditional Nordic villages",
            "Visit dramatic coastal landscapes",
            "Explore iconic waterfalls",
            "Experience scenic island journeys"
        ]

    },


    {
        id: "lofoten-package",

        name: "Lofoten Arctic Escape",

        destination: "Lofoten Islands",

        country: "Norway",

        category: "International",

        days: 7,

        nights: 6,

        price: 179999,

        image: "images/lofoten.jpg",

        tags: [
            "Winter",
            "Nature",
            "Photography"
        ],

        description:
            "Discover Arctic landscapes, charming fishing villages, dramatic mountains and the extraordinary beauty of northern Norway.",

        highlights: [
            "Explore traditional fishing villages",
            "Discover the landscapes of Reine",
            "Experience dramatic Arctic coastlines",
            "Enjoy scenic photography opportunities",
            "Northern lights viewing when conditions permit"
        ]

    },


    {
        id: "iceland-package",

        name: "Iceland Discovery",

        destination: "Iceland",

        country: "Iceland",

        category: "International",

        days: 8,

        nights: 7,

        price: 189999,

        image: "images/iceland.jpg",

        tags: [
            "Nature",
            "Adventure",
            "Road Trips"
        ],

        description:
            "Explore the land of fire and ice through powerful waterfalls, volcanic landscapes, glaciers and extraordinary natural wonders.",

        highlights: [
            "Explore Reykjavik",
            "Discover the Golden Circle",
            "Visit Iceland's dramatic waterfalls",
            "Explore black-sand beaches",
            "Discover volcanic and glacial landscapes"
        ]

    },


    {
        id: "botswana-package",

        name: "Botswana Migration Safari",

        destination: "Botswana",

        country: "Botswana",

        category: "International",

        days: 8,

        nights: 7,

        price: 229999,

        image: "images/botswana.jpg",

        tags: [
            "Wildlife",
            "Safari",
            "Nature"
        ],

        description:
            "Discover Africa's remarkable wilderness through wildlife encounters, scenic waterways and unforgettable safari experiences.",

        highlights: [
            "Explore Botswana's extraordinary wilderness",
            "Experience guided wildlife safaris",
            "Discover the Okavango Delta region",
            "Explore diverse natural habitats",
            "Seasonal wildlife migration viewing"
        ]

    }

];


// =========================
// SELECT HTML ELEMENTS
// =========================

const packageSearch =
    document.getElementById("package-search");

const packageCategory =
    document.getElementById("package-category");

const packageBudget =
    document.getElementById("package-budget");

const packageDuration =
    document.getElementById("package-duration");

const packageSort =
    document.getElementById("package-sort");

const packageReset =
    document.getElementById("reset-package-filters");

const packageContainer =
    document.getElementById("all-packages");

const packageCount =
    document.getElementById("package-count");

const noPackagesMessage =
    document.getElementById("no-packages");


// =========================
// FORMAT PACKAGE PRICE
// =========================

function formatPackagePrice(price) {

    return "₹" + price.toLocaleString("en-IN");

}


// =========================
// DISPLAY TOUR PACKAGES
// =========================

function displayTourPackages(packages) {

    // Clear the existing package cards.

    packageContainer.innerHTML = "";


    // Update the number of matching packages.

    if (packages.length === 1) {

        packageCount.textContent =
            "Showing 1 package";

    } else {

        packageCount.textContent =
            "Showing " + packages.length + " packages";

    }


    // Display a message when no packages match.

    if (packages.length === 0) {

        noPackagesMessage.hidden = false;

        return;

    } else {

        noPackagesMessage.hidden = true;

    }


    // Create a card for each package.

    for (let i = 0; i < packages.length; i++) {

        const tour = packages[i];


        // Generate experience tags.

        let packageTagsHTML = "";


        for (let j = 0; j < tour.tags.length; j++) {

            packageTagsHTML +=

                "<span>" +

                    tour.tags[j] +

                "</span>";

        }


        // Generate itinerary highlights.

        let packageHighlightsHTML = "";


        for (let j = 0; j < tour.highlights.length; j++) {

            packageHighlightsHTML +=

                "<li>" +

                    tour.highlights[j] +

                "</li>";

        }


        // Set travel document information.

        let visaInformation = "";


        if (tour.category === "Domestic") {

            visaInformation =

                "No visa required for Indian citizens. " +

                "Destination-specific permits may apply.";

        } else {

            visaInformation =

                "Passport and applicable visa or entry " +

                "requirements must be checked before travel.";

        }


        // Generate the complete package card.

        const packageCard =

            '<article class="package-card" id="' +

                tour.id +

            '">' +


                '<div class="package-image">' +


                    '<img src="' +

                        tour.image +

                    '" alt="' +

                        tour.destination +

                    '" loading="lazy">' +


                    '<span class="package-category-label">' +

                        tour.category +

                    '</span>' +


                '</div>' +


                '<div class="package-content">' +


                    '<p class="package-location">' +

                        tour.destination +

                        ' · ' +

                        tour.country +

                    '</p>' +


                    '<h3>' +

                        tour.name +

                    '</h3>' +


                    '<p class="package-duration">' +

                        tour.days +

                        ' Days / ' +

                        tour.nights +

                        ' Nights' +

                    '</p>' +


                    '<p class="package-description">' +

                        tour.description +

                    '</p>' +


                    '<div class="package-tags">' +

                        packageTagsHTML +

                    '</div>' +


                    '<div class="package-pricing">' +


                        '<p class="package-price-label">' +

                            'Estimated starting price' +

                        '</p>' +


                        '<p class="package-price">' +

                            formatPackagePrice(tour.price) +

                        '</p>' +


                        '<p class="package-price-note">' +

                            'Per person · Twin sharing · Excluding flights' +

                        '</p>' +


                    '</div>' +


                    '<div class="package-actions">' +


                        '<button class="package-details-button" ' +

                            'type="button" ' +

                            'aria-expanded="false" ' +

                            'aria-controls="' + tour.id + '-details">' +

                            'View Details +' +

                        '</button>' +


                        '<a href="planner.html?package=' +

                            tour.id +

                            '" class="btn btn-primary">' +

                            'Enquire Now →' +

                        '</a>' +


                    '</div>' +


                '</div>' +


                '<div class="package-expanded-details" ' +

                    'id="' + tour.id + '-details" hidden>' +


                    '<h4>Suggested Trip Highlights</h4>' +


                    '<ul>' +

                        packageHighlightsHTML +

                    '</ul>' +


                    '<div class="package-visa-note">' +

                        visaInformation +

                    '</div>' +


                    '<p class="package-detail-note">' +

                        'Suggested experiences are illustrative. ' +

                        'Final itineraries, activities and prices ' +

                        'are subject to confirmation.' +

                    '</p>' +


                '</div>' +


            '</article>';


        // Add the card to the page.

        packageContainer.innerHTML += packageCard;

    }


    // Activate the View Details buttons.

    activatePackageDetails();

}


// =========================
// EXPANDABLE PACKAGE DETAILS
// =========================

function activatePackageDetails() {

    const detailsButtons =

        packageContainer.querySelectorAll(
            ".package-details-button"
        );


    // Add an event listener to every details button.

    for (let i = 0; i < detailsButtons.length; i++) {

        detailsButtons[i].addEventListener(
            "click",

            function () {

                const detailsId =

                    this.getAttribute("aria-controls");


                const detailsSection =

                    document.getElementById(detailsId);


                // Expand the details.

                if (detailsSection.hidden === true) {

                    detailsSection.hidden = false;

                    this.textContent = "Hide Details −";

                    this.setAttribute(
                        "aria-expanded",
                        "true"
                    );

                } else {

                    // Collapse the details.

                    detailsSection.hidden = true;

                    this.textContent = "View Details +";

                    this.setAttribute(
                        "aria-expanded",
                        "false"
                    );

                }

            }

        );

    }

}


// =========================
// FILTER TOUR PACKAGES
// =========================

function filterTourPackages() {

    const searchValue =

        packageSearch.value.toLowerCase().trim();


    const categoryValue =

        packageCategory.value;


    const budgetValue =

        packageBudget.value;


    const durationValue =

        packageDuration.value;


    const sortValue =

        packageSort.value;


    // Store packages matching the filters.

    let matchingPackages = [];


    // Check every available package.

    for (let i = 0; i < tourPackages.length; i++) {

        const tour = tourPackages[i];


        // Combine searchable package information.

        const searchableText =

            (
                tour.name + " " +

                tour.destination + " " +

                tour.country + " " +

                tour.description + " " +

                tour.tags.join(" ")

            ).toLowerCase();


        // Check search filter.

        const matchesSearch =

            searchableText.includes(searchValue);


        // Check domestic or international filter.

        const matchesCategory =

            categoryValue === "All" ||

            tour.category === categoryValue;


        // Check budget filter.

        const matchesBudget =

            budgetValue === "All" ||

            tour.price <= Number(budgetValue);


        // Check duration filter.

        const matchesDuration =

            durationValue === "All" ||

            tour.days <= Number(durationValue);


        // Include the package if all conditions match.

        if (

            matchesSearch &&

            matchesCategory &&

            matchesBudget &&

            matchesDuration

        ) {

            matchingPackages.push(tour);

        }

    }


    // Sort the filtered packages.

    sortTourPackages(
        matchingPackages,
        sortValue
    );


    // Display the final results.

    displayTourPackages(matchingPackages);

}


// =========================
// SORT TOUR PACKAGES
// =========================

function sortTourPackages(packages, sortType) {

    // Price: Low to High

    if (sortType === "price-low") {

        packages.sort(function (a, b) {

            return a.price - b.price;

        });

    }


    // Price: High to Low

    else if (sortType === "price-high") {

        packages.sort(function (a, b) {

            return b.price - a.price;

        });

    }


    // Shortest Duration

    else if (sortType === "duration-short") {

        packages.sort(function (a, b) {

            return a.days - b.days;

        });

    }


    // Longest Duration

    else if (sortType === "duration-long") {

        packages.sort(function (a, b) {

            return b.days - a.days;

        });

    }

}


// =========================
// RESET PACKAGE FILTERS
// =========================

function resetTourPackageFilters() {

    packageSearch.value = "";

    packageCategory.value = "All";

    packageBudget.value = "All";

    packageDuration.value = "All";

    packageSort.value = "featured";


    displayTourPackages(tourPackages);

}


// =========================
// PACKAGE EVENT LISTENERS
// =========================

// Only activate these features on the Packages page.

if (

    packageContainer &&

    packageSearch &&

    packageCategory &&

    packageBudget &&

    packageDuration &&

    packageSort &&

    packageReset &&

    packageCount &&

    noPackagesMessage

) {

    // Display all packages when the page loads.

    displayTourPackages(tourPackages);


    // Search as the user types.

    packageSearch.addEventListener(

        "input",

        filterTourPackages

    );


    // Filter by destination type.

    packageCategory.addEventListener(

        "change",

        filterTourPackages

    );


    // Filter by budget.

    packageBudget.addEventListener(

        "change",

        filterTourPackages

    );


    // Filter by duration.

    packageDuration.addEventListener(

        "change",

        filterTourPackages

    );


    // Sort packages.

    packageSort.addEventListener(

        "change",

        filterTourPackages

    );


    // Reset all filters.

    packageReset.addEventListener(

        "click",

        resetTourPackageFilters

    );

}

// =========================================
// TRAVEL TOOLS - CURRENCY CONVERTER
// =========================================


// =========================
// CURRENCY DATA
// =========================

// Each rate represents the approximate INR
// value of one unit of the foreign currency.

// These are illustrative fixed rates,
// not live exchange rates.

const travelCurrencies = [

    {
        code: "INR",
        name: "Indian Rupee",
        rate: 1
    },

    {
        code: "USD",
        name: "US Dollar",
        rate: 86
    },

    {
        code: "EUR",
        name: "Euro",
        rate: 100
    },

    {
        code: "GBP",
        name: "British Pound",
        rate: 116
    },

    {
        code: "JPY",
        name: "Japanese Yen",
        rate: 0.58
    },

    {
        code: "AED",
        name: "UAE Dirham",
        rate: 23.42
    },

    {
        code: "THB",
        name: "Thai Baht",
        rate: 2.65
    },

    {
        code: "SGD",
        name: "Singapore Dollar",
        rate: 67
    },

    {
        code: "AUD",
        name: "Australian Dollar",
        rate: 56
    },

    {
        code: "CAD",
        name: "Canadian Dollar",
        rate: 62
    },

    {
        code: "CHF",
        name: "Swiss Franc",
        rate: 107
    },

    {
        code: "NOK",
        name: "Norwegian Krone",
        rate: 8.5
    },

    {
        code: "ISK",
        name: "Icelandic Krona",
        rate: 0.7
    },

    {
        code: "DKK",
        name: "Danish Krone",
        rate: 13.4
    },

    {
        code: "NZD",
        name: "New Zealand Dollar",
        rate: 51
    },

    {
        code: "BWP",
        name: "Botswana Pula",
        rate: 6.3
    },

    {
        code: "NAD",
        name: "Namibian Dollar",
        rate: 4.8
    },

    {
        code: "MNT",
        name: "Mongolian Togrog",
        rate: 0.025
    },

    {
        code: "VND",
        name: "Vietnamese Dong",
        rate: 0.0033
    },

    {
        code: "IDR",
        name: "Indonesian Rupiah",
        rate: 0.0053
    },

    {
        code: "ZAR",
        name: "South African Rand",
        rate: 4.8
    }

];


// =========================
// SELECT HTML ELEMENTS
// =========================

const currencyForm =
    document.getElementById("currency-form");

const currencyAmount =
    document.getElementById("currency-amount");

const currencyFrom =
    document.getElementById("currency-from");

const currencyTo =
    document.getElementById("currency-to");

const currencySwap =
    document.getElementById("swap-currencies");

const convertedAmount =
    document.getElementById("converted-amount");

const exchangeRateDisplay =
    document.getElementById("exchange-rate");


// =========================
// CREATE CURRENCY OPTIONS
// =========================

function populateTravelCurrencies() {

    let currencyOptions = "";


    // Create an option for each currency.

    for (let i = 0; i < travelCurrencies.length; i++) {

        const currency = travelCurrencies[i];


        currencyOptions +=

            '<option value="' +

                currency.code +

            '">' +

                currency.code +

                " - " +

                currency.name +

            '</option>';

    }


    // Add the same options to both dropdowns.

    currencyFrom.innerHTML = currencyOptions;

    currencyTo.innerHTML = currencyOptions;


    // Set the default currencies.

    currencyFrom.value = "INR";

    currencyTo.value = "EUR";

}


// =========================
// FIND CURRENCY EXCHANGE RATE
// =========================

function findTravelCurrencyRate(currencyCode) {

    for (let i = 0; i < travelCurrencies.length; i++) {

        if (travelCurrencies[i].code === currencyCode) {

            return travelCurrencies[i].rate;

        }

    }

    return 0;

}


// =========================
// CONVERT CURRENCY
// =========================

function convertTravelCurrency() {

    // Read the amount entered by the user.

    const amount = Number(currencyAmount.value);


    // Validate the entered amount.

    if (
        currencyAmount.value.trim() === "" ||
        amount < 0 ||
        !Number.isFinite(amount)
    ) {

        convertedAmount.textContent =

            "Enter a valid amount.";

        exchangeRateDisplay.textContent = "";

        return;

    }


    // Read the selected currencies.

    const fromCode = currencyFrom.value;

    const toCode = currencyTo.value;


    // Find the rates of both currencies.

    const fromRate =
        findTravelCurrencyRate(fromCode);

    const toRate =
        findTravelCurrencyRate(toCode);


    // Calculate the conversion rate.

    const conversionRate = fromRate / toRate;


    // Calculate the converted amount.

    const result = amount * conversionRate;


    // Format the result with two decimal places.

    convertedAmount.textContent =

        toCode + " " +

        result.toLocaleString("en-IN", {

            minimumFractionDigits: 2,

            maximumFractionDigits: 2

        });


    // Display the exchange rate.

    exchangeRateDisplay.textContent =

        "1 " +

        fromCode +

        " ≈ " +

        conversionRate.toLocaleString("en-IN", {

            maximumFractionDigits: 6

        }) +

        " " +

        toCode;

}


// =========================
// SWAP CURRENCIES
// =========================

function swapTravelCurrencies() {

    // Temporarily store the first currency.

    const temporaryCurrency = currencyFrom.value;


    // Exchange the two selected currencies.

    currencyFrom.value = currencyTo.value;

    currencyTo.value = temporaryCurrency;


    // Calculate the new result.

    convertTravelCurrency();

}


// =========================
// CURRENCY EVENT LISTENERS
// =========================

if (

    currencyForm &&

    currencyAmount &&

    currencyFrom &&

    currencyTo &&

    currencySwap &&

    convertedAmount &&

    exchangeRateDisplay

) {

    // Populate the dropdown menus.

    populateTravelCurrencies();


    // Display the initial conversion.

    convertTravelCurrency();


    // Convert when the form is submitted.

    currencyForm.addEventListener(

        "submit",

        function (event) {

            event.preventDefault();

            convertTravelCurrency();

        }

    );


    // Update when the amount changes.

    currencyAmount.addEventListener(

        "input",

        convertTravelCurrency

    );


    // Update when either currency changes.

    currencyFrom.addEventListener(

        "change",

        convertTravelCurrency

    );


    currencyTo.addEventListener(

        "change",

        convertTravelCurrency

    );


    // Swap the currencies.

    currencySwap.addEventListener(

        "click",

        swapTravelCurrencies

    );

}

// =========================================
// TRAVEL TOOLS - BUDGET CALCULATOR
// =========================================


// =========================
// SELECT HTML ELEMENTS
// =========================

const travelBudgetForm =
    document.getElementById("budget-form");

const budgetTravellers =
    document.getElementById("budget-travellers");

const budgetDays =
    document.getElementById("budget-days");

const budgetRooms =
    document.getElementById("budget-rooms");

const budgetHotel =
    document.getElementById("budget-hotel");

const budgetFlights =
    document.getElementById("budget-flights");

const budgetFood =
    document.getElementById("budget-food");

const budgetTransport =
    document.getElementById("budget-transport");

const budgetActivities =
    document.getElementById("budget-activities");

const budgetOther =
    document.getElementById("budget-other");

const budgetBuffer =
    document.getElementById("budget-buffer");

const budgetTotalDisplay =
    document.getElementById("budget-total");

const budgetPerPersonDisplay =
    document.getElementById("budget-per-person");

const budgetPerDayDisplay =
    document.getElementById("budget-per-day");

const budgetTripSummary =
    document.getElementById("budget-trip-summary");

const budgetChart =
    document.getElementById("budget-chart");

const budgetBreakdownList =
    document.getElementById("budget-breakdown-list");

const budgetInsight =
    document.getElementById("budget-insight");


// =========================
// FORMAT BUDGET AMOUNTS
// =========================

function formatTravelBudget(amount) {

    return "₹" +

        Math.round(amount).toLocaleString("en-IN");

}


// =========================
// CALCULATE TRAVEL BUDGET
// =========================

function calculateTravelBudget() {

    // Validate all form fields.

    if (!travelBudgetForm.checkValidity()) {

        travelBudgetForm.reportValidity();

        return;

    }


    // Read the number of travellers.

    const travellers =
        Number(budgetTravellers.value);


    // Read the duration of the trip.

    const days =
        Number(budgetDays.value);


    // Calculate the number of nights.

    const nights = days - 1;


    // Read the number of hotel rooms.

    const rooms =
        Number(budgetRooms.value);


    // Calculate the total accommodation cost.

    const accommodationCost =

        Number(budgetHotel.value) *

        rooms *

        nights;


    // Calculate the total flight cost.

    const flightCost =

        Number(budgetFlights.value) *

        travellers;


    // Calculate the total food cost.

    const foodCost =

        Number(budgetFood.value) *

        travellers *

        days;


    // Calculate the total group transport cost.

    const transportCost =

        Number(budgetTransport.value) *

        days;


    // Calculate the total activity cost.

    const activityCost =

        Number(budgetActivities.value) *

        travellers;


    // Read additional group expenses.

    const otherCost =
        Number(budgetOther.value);


    // Calculate the subtotal.

    const subtotal =

        accommodationCost +

        flightCost +

        foodCost +

        transportCost +

        activityCost +

        otherCost;


    // Calculate the emergency buffer.

    const bufferPercentage =
        Number(budgetBuffer.value);


    const bufferCost =

        subtotal * bufferPercentage / 100;


    // Calculate the final trip cost.

    const totalCost =

        subtotal + bufferCost;


    // Calculate the cost per person.

    const perPersonCost =

        totalCost / travellers;


    // Calculate the daily group cost.

    const perDayCost =

        totalCost / days;


    // Display the trip information.

    budgetTripSummary.textContent =

        travellers +

        (travellers === 1 ? " traveller" : " travellers") +

        " · " +

        days +

        (days === 1 ? " day" : " days") +

        " · " +

        nights +

        (nights === 1 ? " night" : " nights");


    // Display the total estimated cost.

    budgetTotalDisplay.textContent =

        formatTravelBudget(totalCost);


    // Display the cost per person.

    budgetPerPersonDisplay.textContent =

        formatTravelBudget(perPersonCost);


    // Display the daily group cost.

    budgetPerDayDisplay.textContent =

        formatTravelBudget(perDayCost);


    // Store the expense categories in an array.

    const expenses = [

        {
            name: "Flights",
            amount: flightCost,
            colour: "#BC8058"
        },

        {
            name: "Accommodation",
            amount: accommodationCost,
            colour: "#789381"
        },

        {
            name: "Food",
            amount: foodCost,
            colour: "#A3AD91"
        },

        {
            name: "Transportation",
            amount: transportCost,
            colour: "#C7A66A"
        },

        {
            name: "Activities",
            amount: activityCost,
            colour: "#D4B48C"
        },

        {
            name: "Other Expenses",
            amount: otherCost,
            colour: "#A9A49B"
        },

        {
            name: "Emergency Buffer",
            amount: bufferCost,
            colour: "#D7D9D3"
        }

    ];


    // Display the expense breakdown.

    displayBudgetBreakdown(
        expenses,
        totalCost
    );


    // Generate a personalised budget insight.

    displayBudgetInsight(
        expenses,
        subtotal
    );
    // Transfer the estimated budget to the trip planner.

const budgetPlanLink =

    document.getElementById("budget-plan-link");

if (budgetPlanLink) {

    budgetPlanLink.href =
        "planner.html?budget=" +
        Math.round(perPersonCost) +
        "&travellers=" +
        travellers;
}
}
// =========================
// DISPLAY EXPENSE BREAKDOWN
// =========================

function displayBudgetBreakdown(expenses, totalCost) {

    // Clear previous results.

    budgetChart.innerHTML = "";

    budgetBreakdownList.innerHTML = "";


    // Generate each expense category.

    for (let i = 0; i < expenses.length; i++) {

        const expense = expenses[i];


        // Calculate the percentage of total expenses.

        let percentage = 0;


        if (totalCost > 0) {

            percentage =

                expense.amount / totalCost * 100;

        }


        // Create a segment of the expense chart.

        const chartSegment =

            '<div class="budget-chart-segment" ' +

                'style="width: ' +

                percentage +

                '%; background-color: ' +

                expense.colour +

                ';" title="' +

                expense.name +

                ': ' +

                percentage.toFixed(1) +

                '%">' +

            '</div>';


        budgetChart.innerHTML += chartSegment;


        // Create an expense breakdown row.

        const expenseRow =

            '<div class="budget-breakdown-row">' +


                '<div class="budget-expense-name">' +


                    '<span class="budget-colour-dot" ' +

                        'style="background-color: ' +

                        expense.colour +

                        ';">' +

                    '</span>' +


                    '<span>' +

                        expense.name +

                    '</span>' +


                '</div>' +


                '<span class="budget-expense-value">' +

                    formatTravelBudget(expense.amount) +

                '</span>' +


            '</div>';


        budgetBreakdownList.innerHTML += expenseRow;

    }

}


// =========================
// PERSONALISED BUDGET INSIGHT
// =========================

function displayBudgetInsight(expenses, subtotal) {

    // Check whether any expenses have been entered.

    if (subtotal === 0) {

        budgetInsight.textContent =

            "Enter your estimated travel expenses " +

            "to receive a personalised budget insight.";

        return;

    }


    // Start with the first expense category.

    let largestExpense = expenses[0];


    // Find the largest expense.
    // Exclude the emergency buffer.

    for (let i = 1; i < expenses.length - 1; i++) {

        if (expenses[i].amount > largestExpense.amount) {

            largestExpense = expenses[i];

        }

    }


    // Calculate its share of the subtotal.

    const expensePercentage =

        largestExpense.amount / subtotal * 100;


    // Store personalised saving advice.

    let savingAdvice = "";


    if (largestExpense.name === "Flights") {

        savingAdvice =

            "Consider flexible travel dates and " +

            "compare flight options to reduce costs.";

    }


    else if (largestExpense.name === "Accommodation") {

        savingAdvice =

            "Compare hotel categories, room-sharing " +

            "options and alternative accommodation.";

    }


    else if (largestExpense.name === "Food") {

        savingAdvice =

            "Explore local restaurants and consider " +

            "accommodation with breakfast included.";

    }


    else if (largestExpense.name === "Transportation") {

        savingAdvice =

            "Consider public transportation or " +

            "shared transfers where practical.";

    }


    else if (largestExpense.name === "Activities") {

        savingAdvice =

            "Prioritise your favourite experiences " +

            "and compare activity prices before booking.";

    }


    else {

        savingAdvice =

            "Review your additional expenses and " +

            "separate essentials from optional spending.";

    }


    // Display the personalised advice.

    budgetInsight.textContent =

        largestExpense.name +

        " represents approximately " +

        expensePercentage.toFixed(1) +

        "% of your expenses before the emergency buffer. " +

        savingAdvice;

}


// =========================
// RESET BUDGET CALCULATOR
// =========================

function resetTravelBudget(event) {

    // Prevent the default form reset.

    event.preventDefault();


    // Restore the original values.

    budgetTravellers.value = 2;

    budgetDays.value = 7;

    budgetRooms.value = 1;

    budgetHotel.value = 5000;

    budgetFlights.value = 15000;

    budgetFood.value = 1500;

    budgetTransport.value = 2000;

    budgetActivities.value = 5000;

    budgetOther.value = 5000;

    budgetBuffer.value = 10;


    // Recalculate the default budget.

    calculateTravelBudget();

}


// =========================
// BUDGET EVENT LISTENERS
// =========================

if (

    travelBudgetForm &&

    budgetTravellers &&

    budgetDays &&

    budgetRooms &&

    budgetHotel &&

    budgetFlights &&

    budgetFood &&

    budgetTransport &&

    budgetActivities &&

    budgetOther &&

    budgetBuffer &&

    budgetTotalDisplay &&

    budgetPerPersonDisplay &&

    budgetPerDayDisplay &&

    budgetTripSummary &&

    budgetChart &&

    budgetBreakdownList &&

    budgetInsight

) {

    // Display the default budget on page load.

    calculateTravelBudget();


    // Calculate the budget when submitted.

    travelBudgetForm.addEventListener(

        "submit",

        function (event) {

            event.preventDefault();

            calculateTravelBudget();

        }

    );


    // Update the results when valid inputs change.

    travelBudgetForm.addEventListener(

        "input",

        function () {

            if (travelBudgetForm.checkValidity()) {

                calculateTravelBudget();

            }

        }

    );


    // Update when the emergency buffer changes.

    budgetBuffer.addEventListener(

        "change",

        calculateTravelBudget

    );


    // Reset the calculator.

    travelBudgetForm.addEventListener(

        "reset",

        resetTravelBudget

    );

}

// =========================================
// PLAN YOUR TRIP PAGE
// =========================================


// SELECT HTML ELEMENTS

const plannerForm =
    document.getElementById("trip-planner-form");

const plannerSteps =
    document.querySelectorAll(".planner-step");

const plannerProgressSteps =
    document.querySelectorAll(".planner-progress-step");

const plannerProgressFill =
    document.getElementById("planner-progress-fill");

const plannerStepCount =
    document.getElementById("planner-step-count");

const plannerBack =
    document.getElementById("planner-back");

const plannerNext =
    document.getElementById("planner-next");

const plannerRestart =
    document.getElementById("planner-restart");

const plannerTripType =
    document.getElementById("planner-trip-type");

const plannerPackageField =
    document.getElementById("planner-package-field");

const plannerPackage =
    document.getElementById("planner-package");

const plannerDestination =
    document.getElementById("planner-destination");

const plannerStartDate =
    document.getElementById("planner-start-date");

const plannerEndDate =
    document.getElementById("planner-end-date");

const plannerAdults =
    document.getElementById("planner-adults");

const plannerChildren =
    document.getElementById("planner-children");

const plannerBudget =
    document.getElementById("planner-budget");

const plannerGroupBudget =
    document.getElementById("planner-group-budget");

const plannerSummary =
    document.getElementById("planner-summary");

const plannerCopy =
    document.getElementById("planner-copy");

const plannerPrint =
    document.getElementById("planner-print");

const plannerCopyStatus =
    document.getElementById("planner-copy-status");


// STORE THE CURRENT STEP

let currentPlannerStep = 0;

let plannerSummaryText = "";


// =========================================
// DISPLAY THE CURRENT STEP
// =========================================

function showPlannerStep(stepNumber) {

    // Show only the selected step.

    for (let i = 0; i < plannerSteps.length; i++) {

        plannerSteps[i].hidden = i !== stepNumber;

    }


    // Update the progress indicator.

    for (let i = 0; i < plannerProgressSteps.length; i++) {

        plannerProgressSteps[i].classList.remove(
            "current",
            "completed"
        );

        if (i < stepNumber) {

            plannerProgressSteps[i].classList.add(
                "completed"
            );

            plannerProgressSteps[i]
                .querySelector("span").textContent = "✓";

        } else {

            plannerProgressSteps[i]
                .querySelector("span").textContent = i + 1;

        }

        if (i === stepNumber) {

            plannerProgressSteps[i].classList.add(
                "current"
            );

        }

    }


    // Update the progress bar.

    plannerProgressFill.style.width =

        ((stepNumber + 1) / plannerSteps.length * 100) + "%";


    plannerStepCount.textContent =

        "Step " + (stepNumber + 1) +

        " of " + plannerSteps.length;


    // Hide Back on the first step.

    plannerBack.hidden = stepNumber === 0;


    // Hide Continue on the final step.

    plannerNext.hidden =

        stepNumber === plannerSteps.length - 1;


    // Show Restart only on the final step.

    plannerRestart.hidden =

        stepNumber !== plannerSteps.length - 1;


    // Change the button text before the summary.

    if (stepNumber === 3) {

        plannerNext.textContent = "Generate My Trip Summary →";

    } else {

        plannerNext.textContent = "Continue →";

    }


    // Update the group budget.

    if (stepNumber === 2) {

        calculatePlannerBudget();

    }


    // Generate the final summary.

    if (stepNumber === 4) {

        generatePlannerSummary();

    }

}


// =========================================
// VALIDATE THE CURRENT STEP
// =========================================

function validatePlannerStep() {

    const currentStep = plannerSteps[currentPlannerStep];

    const fields = currentStep.querySelectorAll(

        "input, select, textarea"

    );


    // Check each visible form field.

    for (let i = 0; i < fields.length; i++) {

        if (fields[i].closest("[hidden]")) {

            continue;

        }

        if (!fields[i].checkValidity()) {

            fields[i].reportValidity();

            return false;

        }

    }


    // Validate the departure city.

    if (currentPlannerStep === 0) {

        const departure =

            document.getElementById("planner-departure");

        if (departure.value.trim() === "") {

            alert("Please enter your departure city.");

            departure.focus();

            return false;

        }

    }


    // Validate the travel dates.

    if (currentPlannerStep === 1) {

        const startDate = plannerStartDate.value;

        const endDate = plannerEndDate.value;


        if (startDate && !endDate) {

            alert("Please select a return date.");

            plannerEndDate.focus();

            return false;

        }


        if (!startDate && endDate) {

            alert("Please select a departure date.");

            plannerStartDate.focus();

            return false;

        }


        if (startDate && endDate && endDate < startDate) {

            alert("Return date cannot be before departure date.");

            plannerEndDate.focus();

            return false;

        }

    }


    // Validate the name.

    if (currentPlannerStep === 3) {

        const nameField =

            document.getElementById("planner-name");

        if (nameField.value.trim() === "") {

            alert("Please enter your name.");

            nameField.focus();

            return false;

        }

    }

    return true;

}


// =========================================
// MOVE TO THE NEXT STEP
// =========================================

function nextPlannerStep() {

    if (!validatePlannerStep()) {

        return;

    }

    if (currentPlannerStep < plannerSteps.length - 1) {

        currentPlannerStep++;

        showPlannerStep(currentPlannerStep);

        plannerForm.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }

}


// =========================================
// RETURN TO THE PREVIOUS STEP
// =========================================

function previousPlannerStep() {

    if (currentPlannerStep > 0) {

        currentPlannerStep--;

        showPlannerStep(currentPlannerStep);

        plannerForm.scrollIntoView({

            behavior: "smooth",

            block: "start"

        });

    }

}


// =========================================
// POPULATE EXISTING TOUR PACKAGES
// =========================================

function populatePlannerPackages() {

    // Reuse the existing tourPackages array.

    for (let i = 0; i < tourPackages.length; i++) {

        const tour = tourPackages[i];

        const option = document.createElement("option");

        option.value = tour.id;

        option.textContent =

            tour.name + " - " +

            formatPackagePrice(tour.price);

        plannerPackage.appendChild(option);

    }

}


// =========================================
// SHOW OR HIDE PACKAGE SELECTION
// =========================================

function updatePlannerTripType() {

    if (plannerTripType.value === "Curated package") {

        plannerPackageField.hidden = false;

        plannerPackage.required = true;

    } else {

        plannerPackageField.hidden = true;

        plannerPackage.required = false;

        plannerPackage.value = "";

    }

}


// =========================================
// AUTOFILL SELECTED PACKAGE DETAILS
// =========================================

function selectPlannerPackage() {

    const selectedPackage = plannerPackage.value;

    for (let i = 0; i < tourPackages.length; i++) {

        const tour = tourPackages[i];

        if (tour.id === selectedPackage) {

            plannerDestination.value = tour.destination;

            plannerBudget.value = tour.price;

            document.getElementById("planner-flights").value =

                "No, land package only";

            calculatePlannerBudget();

            break;

        }

    }

}


// =========================================
// CALCULATE GROUP BUDGET
// =========================================

function calculatePlannerBudget() {

    const adults = Number(plannerAdults.value);

    const children = Number(plannerChildren.value);

    const totalTravellers = adults + children;

    const budget = Number(plannerBudget.value);


    if (plannerBudget.value === "") {

        plannerGroupBudget.textContent = "Not specified";

        return;

    }


    if (!plannerBudget.checkValidity()) {

        plannerGroupBudget.textContent = "Enter a valid budget";

        return;

    }


    const totalBudget = totalTravellers * budget;


    plannerGroupBudget.textContent =

        "₹" + Math.round(totalBudget).toLocaleString("en-IN");

}


// =========================================
// GET SELECTED TRAVEL INTERESTS
// =========================================

function getPlannerInterests() {

    const interestOptions = document.querySelectorAll(

        'input[name="planner-interest"]'

    );

    let selectedInterests = [];


    for (let i = 0; i < interestOptions.length; i++) {

        if (interestOptions[i].checked) {

            selectedInterests.push(

                interestOptions[i].value

            );

        }

    }


    if (selectedInterests.length === 0) {

        return "Open to suggestions";

    }

    return selectedInterests.join(", ");

}


// =========================================
// FORMAT TRAVEL DATES
// =========================================

function formatPlannerDate(dateValue) {

    if (dateValue === "") {

        return "Flexible / Not decided";

    }

    const date = new Date(dateValue + "T00:00:00");

    return date.toLocaleDateString("en-IN", {

        day: "numeric",

        month: "long",

        year: "numeric"

    });

}


// =========================================
// READ FORM VALUES
// =========================================

function getPlannerValue(elementId) {

    const field = document.getElementById(elementId);

    if (field.value.trim() === "") {

        return "Not specified";

    }

    return field.value.trim();

}


// =========================================
// GENERATE PERSONALISED TRIP SUMMARY
// =========================================

function generatePlannerSummary() {

    calculatePlannerBudget();


    // Read traveller information.

    const adults = Number(plannerAdults.value);

    const children = Number(plannerChildren.value);

    const totalTravellers = adults + children;


    // Read the selected package name.

    let packageName = "Not applicable";

    if (

        plannerTripType.value === "Curated package" &&

        plannerPackage.value !== ""

    ) {

        packageName =

            plannerPackage.options[
                plannerPackage.selectedIndex
            ].textContent;

    }


    // Calculate trip duration.

    let tripDuration = "Flexible / Not decided";


    if (plannerStartDate.value && plannerEndDate.value) {

        const start = new Date(plannerStartDate.value);

        const end = new Date(plannerEndDate.value);

        const difference = end - start;

        const nights = Math.round(

            difference / (1000 * 60 * 60 * 24)

        );

        const days = nights + 1;

        tripDuration =

            days + " day(s) / " + nights + " night(s)";

    }


    // Format the budget.

    let individualBudget = "Not specified";


    if (plannerBudget.value !== "") {

        individualBudget =

            "₹" + Number(plannerBudget.value)
                .toLocaleString("en-IN");

    }


    // Organise the summary into groups.

    const summaryGroups = [

        {

            heading: "Your Destination",

            rows: [

                ["Trip type", plannerTripType.value],

                ["Selected package", packageName],

                ["Destination",
                    getPlannerValue("planner-destination")],

                ["Departure city",
                    getPlannerValue("planner-departure")]

            ]

        },

        {

            heading: "Travel Preferences",

            rows: [

                ["Departure",
                    formatPlannerDate(plannerStartDate.value)],

                ["Return",
                    formatPlannerDate(plannerEndDate.value)],

                ["Duration", tripDuration],

                ["Adults", adults],

                ["Children", children],

                ["Total travellers", totalTravellers],

                ["Travelling with",
                    getPlannerValue("planner-group")],

                ["Accommodation",
                    getPlannerValue("planner-accommodation")],

                ["Interests", getPlannerInterests()]

            ]

        },

        {

            heading: "Your Budget",

            rows: [

                ["Budget per person", individualBudget],

                ["Estimated group budget",
                    plannerGroupBudget.textContent],

                ["Budget flexibility",
                    getPlannerValue("planner-budget-flexibility")],

                ["Flights",
                    getPlannerValue("planner-flights")]

            ]

        },

        {

            heading: "Personal Details",

            rows: [

                ["Name",
                    getPlannerValue("planner-name")],

                ["Email",
                    getPlannerValue("planner-email")],

                ["Phone",
                    getPlannerValue("planner-phone")],

                ["Special requests",
                    getPlannerValue("planner-requests")]

            ]

        }

    ];


    // Clear the previous summary.

    plannerSummary.innerHTML = "";


    // Prepare a plain-text version for copying.

    plannerSummaryText =

        "SIMPLY OFFBEAT HOLIDAYS\n" +

        "PERSONALISED TRAVEL ENQUIRY DRAFT\n\n";


    // Create the summary groups.

    for (let i = 0; i < summaryGroups.length; i++) {

        const group = summaryGroups[i];

        const groupContainer =

            document.createElement("div");

        groupContainer.className = "planner-summary-group";


        const heading = document.createElement("h4");

        heading.textContent = group.heading;

        groupContainer.appendChild(heading);


        plannerSummaryText += group.heading + "\n";


        // Create the individual summary rows.

        for (let j = 0; j < group.rows.length; j++) {

            const row = document.createElement("div");

            row.className = "planner-summary-row";


            const label = document.createElement("span");

            label.className = "planner-summary-label";

            label.textContent = group.rows[j][0];


            const value = document.createElement("span");

            value.className = "planner-summary-value";

            value.textContent = group.rows[j][1];


            row.appendChild(label);

            row.appendChild(value);

            groupContainer.appendChild(row);


            plannerSummaryText +=

                group.rows[j][0] + ": " +

                group.rows[j][1] + "\n";

        }


        plannerSummary.appendChild(groupContainer);

        plannerSummaryText += "\n";

    }


    // Add a disclaimer to both versions.

    const summaryDisclaimer =

        "This is an enquiry draft generated by an academic " +

        "website prototype. No booking or enquiry has been submitted. " +

        "All prices and arrangements require confirmation.";


    const disclaimer = document.createElement("p");

    disclaimer.className = "tool-disclaimer";

    disclaimer.textContent = summaryDisclaimer;

    plannerSummary.appendChild(disclaimer);


    plannerSummaryText += summaryDisclaimer;

    plannerCopyStatus.textContent = "";

}


// =========================================
// COPY TRIP SUMMARY
// =========================================

function copyPlannerSummary() {

    if (navigator.clipboard && window.isSecureContext) {

        navigator.clipboard.writeText(plannerSummaryText)

            .then(function () {

                plannerCopyStatus.textContent =

                    "Trip summary copied successfully.";

            })

            .catch(function () {

                plannerCopyStatus.textContent =

                    "Unable to copy automatically. " +

                    "Please select and copy the summary manually.";

            });

    } else {

        plannerCopyStatus.textContent =

            "Please select the summary text and press Command + C " +

            "or Ctrl + C to copy it.";

    }

}


// =========================================
// RESTART THE PLANNER
// =========================================

function restartTripPlanner() {

    const restartConfirmed = confirm(

        "Start a new trip plan? Your current details will be cleared."

    );

    if (restartConfirmed) {

        plannerForm.reset();

        plannerSummary.innerHTML = "";

        plannerSummaryText = "";

        plannerCopyStatus.textContent = "";

        currentPlannerStep = 0;

        updatePlannerTripType();

        calculatePlannerBudget();

        showPlannerStep(currentPlannerStep);

    }

}


// =========================================
// RECEIVE INFORMATION FROM OTHER PAGES
// =========================================

function receivePlannerInformation() {

    const parameters = new URLSearchParams(

        window.location.search

    );


    // Receive a destination.

    const receivedDestination = parameters.get("destination");

    if (receivedDestination) {

        plannerDestination.value = receivedDestination;

    }


    // Receive a selected tour package.

    const receivedPackage = parameters.get("package");

    if (receivedPackage) {

        plannerTripType.value = "Curated package";

        updatePlannerTripType();

        plannerPackage.value = receivedPackage;

        if (plannerPackage.value !== "") {

            selectPlannerPackage();

        } else {

            plannerTripType.value = "Customised holiday";

            updatePlannerTripType();

        }

    }


    // Receive the calculated budget.

    const receivedBudget = parameters.get("budget");

    if (

        receivedBudget !== null &&

        receivedBudget.trim() !== "" &&

        Number.isFinite(Number(receivedBudget)) &&

        Number(receivedBudget) >= 0

    ) {

        plannerBudget.value = Math.round(

            Number(receivedBudget)

        );

    }


    // Receive the number of travellers.

    const receivedTravellers =

        Number(parameters.get("travellers"));

    if (

        Number.isInteger(receivedTravellers) &&

        receivedTravellers >= 1 &&

        receivedTravellers <= 100

    ) {

        plannerAdults.value = receivedTravellers;

        plannerChildren.value = 0;

    }


    // Receive travel interests.

    const receivedInterest = parameters.get("interest");

    if (receivedInterest) {

        const interestOptions = document.querySelectorAll(

            'input[name="planner-interest"]'

        );

        for (let i = 0; i < interestOptions.length; i++) {

            if (

                interestOptions[i].value.toLowerCase() ===

                receivedInterest.toLowerCase()

            ) {

                interestOptions[i].checked = true;

            }

        }

    }

    calculatePlannerBudget();

}


// =========================================
// PLANNER EVENT LISTENERS
// =========================================

if (plannerForm) {

    // Prevent accidental form submission.

    plannerForm.addEventListener(

        "submit",

        function (event) {

            event.preventDefault();

        }

    );


    // Populate the package dropdown.

    populatePlannerPackages();


    // Set the minimum departure date to today.

    const today = new Date();

    const todayYear = today.getFullYear();

    const todayMonth = String(

        today.getMonth() + 1

    ).padStart(2, "0");

    const todayDay = String(

        today.getDate()

    ).padStart(2, "0");


    const minimumDate =

        todayYear + "-" + todayMonth + "-" + todayDay;


    plannerStartDate.min = minimumDate;

    plannerEndDate.min = minimumDate;


    // Update the minimum return date.

    plannerStartDate.addEventListener(

        "change",

        function () {

            plannerEndDate.min =

                plannerStartDate.value || minimumDate;

        }

    );


    // Activate the navigation buttons.

    plannerNext.addEventListener(

        "click",

        nextPlannerStep

    );

    plannerBack.addEventListener(

        "click",

        previousPlannerStep

    );


    // Activate package selection.

    plannerTripType.addEventListener(

        "change",

        updatePlannerTripType

    );

    plannerPackage.addEventListener(

        "change",

        selectPlannerPackage

    );


    // Update the group budget automatically.

    plannerBudget.addEventListener(

        "input",

        calculatePlannerBudget

    );

    plannerAdults.addEventListener(

        "input",

        calculatePlannerBudget

    );

    plannerChildren.addEventListener(

        "input",

        calculatePlannerBudget

    );


    // Activate the copy button.

    plannerCopy.addEventListener(

        "click",

        copyPlannerSummary

    );


    // Activate the print button.

    plannerPrint.addEventListener(

        "click",

        function () {

            window.print();

        }

    );


    // Activate the restart button.

    plannerRestart.addEventListener(

        "click",

        restartTripPlanner

    );


    // Initialise the planner.

    updatePlannerTripType();

    receivePlannerInformation();

    showPlannerStep(currentPlannerStep);

}

// =========================================
// ABOUT US PAGE - FAQ ACCORDION
// =========================================


// SELECT ALL FAQ QUESTIONS

const companyFaqQuestions =

    document.querySelectorAll(".company-faq-question");


// =========================================
// CLOSE ALL FAQ ITEMS
// =========================================

function closeCompanyFaqs() {

    for (let i = 0; i < companyFaqQuestions.length; i++) {

        const question = companyFaqQuestions[i];

        const faqItem = question.parentElement;

        const answer = faqItem.querySelector(
            ".company-faq-answer"
        );

        const icon = question.querySelector(
            ".company-faq-icon"
        );


        // Hide the answer.

        answer.hidden = true;


        // Remove the open class.

        faqItem.classList.remove("open");


        // Change the icon to a plus sign.

        icon.textContent = "+";


        // Update the accessibility attribute.

        question.setAttribute(
            "aria-expanded",
            "false"
        );

    }

}


// =========================================
// OPEN OR CLOSE A SELECTED FAQ
// =========================================

function toggleCompanyFaq(question) {

    const faqItem = question.parentElement;

    const answer = faqItem.querySelector(
        ".company-faq-answer"
    );

    const icon = question.querySelector(
        ".company-faq-icon"
    );


    // Check whether the selected FAQ
    // is already open.

    const wasOpen = faqItem.classList.contains("open");


    // Close all existing FAQ items.

    closeCompanyFaqs();


    // Open the selected FAQ only if
    // it was previously closed.

    if (!wasOpen) {

        answer.hidden = false;

        faqItem.classList.add("open");

        icon.textContent = "−";

        question.setAttribute(
            "aria-expanded",
            "true"
        );

    }

}


// =========================================
// FAQ EVENT LISTENERS
// =========================================

if (companyFaqQuestions.length > 0) {

    for (let i = 0; i < companyFaqQuestions.length; i++) {

        const question = companyFaqQuestions[i];

        question.addEventListener(

            "click",

            function () {

                toggleCompanyFaq(question);

            }

        );

    }

}