function calculateDistanceKm(lat1, lon1, lat2, lon2) {
  const dLat = lat2 - lat1;
  const dLon = lon2 - lon1;
  return Math.sqrt(dLat * dLat + dLon * dLon) * 111.32;
}

export function calculateSpeedKmH(currentIndex, routeData) {
  if (currentIndex === 0 || routeData.length <= 1) return "0.00";
  const curr = routeData[currentIndex];
  const prev = routeData[currentIndex - 1];
  const distanceKm = calculateDistanceKm(
    prev.lat,
    prev.lng,
    curr.lat,
    curr.lng
  );
  const timeDiffHr =
    (new Date(curr.timestamp) - new Date(prev.timestamp)) / (1000 * 60 * 60);
  const speed = distanceKm / timeDiffHr;
  return speed ? speed.toFixed(2) : "0.00";
}
