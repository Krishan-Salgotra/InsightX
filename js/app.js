function updateDashboard(days) {
  const data = filterByDays(days);
  const kpis = calculateKPIs(data);

  document.getElementById("views").textContent = kpis.views;
  document.getElementById("users").textContent = kpis.users;
  document.getElementById("sessions").textContent = kpis.sessions;
  document.getElementById("bounce").textContent = kpis.bounce + "%";

  renderCharts(data);
}

document.getElementById("year").textContent = new Date().getFullYear();
updateDashboard(7);