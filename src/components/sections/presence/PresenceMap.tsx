"use client";

import React from "react";
import L from "leaflet";
import presenceData from "./presenceData.json";

type PresenceMapProps = {
  className?: string;
};

export default function PresenceMap({ className = "size-full" }: PresenceMapProps) {
  const mapRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (!mapRef.current) {
      return undefined;
    }

    const map = L.map(mapRef.current, {
      attributionControl: false,
      center: [46.7, 2.6],
      maxZoom: 9,
      minZoom: 5,
      scrollWheelZoom: false,
      zoom: 6,
    });

    const isTouchScreen = window.matchMedia("(pointer: coarse)").matches;
    const touchTargetRadius = isTouchScreen ? 22 : 16;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    presenceData.offices.forEach((office) => {
      const popupContent = `<strong>${office.name}</strong><br>${office.address}<br>${office.department}`;

      L.circleMarker([office.coordinates.lat, office.coordinates.lng], {
        color: "transparent",
        fillColor: "transparent",
        fillOpacity: 0,
        opacity: 0,
        radius: touchTargetRadius,
        weight: 0,
      })
        .bindPopup(popupContent)
        .addTo(map);

      L.circleMarker([office.coordinates.lat, office.coordinates.lng], {
        color: "#ffffff",
        fillColor: "#6c8dd6",
        fillOpacity: 0.95,
        opacity: 1,
        radius: 10,
        weight: 3,
      })
        .bindPopup(popupContent)
        .addTo(map);
    });

    presenceData.salesRepresentatives.forEach((sales) => {
      const popupContent = `<strong>${sales.name}</strong><br>${sales.department}<br>${sales.base}`;

      L.circleMarker([sales.coordinates.lat, sales.coordinates.lng], {
        color: "transparent",
        fillColor: "transparent",
        fillOpacity: 0,
        opacity: 0,
        radius: touchTargetRadius,
        weight: 0,
      })
        .bindPopup(popupContent)
        .addTo(map);

      L.circleMarker([sales.coordinates.lat, sales.coordinates.lng], {
        color: "#204187",
        fillColor: "#ffffff",
        fillOpacity: 0.92,
        opacity: 1,
        radius: 7,
        weight: 3,
      })
        .bindPopup(popupContent)
        .addTo(map);
    });

    const invalidateSize = () => map.invalidateSize({ animate: false });
    const resizeObserver = new ResizeObserver(invalidateSize);

    resizeObserver.observe(mapRef.current);
    window.setTimeout(invalidateSize, 0);
    window.setTimeout(invalidateSize, 350);

    return () => {
      resizeObserver.disconnect();
      map.remove();
    };
  }, []);

  return <div ref={mapRef} className={className} />;
}
