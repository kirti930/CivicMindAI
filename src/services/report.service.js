import { doc, updateDoc } from "firebase/firestore";
import { db } from "../config/firebase";

export async function updateWorkflowStatus(reportId, status) {
  const ref = doc(db, "reports", reportId);

  await updateDoc(ref, {
    workflow_status: status,
  });
}