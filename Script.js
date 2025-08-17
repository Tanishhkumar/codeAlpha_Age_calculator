let timer; // To hold the interval

document.getElementById('ageForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const dobInput = document.getElementById('dob').value;
  if (!dobInput) return;

  const birthDate = new Date(dobInput);

  if (birthDate > new Date()) {
    document.getElementById('result').textContent = "Date of birth can't be in the future!";
    return;
  }

  // Clear any existing timer
  clearInterval(timer);

  // Start live updating every second
  timer = setInterval(() => {
    updateAge(birthDate);
  }, 1000);
});

function updateAge(birthDate) {
  const now = new Date();
  let years = now.getFullYear() - birthDate.getFullYear();
  let months = now.getMonth() - birthDate.getMonth();
  let days = now.getDate() - birthDate.getDate();
  let hours = now.getHours() - birthDate.getHours();
  let minutes = now.getMinutes() - birthDate.getMinutes();
  let seconds = now.getSeconds() - birthDate.getSeconds();

  // Adjust seconds
  if (seconds < 0) {
    minutes--;
    seconds += 60;
  }

  // Adjust minutes
  if (minutes < 0) {
    hours--;
    minutes += 60;
  }

  // Adjust hours
  if (hours < 0) {
    days--;
    hours += 24;
  }

  // Adjust days
  if (days < 0) {
    months--;
    const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    days += prevMonth.getDate();
  }

  // Adjust months
  if (months < 0) {
    years--;
    months += 12;
  }

  document.getElementById('result').textContent =
    `You are ${years} year(s), ${months} month(s), ${days} day(s), ${hours} hour(s), ${minutes} minute(s), and ${seconds} second(s) old.`;
}


// Age calculator logic
document.getElementById("ageForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const dob = new Date(document.getElementById("dob").value);
  const today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  const m = today.getMonth() - dob.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
    age--;
  }
  document.getElementById("result").innerText = `You are ${age} years old.`;
});

// Dark mode toggle logic
const toggleButton = document.getElementById("toggleDarkMode");
const body = document.body;

// Load preference
if (localStorage.getItem("darkMode") === "true") {
  body.classList.add("dark-mode");
}

toggleButton.addEventListener("click", () => {
  body.classList.toggle("dark-mode");
  const isDark = body.classList.contains("dark-mode");
  localStorage.setItem("darkMode", isDark);
});

// Set dynamic year in footer
window.addEventListener("DOMContentLoaded", function () {
  document.getElementById("year").textContent = new Date().getFullYear();
});

