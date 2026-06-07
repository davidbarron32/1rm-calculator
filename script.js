const PERCENTAGES = [50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100];

const liftSelect = document.getElementById("lift");
const weightInput = document.getElementById("weight");
const repsInput = document.getElementById("reps");
const calculateButton = document.getElementById("calculate");
const viewHistoryButton = document.getElementById("viewHistory");
const resultDiv = document.getElementById("result");

function getPercentageTable(oneRM) {
  let table = "";
  for (let i = PERCENTAGES.length - 2; i >= 0; i--) {
    const percentWeight = oneRM * (PERCENTAGES[i] / 100);
    table += PERCENTAGES[i] + "% - " + percentWeight.toFixed(2) + " lbs\n";
  }
  return table;
}

calculateButton.addEventListener("click", () => {
  const weight = parseFloat(weightInput.value);
  const reps = parseInt(repsInput.value);
  const lift = liftSelect.value;
  
  let liftName;
  if (lift === "bench") {
    liftName = "Bench Press";
  } else if (lift === "squat") {
    liftName = "Back Squat";
  } else {
    liftName = "Deadlift";
  }
  
  const oneRM = weight * (1 + reps / 30);
  
  resultDiv.textContent = liftName + " - Projected 1RM: " + oneRM.toFixed(2) + " lbs\n\n" + getPercentageTable(oneRM);
  
  // Append this calculation to history
  const existingHistory = localStorage.getItem("history") || "";
  const newEntry = liftName + ": " + oneRM.toFixed(2) + " lbs\n";
  localStorage.setItem("history", existingHistory + newEntry);
});

viewHistoryButton.addEventListener("click", () => {
  const history = localStorage.getItem("history");
  if (!history) {
    resultDiv.textContent = "No history yet. Try calculating a 1RM first.";
  } else {
    resultDiv.textContent = history;
  }
});