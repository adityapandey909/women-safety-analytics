import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Circle,
} from "react-leaflet";
import L from "leaflet";

const dangerIcon = new L.Icon({
  iconUrl:
    "https://cdn-icons-png.flaticon.com/512/564/564619.png",
  iconSize: [38, 38],
});

const incidents = [
  {
    id: 1,
    position: [28.6139, 77.2090],
    title: "Harassment Report",
    severity: "High",
    category: "Harassment",
    time: "5 mins ago",
  },

  {
    id: 2,
    position: [28.7041, 77.1025],
    title: "Unsafe Area",
    severity: "Medium",
    category: "Unsafe Zone",
    time: "12 mins ago",
  },

  {
    id: 3,
    position: [28.5355, 77.3910],
    title: "Night Safety Alert",
    severity: "High",
    category: "Night Risk",
    time: "18 mins ago",
  },

  {
    id: 4,
    position: [28.4595, 77.0266],
    title: "SOS Triggered",
    severity: "Critical",
    category: "Emergency",
    time: "2 mins ago",
  },

  {
    id: 5,
    position: [28.4089, 77.3178],
    title: "Assault Reported",
    severity: "Critical",
    category: "Assault",
    time: "25 mins ago",
  },

  {
    id: 6,
    position: [28.6692, 77.4538],
    title: "Unsafe Cab Activity",
    severity: "Medium",
    category: "Transport",
    time: "34 mins ago",
  },

  {
    id: 7,
    position: [28.4744, 77.5040],
    title: "Stalking Complaint",
    severity: "High",
    category: "Stalking",
    time: "42 mins ago",
  },

  {
    id: 8,
    position: [28.6280, 77.3649],
    title: "Emergency Alert",
    severity: "Critical",
    category: "Emergency",
    time: "7 mins ago",
  },

  {
    id: 9,
    position: [28.5672, 77.2100],
    title: "Crowd Harassment",
    severity: "High",
    category: "Crowd Safety",
    time: "15 mins ago",
  },

  {
    id: 10,
    position: [28.6500, 77.2300],
    title: "High Risk Zone",
    severity: "Medium",
    category: "Risk Zone",
    time: "1 hour ago",
  },
];

const SafetyMap = () => {
  return (
    <div className="min-h-screen bg-[#020617] text-white p-8">

      <h1 className="text-5xl font-black text-purple-400">
        Safety Heatmap
      </h1>

      <div className="mt-10 rounded-3xl overflow-hidden border border-white/10 relative shadow-2xl">

        <MapContainer
          center={[28.6139, 77.209]}
          zoom={11}
          style={{
            height: "700px",
            width: "100%",
          }}
        >

          <TileLayer
            attribution='&copy; OpenStreetMap'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          
            {incidents.map((incident) => (

              <>

                <Circle
                  center={incident.position}
                  radius={incident.severity === "Critical" ? 900 : incident.severity === "High" ? 700 : 500}
                  pathOptions={{
                    color:
                      incident.severity === "Critical"
                        ? "#ef4444"
                        : incident.severity === "High"
                        ? "#f97316"
                        : "#eab308",
                    fillColor:
                      incident.severity === "Critical"
                        ? "#ef4444"
                        : incident.severity === "High"
                        ? "#f97316"
                        : "#eab308",
                    fillOpacity: 0.25,
                  }}
                />

              <Marker
                key={incident.id}
                position={incident.position}
                icon={dangerIcon}
              >

                <Popup>

                  <div className="text-black min-w-[220px]">

                    <h2 className="font-bold text-lg">
                      {incident.title}
                    </h2>

                    <p className="mt-2">
                      Category: {incident.category}
                    </p>

                    <p className="mt-1">
                      Severity: {incident.severity}
                    </p>

                    <p className="mt-1 text-gray-600">
                      {incident.time}
                    </p>

                  </div>

                </Popup>

              </Marker>

              </>

            ))}

        </MapContainer>

        <div className="absolute bottom-8 right-8 bg-[#0F172A]/90 border border-white/10 rounded-2xl p-5 z-[1000] backdrop-blur-xl">

          <h3 className="font-bold mb-4">
            Incident Severity
          </h3>

          <div className="space-y-3 text-sm">

            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-red-500" />
              High Risk
            </div>

            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-yellow-500" />
              Medium Risk
            </div>

            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-blue-500" />
              Emergency SOS
            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default SafetyMap;