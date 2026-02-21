import { MapContainer, TileLayer, Marker } from "react-leaflet";
import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../components/Layout";
import "leaflet/dist/leaflet.css";

function MapPage() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/complaints")
      .then((res) => setComplaints(res.data));
  }, []);

  return (
    <Layout>
      <h2>🗺 Smart City Complaint Map</h2>

      <MapContainer
        center={[12.9716, 77.5946]}
        zoom={12}
        style={{ height: "500px", width: "100%" }}
      >
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {complaints.map(
          (c, i) =>
            c.location?.lat && (
              <Marker key={i} position={[c.location.lat, c.location.lng]} />
            ),
        )}
      </MapContainer>
    </Layout>
  );
}

export default MapPage;
