import {
    MapContainer,
    TileLayer,
    Circle,
    CircleMarker,
    Popup
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

export default function NearbyMap({
    coordinates,
    rayon,
    interventions = []
}) {
    if (coordinates?.length !== 2) {
        return <p>Veuillez enregistrer votre position.</p>;
    }

    const center = [coordinates[1], coordinates[0]];

    return (
        <MapContainer
            key={coordinates.join(",")}
            center={center}
            zoom={12}
            style={{ height: "450px", width: "100%" }}
        >
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution="&copy; OpenStreetMap contributors"
            />

            <Circle
                center={center}
                radius={Number(rayon) * 1000}
                pathOptions={{
                    color: "#2563eb",
                    fillOpacity: 0.12
                }}
            />

            <CircleMarker
                center={center}
                radius={9}
                pathOptions={{ color: "blue" }}
            >
                <Popup>Ma position</Popup>
            </CircleMarker>

            {interventions.map(intervention => (
                <CircleMarker
                    key={intervention._id}
                    center={[
                        intervention.localisation.coordinates[1],
                        intervention.localisation.coordinates[0]
                    ]}
                    radius={8}
                    pathOptions={{ color: "green" }}
                >
                    <Popup>
                        <strong>{intervention.titre}</strong>
                        <p>{intervention.site}</p>
                        <p>{intervention.distanceKm.toFixed(2)} km</p>
                    </Popup>
                </CircleMarker>
            ))}

        </MapContainer>
    );
}