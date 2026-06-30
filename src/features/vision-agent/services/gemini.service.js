export const analyzeCivicIssue = async (imagePart, fileName) => {
  await new Promise((resolve) => setTimeout(resolve, 1200));

  const name = fileName.toLowerCase();

  if (name.includes("garbage")) {
    return {
      issueType: "Garbage Dump",
      severity: "Medium",
      confidence: 0.89,
      description: "Garbage accumulation detected on the roadside.",
      category: "sanitation",
      vision_tags: ["garbage", "waste", "plastic", "road"]
    };
  }

  if (name.includes("water")) {
    return {
      issueType: "Water Leakage",
      severity: "High",
      confidence: 0.94,
      description: "Water leakage detected from an underground pipeline.",
      category: "water",
      vision_tags: ["water", "pipe", "leak", "road"]
    };
  }

  if (
    name.includes("light") ||
    name.includes("streetlight") ||
    name.includes("lamp")
  ) {
    return {
      issueType: "Broken Street Light",
      severity: "Low",
      confidence: 0.91,
      description: "Street light appears damaged or non-functional.",
      category: "utilities",
      vision_tags: ["streetlight", "pole", "electricity"]
    };
  }

  return {
    issueType: "Pothole",
    severity: "High",
    confidence: 0.97,
    description: "Large pothole detected causing traffic hazard.",
    category: "road_infrastructure",
    vision_tags: ["pothole", "road", "damage", "traffic_hazard"]
  };
};