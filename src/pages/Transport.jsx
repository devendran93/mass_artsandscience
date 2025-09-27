import { MapContainer, TileLayer, Marker, Tooltip } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Custom bus stop marker icon
const busIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [35, 35],
});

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
    <div className="max-w-7xl mx-auto p-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#640D5F] to-[#0B2E33] text-white rounded-xl p-10 shadow-md mb-12">
        <h1 className="text-4xl font-bold text-center">College Transport</h1>
      </div>

      {/* Description */}
      <p className="text-gray-700 text-justify font-medium mb-8">
        Our college operates its own bus service for the convenience of staff and students coming from various parts of the city. This facility ensures everyone reaches the campus on time safely and comfortably.
      </p>

      {/* Bus Stops */}
      <div className="bg-fuchsia-50 p-6 rounded-lg shadow-md mb-8">
        <h2 className="text-3xl font-bold text-fuchsia-700 mb-4 text-center">🚏 Bus Routes & Stops</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-gray-800 font-medium list-disc list-inside">
          {busStops.map((stop, index) => (
            <li key={index}>{stop.name}</li>
          ))}
        </ul>
      </div>

      {/* Map */}
      <div className="rounded-lg overflow-hidden shadow-lg">
        <MapContainer
          center={[10.93, 79.3]}
          zoom={10}
          className="w-full h-[450px]"
          scrollWheelZoom={false}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {busStops.map((stop, index) => (
            <Marker key={index} position={[stop.lat, stop.lng]} icon={busIcon}>
              <Tooltip direction="top" offset={[0, -15]} opacity={1} permanent>
                <strong>{stop.name}</strong>
              </Tooltip>
            </Marker>
          ))}
        </MapContainer>
      </div>

      {/* Notes / Info */}
      <div className="bg-fuchsia-50 p-6 rounded-lg shadow-md mt-8 text-gray-800">
        <h2 className="text-2xl font-bold text-fuchsia-700 mb-3">📝 Notes</h2>
        <ul className="list-disc list-inside space-y-2">
          <li>Buses are maintained regularly for safety and comfort.</li>
          <li>Students should follow rules and seating arrangements inside buses.</li>
          <li>The transport schedule is strictly followed to avoid delays.</li>
          <li>For any issues regarding buses, contact the transport office on campus.</li>
        </ul>
      </div>
    </div>
  );
};

export default Transport;
