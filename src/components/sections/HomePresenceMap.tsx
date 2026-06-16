"use client";

import React from "react";
import L from "leaflet";
import presenceData from "./homePresenceData.json";

export default function HomePresenceMap() {
  const mapRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!mapRef.current) {
      return;
    }

    const map = L.map(mapRef.current, {
      attributionControl: false,
      center: [46.7, 2.6],
      maxZoom: 9,
      minZoom: 5,
      scrollWheelZoom: false,
      zoom: 6,
    });

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    presenceData.offices.forEach((office) => {
      L.circleMarker([office.coordinates.lat, office.coordinates.lng], {
        color: "#ffffff",
        fillColor: "#6c8dd6",
        fillOpacity: 0.95,
        opacity: 1,
        radius: 10,
        weight: 3,
      })
        .bindPopup(
          `<strong>${office.name}</strong><br>${office.address}<br>${office.department}`,
        )
        .addTo(map);
    });

    presenceData.salesRepresentatives.forEach((sales) => {
      L.circleMarker([sales.coordinates.lat, sales.coordinates.lng], {
        color: "#204187",
        fillColor: "#ffffff",
        fillOpacity: 0.92,
        opacity: 1,
        radius: 7,
        weight: 3,
      })
        .bindPopup(
          `<strong>${sales.name}</strong><br>${sales.department}<br> ${sales.base}`,
        )
        .addTo(map);
    });

    return () => {
      map.remove();
    };
  }, []);

  return <div ref={mapRef} className="size-full" />;
}
