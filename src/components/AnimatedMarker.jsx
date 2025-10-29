import React, { useEffect, useRef } from "react";
import { Marker, useMap } from "react-leaflet";
import L from "leaflet";

const carIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/854/854894.png",
  iconSize: [40, 40],
  iconAnchor: [20, 20],
});

export default function AnimatedMarker({ position, duration = 2000 }) {
  const markerRef = useRef(null);
  const map = useMap();

  useEffect(() => {
    if (markerRef.current && position) {
      const marker = markerRef.current;
      const start = marker.getLatLng();
      const end = L.latLng(position);
      const startTime = performance.now();

      const animate = (time) => {
        const elapsed = time - startTime;
        const progress = Math.min(1, elapsed / duration);
        const lat = start.lat + (end.lat - start.lat) * progress;
        const lng = start.lng + (end.lng - start.lng) * progress;
        marker.setLatLng([lat, lng]);
        if (progress < 1) requestAnimationFrame(animate);
        else marker.setLatLng(end);
      };

      requestAnimationFrame(animate);
      map.panTo(end, { animate: true, duration: 1 });
    }
  }, [position, duration, map]);

  return <Marker ref={markerRef} position={position} icon={carIcon} />;
}
