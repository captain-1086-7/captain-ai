function checkQuiz(answers, level) {
  let score = 0;

  for (const question in answers) {
    const selected = document.querySelector("input[name=" + question + "]:checked");
    if (selected && selected.value === answers[question]) {
      score++;
    }
  }

  let message = "You scored " + score + "/3. ";

  if (score >= 2) {
    message += "Level " + level + " completed!";
    localStorage.setItem("level" + level, "completed");
  } else {
    message += "Review the lesson and try again.";
  }

  document.getElementById("quizResult").textContent = message;
}