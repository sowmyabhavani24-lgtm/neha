const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/recommend", (req, res) => {
  const { education, interest, skill, industry } = req.body;
  let recommendations = [];

  if (interest === "technology" && skill === "coding") {
    recommendations.push(
      {
        title: "Software Developer",
        reason: "Fits your interest in technology and strong coding skills."
      },
      {
        title: "Data Analyst",
        reason: "Suitable for analytical problem-solving with data."
      }
    );
  }

  if (interest === "design" && skill === "creativity") {
    recommendations.push({
      title: "UI/UX Designer",
      reason: "Combines creativity with user experience design."
    });
  }

  if (interest === "management" && skill === "communication") {
    recommendations.push({
      title: "Project Manager",
      reason: "Requires leadership and communication skills."
    });
  }

  if (industry === "healthcare") {
    recommendations.push({
      title: "Healthcare Administrator",
      reason: "Manages healthcare operations efficiently."
    });
  }

  if (recommendations.length === 0) {
    recommendations.push({
      title: "Career Explorer",
      reason: "Explore various fields to discover your best fit."
    });
  }

  res.json(recommendations.slice(0, 5));
});

app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});