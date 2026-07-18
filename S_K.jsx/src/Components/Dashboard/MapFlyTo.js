import { useMap } from "react-leaflet";
import { useEffect } from "react";

const MapFlyTo = ({ position }) => {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.flyTo([position.lat, position.lng], 14);
    }
  }, [position]);

  return null;
};

export default MapFlyTo;