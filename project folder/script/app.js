const today = new Date();
const courseNames = [
  "Web Development",
  "JavaScript Essentials",
  "React Fundamentals",
  "Python Programming",
];

const courseStatuses = [
  "Open Now",
  "Coming Soon",
  "Open Now",
  "Coming Soon",
];

const launchDates = [
  "2026-08-01",
  "2026-09-15",
  "2026-07-20",
  "2026-10-10",
];

function daysLeft(launchDate) {
  const oneDayInMs = 1000 * 60 * 60 * 24;
  const startOfToday = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  const target = new Date(launchDate);
  const startOfLaunchDay = new Date(target.getFullYear(), target.getMonth(), target.getDate());

  const differenceInMs = startOfLaunchDay - startOfToday;
  const differenceInDays = Math.round(differenceInMs / oneDayInMs);

  return differenceInDays;
}

function getDaysLabel(days) {
  if (days > 0) {
    return days + " days left";
  } else if (days === 0) {
    return "Launching today";
  } else {
    const daysAgo = Math.abs(days);
    return "Already launched " + daysAgo + " days ago";
  }
}
function filterByStatus(status) {
  const matches = [];

  for (let i = 0; i < courseNames.length; i++) {
    if (courseStatuses[i] === status) {
      matches.push(courseNames[i]);
    }
  }

  return matches;
}

console.log("=== All Courses ===");
for (let i = 0; i < courseNames.length; i++) {
  const days = daysLeft(launchDates[i]);
  console.log("Course Name: " + courseNames[i]);
  console.log("Status: " + courseStatuses[i]);
  console.log("Days Label: " + getDaysLabel(days));
  console.log("---");
}

console.log('=== Courses with status "Open Now" ===');
console.log(filterByStatus("Open Now"));

console.log("=== Upcoming Courses ===");
for (let i = 0; i < courseNames.length; i++) {
  const days = daysLeft(launchDates[i]);
  if (days > 0) {
    console.log(courseNames[i] + ": " + days + " days remaining");
  }
}

function renderCourses() {
  const courseGrid = document.getElementById("courseGrid");
  if (!courseGrid) {
    return;
  }

  let html = "";

  for (let i = 0; i < courseNames.length; i++) {
    const name = courseNames[i];
    const status = courseStatuses[i];
    const days = daysLeft(launchDates[i]);
    const label = getDaysLabel(days);

    let statusClass = "status-soon";
    if (status === "Open Now") {
      statusClass = "status-open";
    }

    html += '<div class="col-sm-6 col-lg-3">';
    html += '  <div class="course-card">';
    html += '    <span class="course-status ' + statusClass + '">' + status + "</span>";
    html += "    <h3>" + name + "</h3>";
    html += "    <p>" + label + "</p>";
    html += "  </div>";
    html += "</div>";
  }

  courseGrid.innerHTML = html;
}

function renderFooterYear() {
  const yearSpan = document.getElementById("footerYear");
  if (yearSpan) {
    yearSpan.textContent = today.getFullYear();
  }
}


document.addEventListener("DOMContentLoaded", function () {
  renderCourses();
  renderFooterYear();
});
