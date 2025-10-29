import React, { useState, useEffect, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  Polyline,
  Marker,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import { calculateSpeedKmH } from "./utils";
import "leaflet/dist/leaflet.css";

const carIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/744/744465.png",
  iconSize: [38, 38],
  iconAnchor: [19, 19],
});

function VehicleMarker({ position, icon }) {
  const map = useMap();
  useEffect(() => {
    map.setView(position);
  }, [position, map]);
  return <Marker position={position} icon={icon} />;
}

const VehicleMap = () => {
  const [routeData, setRouteData] = useState([]);
  const [position, setPosition] = useState([17.385044, 78.486671]);
  const [speed, setSpeed] = useState("0.00");
  const [isPlaying, setIsPlaying] = useState(true);
  const indexRef = useRef(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    const data = [];
    let lat = 17.385044;
    let lng = 78.486671;

    for (let i = 0; i < 100; i++) {
      lat += (Math.random() - 0.5) * 0.0008;
      lng += (Math.random() - 0.5) * 0.0008;
      data.push({
        lat,
        lng,
        timestamp: new Date(Date.now() + i * 2000).toISOString(),
      });
    }
    setRouteData(data);
  }, []);

  useEffect(() => {
    if (routeData.length === 0) return;

    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        indexRef.current += 1;
        if (indexRef.current < routeData.length) {
          const nextPoint = routeData[indexRef.current];
          setPosition([nextPoint.lat, nextPoint.lng]);
          setSpeed(calculateSpeedKmH(indexRef.current, routeData));
        } else {
          clearInterval(intervalRef.current);
        }
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isPlaying, routeData]);

  return (
    <div className="relative w-full h-screen">
      <MapContainer
        center={position}
        zoom={15}
        scrollWheelZoom={true}
        className="h-full w-full z-0"
      >
        <TileLayer
          attribution="© OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {routeData.length > 0 && (
          <Polyline
            positions={routeData.map((p) => [p.lat, p.lng])}
            color="blue"
          />
        )}
        <VehicleMarker position={position} icon={carIcon} />
      </MapContainer>

      {/* ✅ Overlay UI Fix */}
      <div
        className="absolute top-5 left-5 z-[99999] bg-white p-4 rounded-lg shadow-lg border border-gray-300"
        style={{
          pointerEvents: "auto",
          zIndex: 99999,
          position: "absolute",
        }}
      >
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="bg-blue-600 text-white font-semibold px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          {isPlaying ? "Pause" : "Play"}
        </button>

        <div className="mt-3 text-sm text-gray-800">
          <p>
            <strong>Speed:</strong> {speed} km/h
          </p>
          <p>
            <strong>Lat:</strong> {position[0].toFixed(5)}
          </p>
          <p>
            <strong>Lng:</strong> {position[1].toFixed(5)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default VehicleMap;
