import React from "react";
import { Marker, Popup } from "react-leaflet";
import L from "leaflet";

export default function ClusteredMarkers({ reports }) {

  const createCustomIcon = (priority) => {

    let color = "green";

    switch (priority) {
      case "Critical":
        color = "red";
        break;

      case "High":
        color = "orange";
        break;

      case "Medium":
        color = "yellow";
        break;

      default:
        color = "green";
    }

    return L.divIcon({
      className: "",
      html: `
        <div
          style="
            width:20px;
            height:20px;
            border-radius:50%;
            background:${color};
            border:3px solid white;
            box-shadow:0 0 8px rgba(0,0,0,.4);
          ">
        </div>
      `,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });
  };

  return (
    <>
      {reports.map((report) => (
        <Marker
          key={report.id}
          position={[
            report.location?.latitude || 28.0229,
            report.location?.longitude || 73.3119,
          ]}
          icon={createCustomIcon(report.impact_metrics?.priority)}
        >
          <Popup>
            <div>

              <h3 className="font-bold text-lg">
                {report.ai_analysis?.issue_type}
              </h3>

              <p>{report.ai_analysis?.category}</p>

              <p className="mt-2">
                <b>Priority:</b> {report.impact_metrics?.priority}
              </p>

              <p>
                <b>Impact:</b> {report.impact_metrics?.final_impact_score}/100
              </p>

            </div>
          </Popup>
        </Marker>
      ))}
    </>
  );
}