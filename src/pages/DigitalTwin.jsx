import DigitalTwinMap from "../features/digital-twin/components/DigitalTwinMap";

export default function DigitalTwin() {
  const getMarkerColor = (priority) => {
  switch (priority) {
    case "Critical":
      return redIcon;
    case "High":
      return orangeIcon;
    case "Medium":
      return yellowIcon;
    default:
      return greenIcon;
  }
};

  return (
    <div className="max-w-7xl mx-auto px-6 py-6">
      <h1 className="text-3xl font-bold mb-6">
        Live Digital Twin
      </h1>

      <DigitalTwinMap />
    </div>
  );
}