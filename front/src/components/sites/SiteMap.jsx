import {
    MapContainer,
    TileLayer,
    Marker,
    Popup,
    useMapEvents
} from "react-leaflet";

import L from "leaflet";
import "leaflet/dist/leaflet.css";

import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

const icon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34]
});
//ecoute ela lclick et nous donne latitude et longtitude au formulaire auth avec LEAFLET
function MapClick({ onSelect }) {
    useMapEvents({
        click(e) {
            onSelect([e.latlng.lng, e.latlng.lat]);
        }
    });
    return null;
}

export default function SiteMap({
    sites = [],
    coordinates,
    onSelect
}) {
    const center = coordinates?.length === 2
        ? [coordinates[1], coordinates[0]]
        : [31.6295, -7.9811];

    return (
        <MapContainer
            center={center}
            zoom={12}
            style={{ height: "350px", width: "100%" }}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {sites.map(site => (
                <Marker
                    key={site._id}
                    icon={icon}
                    position={[
                        site.localisation.coordinates[1],
                        site.localisation.coordinates[0]
                    ]}
                >
                    <Popup>
                        <strong>{site.nom}</strong>
                        <p>{site.adresse}</p>
                    </Popup>
                </Marker>
            ))}

            {coordinates?.length === 2 && (
                <Marker
                    icon={icon}
                    position={[
                        coordinates[1],
                        coordinates[0]
                    ]}
                />
            )}

            {onSelect && (
                <MapClick onSelect={onSelect} />
            )}
        </MapContainer>
    );
}