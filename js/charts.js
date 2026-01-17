let viewsChart, sourceChart, deviceChart;

function renderCharts(data) {
  const labels = data.map(d => d.date.toLocaleDateString());
  const views = data.map(d => d.views);

  viewsChart?.destroy();
  sourceChart?.destroy();
  deviceChart?.destroy();

  viewsChart = new Chart(document.getElementById("viewsChart"), {
    type: "line",
    data: { labels, datasets: [{ label: "Page Views", data: views }] }
  });

  const sources = {};
  data.forEach(d => sources[d.source] = (sources[d.source] || 0) + 1);

  sourceChart = new Chart(document.getElementById("sourceChart"), {
    type: "bar",
    data: { labels: Object.keys(sources), datasets: [{ data: Object.values(sources) }] }
  });

  const devices = {};
  data.forEach(d => devices[d.device] = (devices[d.device] || 0) + 1);

  deviceChart = new Chart(document.getElementById("deviceChart"), {
    type: "pie",
    data: { labels: Object.keys(devices), datasets: [{ data: Object.values(devices) }] }
  });
}