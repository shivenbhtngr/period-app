// ---------- AFFIRMATIONS ----------
const AFFIRMATIONS = [
  "MY BCHA I AM SOOOO PROUD OF YOU ❤️",
  "MERA PYAARA PYAARA KUCHU PUCHU BCHA",
  "I LOVE YOU SOOOOOOO MUCH JAAN",
  "I AM ALWAYS THERE FOR YOU",
  "MERI ARDHANGINI JI FRFRFR",
  "AUR BYOULI JI BYOULE SE BAAT KRLO",
  "I LOVEEEE I LOVEEEEEE I LOVEEE I LOVEEE I LOVEEEEE",
  "MERE GHAR KI LAXMI JI",
  "MERA JAHAN",
  "YOURE THE ONE FOR ME JAAN",
  "MRS JIGYASA SHIVEN BHATNAGAR JI",
  "AAPKA HUKUM SIR AANKHO PER MADAM JI",
  "I LOVE MY PYAARA PYAARA BCHU",
  "HUM TOH SOULMATES FR HAI",
  "I PROBABLY HAVE TEA TOH JLDI TEXT BACK KRO",
  "I LOVE YOU MOREEEEEEE",
  "MAI AAPSE ZYADA PREM KARTA HU JAAAN",
  "MI TUMGU PYAAR KRNU",
  "UNNIS SE DAS TK FOR LIFE JAAN 1910❤️♾️🌏🧿🥹"
];

// Random affirmation every time she opens the app
function pickAffirmation() {
  const idx = Math.floor(Math.random() * AFFIRMATIONS.length);
  document.getElementById("affirmBox").textContent = AFFIRMATIONS[idx];
}

// -------------- PERIOD TRACKING LOGIC ----------------

function saveData() {
  const cycle = document.getElementById("cycleLength").value;
  const period = document.getElementById("periodLength").value;
  const last = document.getElementById("lastPeriod").value;

  if (!cycle || !period || !last) {
    alert("Please fill all fields ❤️");
    return;
  }

  const data = { cycle, period, last };
  localStorage.setItem("periodAppData", JSON.stringify(data));

  alert("Saved! She'll see updated predictions ❤️");
  showData();
}

function clearData() {
  localStorage.removeItem("periodAppData");
  alert("All data cleared!");
  document.getElementById("dataBox").innerHTML = "";
}

function showData() {
  const box = document.getElementById("dataBox");
  const raw = localStorage.getItem("periodAppData");

  if (!raw) {
    box.innerHTML = "No data saved yet ❤️";
    return;
  }

  const { cycle, period, last } = JSON.parse(raw);
  const lastDate = new Date(last);
  const nextPeriod = new Date(lastDate);
  nextPeriod.setDate(nextPeriod.getDate() + Number(cycle));

  const ovulation = new Date(lastDate);
  ovulation.setDate(ovulation.getDate() + Number(cycle) - 14);

  box.innerHTML = `
    <p><strong>Last Period:</strong> ${last}</p>
    <p><strong>Cycle Length:</strong> ${cycle} days</p>
    <p><strong>Period Length:</strong> ${period} days</p>
    <p><strong>Next Period:</strong> ${nextPeriod.toDateString()}</p>
    <p><strong>Ovulation Day:</strong> ${ovulation.toDateString()}</p>
  `;
}

// -------------- PAGE STARTUP ----------------
window.onload = () => {
  pickAffirmation();
  showData();
};
