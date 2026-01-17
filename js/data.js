const analyticsData = [];

for (let i = 30; i >= 1; i--) {
  analyticsData.push({
    date: new Date(Date.now() - i * 86400000),
    views: Math.floor(Math.random() * 500) + 100,
    users: Math.floor(Math.random() * 200) + 50,
    sessions: Math.floor(Math.random() * 300) + 80,
    bounce: Math.floor(Math.random() * 40) + 20,
    source: ["Direct", "Search", "Social"][Math.floor(Math.random() * 3)],
    device: ["Desktop", "Mobile", "Tablet"][Math.floor(Math.random() * 3)]
  });
}