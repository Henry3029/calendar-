const select = document.getElementById("month");
const monthTitle = document.getElementById("monthtitle");
const calendarDiv = document.getElementById("calendar");

// When the user changes the month, run createCalendar
select.addEventListener("change", createCalendar);

function createCalendar() {
  const choice = select.value; // e.g. "January"
  let days;

  // ADD CONDITIONAL HERE
  if (
    choice === "January" || choice === "March" || choice === "May" ||
    choice === "July" || choice === "August" || choice === "October" ||
    choice === "December"
  ) {
    days = 31;
  } else if (
    choice === "April" || choice === "June" || choice === "September" || choice === "November"
  ) {
    days = 30;
  } else if (choice === "February") {
    days = 28; // ignoring leap years
  }

  // Update the title
  monthTitle.textContent = choice;

  // Clear old calendar
  calendarDiv.innerHTML = "";

  // Draw the days
  for (let i = 1; i <= days; i++) {
    const day = document.createElement("div");
    day.textContent = i;
    calendarDiv.appendChild(day);
  }
}