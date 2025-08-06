import { MapContainer, TileLayer, Marker, Tooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Custom bus stop marker icon
const busIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png", // Bus icon
  iconSize: [35, 35], // Bigger icon for better visibility
});

// List of bus stops with coordinates
const busStops = [
  { name: "Kabisthalam", lat: 10.8439, lng: 79.3069 },
  { name: "Papanasam", lat: 10.9281, lng: 79.2844 },
  { name: "Avoor", lat: 10.9650, lng: 79.2976 },
  { name: "Thirupurampiyam", lat: 10.9593, lng: 79.3331 },
  { name: "Neelathanallur", lat: 10.9442, lng: 79.3742 },
  { name: "Patteeswaram", lat: 10.9309, lng: 79.3706 },
  { name: "Kodavasal", lat: 10.9028, lng: 79.5258 },
  { name: "Natchiyarkovil", lat: 10.8754, lng: 79.4428 },
  { name: "S.Pudhur", lat: 10.8654, lng: 79.4820 },
  { name: "Thirunageswaram", lat: 10.8602, lng: 79.4821 },
  { name: "Mayiladuthurai", lat: 11.1013, lng: 79.6553 },
  { name: "Kuttalam", lat: 11.0560, lng: 79.5745 },
  { name: "Aduthurai", lat: 10.9932, lng: 79.4753 },
  { name: "Vaanathirajapuram", lat: 10.9865, lng: 79.4950 },
  { name: "Thugili", lat: 10.9736, lng: 79.5254 },
  { name: "Kanjanoor", lat: 10.9657, lng: 79.5453 },
  { name: "Suriyanarkovil", lat: 10.9605, lng: 79.5571 },
  { name: "Manalmedu", lat: 10.9360, lng: 79.6030 },
  { name: "Pandanallur", lat: 10.9203, lng: 79.6036 },
  { name: "Jayamkondam", lat: 11.2161, lng: 79.3631 },
  { name: "Lower Anaicut", lat: 10.8782, lng: 79.3912 },
  { name: "Needamangalam", lat: 10.7724, lng: 79.6174 },
  { name: "Alangudi", lat: 10.5792, lng: 79.4421 },
  { name: "Valangaiman", lat: 10.8728, lng: 79.3975 },
];


const Transport = () => {
  return (
    <div className="bg-white max-w-7xl justify-self-center p-6 ">
      <h1 className="text-4xl font-bold text-center text-black mb-6">🚌 College Transport</h1>
      <p className="font-semibold text-gray-700 text-start mb-4">
      Our college is running its own bus, for the benefit of the staff member and students coming from various parts of the city. Because of this transport facility, all are reaching their destination on time.
      </p>

      <div className="p-6 text-center mb-6">
        <h2 className="text-3xl font-bold text-black mb-4">🚏 Bus Routes</h2>

        {/* Responsive Bus Stop List */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 font-bold text-gray-800 text-md list-disc list-inside justify-center">
          {[
            "Kabisthalam", "Papanasam", "Avoor", "Thirupurampiyam", "Neelathanallur",
            "Patteeswaram", "Kodavasal", "Natchiyarkovil", "S.Pudhur", "Thirunageswaram",
            "Mayiladuthurai", "Kuttalam", "Aduthurai", "Vaanathirajapuram", "Thugili",
            "Kanjanoor", "Suriyanarkovil", "Manalmedu", "Pandanallur", "Jayamkondam",
            "Lower Anaicut", "Needamangalam", "Alangudi", "Valangaiman"
          ].map((stop, index) => (
            <li key={index} className="text-left pl-4">{stop}</li>
          ))}
        </ul>
      </div>


      {/* Map Container */}
      <MapContainer center={[10.93, 79.3]} zoom={10} className="h-[400px] w-full shadow-lg border rounded-lg relative z-0 ">
        {/* OpenStreetMap Tile */}
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {/* Bus Stop Markers with Labels */}
        {busStops.map((stop, index) => (
          <Marker key={index} position={[stop.lat, stop.lng]} icon={busIcon}>
            <Tooltip direction="top" offset={[0, -15]} opacity={1} permanent>
              <strong>{stop.name}</strong>
            </Tooltip>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default Transport;