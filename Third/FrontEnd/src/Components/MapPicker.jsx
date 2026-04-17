import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  useMap,
} from "react-leaflet";
import axios from "axios";

// Your API keys
const OPENCAGE_API_KEY = "d19185e5c5ed4fcfaa3ebb3f13426164";
const MAPTILER_API_KEY = "V79yFMy2rrOW4dp5gJ0d";

// Marker that responds to map click
const LocationMarker = ({ onSelect }) => {
  const [position, setPosition] = useState(null);

  useMapEvents({
    click(e) {
      const { lat, lng } = e.latlng;
      setPosition(e.latlng);
      onSelect({ lat, lng });
    },
  });

  return position ? <Marker position={position} /> : null;
};

// For map flying to location on search
const MapFlyTo = ({ latLng }) => {
  const map = useMap();
  if (latLng) {
    map.flyTo([latLng.lat, latLng.lng], 16);
  }
  return null;
};

// Main component
const MapPicker = ({ onLocationSelect }) => {
  const [search, setSearch] = useState("");
  const [latLng, setLatLng] = useState(null);
  const [mapStyle, setMapStyle] = useState("streets-v2");
  const mapRef = useRef();

  const handleSearch = async () => {
    try {
      const response = await axios.get(
        `https://api.opencagedata.com/geocode/v1/json?q=${encodeURIComponent(
          search
        )}&key=d19185e5c5ed4fcfaa3ebb3f13426164`
      );

      if (response.data?.results?.length > 0) {
        const { lat, lng } = response.data.results[0].geometry;
        const coords = { lat, lng };
        setLatLng(coords);

        // 📤 Send location to parent
        onLocationSelect({ lat, lng, address: search });
      } else {
        alert("❌ Location not found. Try with more detail.");
      }
    } catch (error) {
      console.error("Geocoding error:", error);
      alert("⚠️ Error fetching location");
    }
  };

  const handleMapClick = (coords) => {
    setLatLng(coords);
    onLocationSelect({ ...coords, address: search });
  };

  return (
    <div className="w-full mx-auto">
      <div style={{ padding: "1rem" }}>
        <h2>📍 Select Your House Location</h2>

        {/* Search Box */}
        <div style={{ marginBottom: "1rem" }}>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Enter full address"
            style={{ padding: "8px", width: "70%", marginRight: "10px" }}
          />
          <button onClick={handleSearch}>Search</button>
        </div>

        {/* Map Style Selector */}
        <div style={{ marginBottom: "1rem" }}>
          <label><strong>🗺️ Choose Map Style: </strong></label>
          <select
            value={mapStyle}
            onChange={(e) => setMapStyle(e.target.value)}
            style={{ padding: "8px", marginLeft: "10px" }}
          >
            <option value="satellite">🛰️ Satellite</option>
            <option value="hybrid">🌐 Hybrid</option>
            <option value="outdoor-v2">🏞️ Outdoor</option>
          </select>
        </div>

        {/* Map */}
        <MapContainer
          center={[22.5937, 78.9629]}
          zoom={5}
          scrollWheelZoom={true}
          style={{ height: "400px", width: "100%" }}
          whenCreated={(mapInstance) => {
            mapRef.current = mapInstance;
          }}
        >
          <TileLayer
            url={`https://api.maptiler.com/maps/${mapStyle}/{z}/{x}/{y}.jpg?key=${MAPTILER_API_KEY}`}
            attribution='© MapTiler © OpenStreetMap contributors'
          />
          <MapFlyTo latLng={latLng} />
          <LocationMarker onSelect={handleMapClick} />
          {latLng && <Marker position={[latLng.lat, latLng.lng]} />}
        </MapContainer>

        {/* Info Section */}
        {latLng && (
          <div style={{ marginTop: "1rem" }}>
            <p><strong>Latitude:</strong> {latLng.lat}</p>
            <p><strong>Longitude:</strong> {latLng.lng}</p>
            <button
              style={{
                marginTop: "10px",
                background: "green",
                color: "white",
                padding: "8px",
              }}
              onClick={() => {
                console.log("📌 Location saved:", {
                  address: search,
                  ...latLng,
                });
                alert("✅ Location saved!");
                e.preventDefault();
              }}
            >
              Save Location
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MapPicker;
