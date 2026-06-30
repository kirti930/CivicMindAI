import { useState } from "react";
import { updateWorkflowStatus } from "../services/report.service";

const STATUS = [
  "open",
  "verified",
  "assigned",
  "in_progress",
  "resolved",
];

export default function ResolutionWorkflow({ report }) {
  const [status, setStatus] = useState(report.workflow_status);

  const handleChange = async (e) => {
    const newStatus = e.target.value;

    try {
      await updateWorkflowStatus(report.id, newStatus);

      setStatus(newStatus);

      alert("Status Updated ✅");
    } catch (err) {
      console.error(err);
      alert("Update Failed");
    }
  };

  return (
    <select
      value={status}
      onChange={handleChange}
      className="border rounded-lg px-3 py-2"
    >
      {STATUS.map((item) => (
        <option key={item} value={item}>
          {item.replace("_", " ").toUpperCase()}
        </option>
      ))}
    </select>
  );
}