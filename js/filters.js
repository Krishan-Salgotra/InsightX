document.getElementById("dateRange").addEventListener("change", e => {
  updateDashboard(+e.target.value);
});