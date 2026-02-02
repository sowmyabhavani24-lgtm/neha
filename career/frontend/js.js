async function getCareerRecommendations() {
  const data = {
    education: document.getElementById("education").value,
    interest: document.getElementById("interest").value,
    skill: document.getElementById("skill").value,
    industry: document.getElementById("industry").value
  };

  const response = await fetch("http://localhost:3000/recommend", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  const careers = await response.json();
  displayResults(careers);
}

function displayResults(careers) {
  const resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "<h2>Recommended Careers</h2>";

  careers.forEach(career => {
    resultsDiv.innerHTML += `
      <p><strong>${career.title}</strong><br>${career.reason}</p>
    `;
  });
}