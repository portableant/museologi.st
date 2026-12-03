import React from "react"
import {MapContainer, TileLayer, Marker, Popup} from "react-leaflet"
import PropTypes from "prop-types";
import 'leaflet/dist/leaflet.css';

import L from 'leaflet';

const Map = ({geo_lon = 11.081284, geo_lat = 52.370216}) => {
    const coordinateLabel = `${geo_lat.toFixed(5)}°, ${geo_lon.toFixed(5)}°`;
    const mapIcon = L.divIcon({
        className: "location-marker",
        html: '<span aria-hidden="true"></span>',
        iconSize: [28, 36],
        iconAnchor: [14, 34],
        popupAnchor: [0, -30],
    });

    return (
        <section className="location-module" aria-labelledby="location-heading">
            <div className="location-heading">
                <div>
                    <p className="section-eyebrow">Geographic context</p>
                    <h2 id="location-heading">Location</h2>
                </div>
                <p className="location-coordinates">{coordinateLabel}</p>
            </div>
            <div className="location-map">
                <MapContainer
                    center={[geo_lat, geo_lon]}
                    zoom={15}
                    scrollWheelZoom={false}
                    zoomControl={true}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <Marker position={[geo_lat, geo_lon]} icon={mapIcon}>
                        <Popup>
                            Location associated with this page
                        </Popup>
                    </Marker>
                </MapContainer>
                <a
                    className="location-external-link"
                    href={`https://www.openstreetmap.org/?mlat=${geo_lat}&mlon=${geo_lon}#map=16/${geo_lat}/${geo_lon}`}
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    Open in OpenStreetMap <span aria-hidden="true">↗</span>
                </a>
            </div>
        </section>
    )
}

Map.propTypes = {
    geo_lat: PropTypes.number,
    geo_lon: PropTypes.number,
}

export default Map