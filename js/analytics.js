function filterByDays(days) {
  return analyticsData.slice(-days);
}

function calculateKPIs(data) {
  return {
    views: data.reduce((s, d) => s + d.views, 0),
    users: data.reduce((s, d) => s + d.users, 0),
    sessions: data.reduce((s, d) => s + d.sessions, 0),
    bounce: Math.round(data.reduce((s, d) => s + d.bounce, 0) / data.length)
  };
}