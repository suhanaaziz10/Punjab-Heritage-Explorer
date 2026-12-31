async function loadPlaces(city = "") {
  const url = city ? `http://localhost:3000/api/places/city/${city}` : "http://localhost:3000/api/places";
  const res = await fetch(url);
  const places = await res.json();
  const list = document.getElementById("placesList");
  if (!list) return;
  if (places.length === 0) {
    list.innerHTML = "<p>No data found. Please run seed.js first..</p>";
    return;
  }
  list.innerHTML = places.map(p => `
    <div class="card">
      <img src="${p.image || 'https://images.unsplash.com/photo-1587474260584-136574528ed5'}">
      <div class="card-body">
        <span class="badge">${p.city}</span>
        <h3 style="margin-top:8px;">${p.name}</h3>
        <p>${p.history}</p>
        <p><b>Timing:</b> ${p.timing}</p>
        <p><b>Ticket:</b> Rs ${p.ticket}</p>
      </div>
    </div>`).join("");
}

function filterByCity() {
  const city = document.getElementById("cityFilter").value;
  loadPlaces(city);
}

loadPlaces();