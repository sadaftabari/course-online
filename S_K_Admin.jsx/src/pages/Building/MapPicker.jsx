import { useFormikContext } from "formik";
import { useEffect, useRef } from "react";

export const MapPicker = () => {
    const mapRef = useRef(null);
    const mapInstance = useRef(null);
    const marker = useRef(null);

    const { setFieldValue, values } = useFormikContext();

    useEffect(() => {
        if (!window.neshan || !mapRef.current) return;

        const initializeMap = () => {
            if (!mapRef.current || !window.neshan) return;

            if (mapInstance.current) {
                mapInstance.current.remove();
                mapInstance.current = null;
            }

            mapInstance.current = new window.neshan.Map({
                mapType: window.neshan.Map.mapTypes.neshanVector,
                element: mapRef.current,
                center: [values.latitude || 35.6997, values.longitude || 51.3380],
                zoom: 14,
            });

            mapInstance.current.on("click", (event) => {
                const lat = event.latlng.lat;
                const lng = event.latlng.lng;

                setFieldValue("latitude", lat);
                setFieldValue("longitude", lng);

                if (marker.current) {
                    marker.current.remove();
                }

                marker.current = new window.neshan.Marker({
                    map: mapInstance.current,
                    position: [lat, lng],
                });
            });

            if (typeof mapInstance.current.invalidateSize === "function") {
                window.setTimeout(() => mapInstance.current.invalidateSize(), 150);
            }
        };

        const frameId = window.requestAnimationFrame(() => {
            window.setTimeout(initializeMap, 100);
        });

        const handleResize = () => {
            if (mapInstance.current && typeof mapInstance.current.invalidateSize === "function") {
                mapInstance.current.invalidateSize();
            }
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.cancelAnimationFrame(frameId);
            window.removeEventListener("resize", handleResize);
            if (marker.current) {
                marker.current.remove();
            }
            if (mapInstance.current) {
                mapInstance.current.remove();
            }
        };
    }, [setFieldValue, values.latitude, values.longitude]);

    return (
        <div
            ref={mapRef}
            style={{
                width: "100%",
                height: "400px",
                borderRadius: "10px",
            }}
        />
    );
};