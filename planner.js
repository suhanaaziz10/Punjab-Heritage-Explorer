function makePlan() {
  const city = document.getElementById("city").value;
  const days = document.getElementById("days").value;
  const budget = document.getElementById("budget").value;
  document.getElementById("planResult").innerHTML = 
    <div style="background:#f8f5f0; padding:16px; border-radius:8px;">
      <h4>Your ${days} Day Trip to ${city}</h4>
      <p style="margin-top:8px;">Budget: Rs ${budget}</p>
      <p>Day 1: Main Fort + Mosque visit</p>
      <p>Day 2: Museum + Local Bazaar</p>
      <p><b>Estimated Cost:</b> Rs ${Math.round(budget * 0.8)}</p>
    </div>;
}