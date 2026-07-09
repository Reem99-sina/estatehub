"use client";

import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";

import "leaflet/dist/leaflet.css";
import { useEffect } from "react";

type Props = {
  value: {lat:number,lng:number};
  onChange: (location: {lat:number,lng:number}) => void;
};

function LocationMarker({ value, onChange }: Props) {
  useMapEvents({
    click(e) {
      onChange(e.latlng);
    },
  });

  return <Marker position={value} />;
}
function ChangeView({ value }: { value: {lat:number,lng:number} }) {
  const map = useMap();

  useEffect(() => {
    map.setView(value, map.getZoom());
  }, [value, map]);

  return null;
}
export default function LocationPicker({ value, onChange }: Props) {
  return (
    <MapContainer
      center={value}
      zoom={13}
      className="h-80 w-full rounded-xl"
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
<ChangeView value={value} />
      <LocationMarker value={value} onChange={onChange} />
    </MapContainer>
  );
}

