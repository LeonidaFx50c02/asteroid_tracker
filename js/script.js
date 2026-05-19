async function loadAsteroids() {
  const date = document.getElementById("dateInput").value;
  const results = document.getElementById("results");
  const loading = document.getElementById("loading");

  results.innerHTML = "";

  if (!date) {
    alert("Seleziona una data!");
    return;
  }

  loading.innerHTML = "Caricamento...";

  //API intestata a Leonida G. 4^B Info creata con https://api.nasa.gov. Prego di non utilizzarla.
  //const API = "GC6tovZF3PmOVnf1NPCotvJegddcC3rRqbotfbhN";
  const API = "DEMO_KEY";

  const url = `https://api.nasa.gov/neo/rest/v1/feed?start_date=${date}&end_date=${date}&api_key=${API}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    const asteroidi = data.near_earth_objects[date];

    loading.innerHTML = "";

    if (asteroidi.length === 0) {
      results.innerHTML = "<p>Nessun asteroide trovato.</p>";
      return;
    }

    asteroidi.forEach(asteroide => {
      const nome = asteroide.name;
      const pericolo = asteroide.is_potentially_hazardous_asteroid;
      const diametro = asteroide.estimated_diameter.meters.estimated_diameter_max.toFixed(2);
      const velocita = parseFloat(asteroide.close_approach_data[0].relative_velocity.kilometers_per_hour).toFixed(0);
      const distanza = parseFloat(asteroide.close_approach_data[0].miss_distance.kilometers).toFixed(0);
      const eyeId = asteroide.name.toLowerCase().replace(/\s+/g, "_").replace(/[()]/g, ""); //il secondo gli spazi, il terzo le parentesi
      const eyeUrl = `https://eyes.nasa.gov/apps/asteroids/#/${eyeId}`;
      const card = document.createElement("div");
      card.classList.add("card");

      card.innerHTML = `
            <h2>${nome}</h2>

            <br>

            <p><strong>Diametro:</strong> ${diametro} m</p>

            <p><strong>Velocità:</strong> ${velocita} km/h</p>

            <p><strong>Distanza:</strong> ${distanza} km</p>

            <br>

            <p class="${pericolo ? 'danger' : 'safe'}">
              ${pericolo ? 'Pericolo alto' : 'Sicuro'}
            </p>

            <br>

            <a href="${eyeUrl}">Visualizza in NASA Eyes 3D</a>
          `;

      results.appendChild(card);
    });

  } catch (error) {

    loading.innerHTML = "";

    results.innerHTML =
      "<p>Errore caricamento dati.</p>";

    console.error(error);
  }
}