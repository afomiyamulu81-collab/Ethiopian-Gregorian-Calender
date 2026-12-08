// =====================================
// 1. MONTH NAMES (GEEZ + ENGLISH)
// =====================================
const ethMonths = [
  "መስከረም (Meskerem)", "ጥቅምት (Tikimt)", "ኅዳር (Hidar)", "ታኅሣሥ (Tahsas)",
  "ጥር (Tir)", "የካቲት (Yekatit)", "መጋቢት (Megabit)", "ሚያዝያ (Miazia)",
  "ግንቦት (Ginbot)", "ሰኔ (Sene)", "ሐምሌ (Hamle)", "ነሐሴ (Nehase)", "ጳጉሜ (Pagume)"
];

const gregMonths = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

// Anchor date: Meskerem 1, 1900 EC = September 11, 1907 GC
const START_DATE = new Date(Date.UTC(1907, 8, 11));
const ONE_DAY = 24 * 60 * 60 * 1000;

// =====================================
// 2. FILL MONTH & DAY DROPDOWNS
// =====================================
const ethMonthSelect = document.getElementById("eth-month");
const ethDaySelect = document.getElementById("eth-day");
const gregMonthSelect = document.getElementById("greg-month");
const gregDaySelect = document.getElementById("greg-day");

ethMonths.forEach((name, i) => ethMonthSelect.add(new Option(name, i + 1)));
gregMonths.forEach((name, i) => gregMonthSelect.add(new Option(name, i + 1)));

function isEthLeapYear(year) {
  return ((year % 4) + 4) % 4 === 3;
}

function updateEthDays() {
  const year = Number(document.getElementById("eth-year").value);
  const month = Number(ethMonthSelect.value);
  const oldDay = Number(ethDaySelect.value) || 1;

  let maxDays = 30;
  if (month === 13) {
    maxDays = isEthLeapYear(year) ? 6 : 5;
  }

  ethDaySelect.innerHTML = "";
  for (let d = 1; d <= maxDays; d++) {
    ethDaySelect.add(new Option(d, d));
  }
  ethDaySelect.value = Math.min(oldDay, maxDays);
}

function updateGregDays() {
  const year = Number(document.getElementById("greg-year").value) || 2000;
  const month = Number(gregMonthSelect.value);
  const oldDay = Number(gregDaySelect.value) || 1;

  const isGregLeap = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
  const daysInMonth = [31, isGregLeap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const maxDays = daysInMonth[month - 1];

  gregDaySelect.innerHTML = "";
  for (let d = 1; d <= maxDays; d++) {
    gregDaySelect.add(new Option(d, d));
  }
  gregDaySelect.value = Math.min(oldDay, maxDays);
}

// =====================================
// 3. CONVERTER 1: ETHIOPIAN -> GREGORIAN
// =====================================
function convertEthToGreg() {
  const ethYear = Number(document.getElementById("eth-year").value);
  const ethMonth = Number(ethMonthSelect.value);
  const ethDay = Number(ethDaySelect.value);
  const resultBox = document.getElementById("eth-result");

  if (!ethYear) {
    resultBox.textContent = "እባክዎ ትክክለኛ ዓመተ ምሕረት ያስገቡ (Please enter a valid year).";
    return;
  }

  let totalDays = 0;
  if (ethYear >= 1900) {
    for (let y = 1900; y < ethYear; y++) {
      totalDays += isEthLeapYear(y) ? 366 : 365;
    }
  } else {
    for (let y = 1899; y >= ethYear; y--) {
      totalDays -= isEthLeapYear(y) ? 366 : 365;
    }
  }

  totalDays += (ethMonth - 1) * 30 + (ethDay - 1);

  const gregDate = new Date(START_DATE.getTime() + totalDays * ONE_DAY);
  const gYear = gregDate.getUTCFullYear();
  const gMonth = gregMonths[gregDate.getUTCMonth()];
  const gDay = gregDate.getUTCDate();

  resultBox.textContent = `የጎርጎርዮሳዊ ቀን (Gregorian): ${gMonth} ${gDay}, ${gYear}`;
}

// =====================================
// 4. CONVERTER 2: GREGORIAN -> ETHIOPIAN
// =====================================
function convertGregToEth() {
  const gregYear = Number(document.getElementById("greg-year").value);
  const gregMonth = Number(gregMonthSelect.value);
  const gregDay = Number(gregDaySelect.value);
  const resultBox = document.getElementById("greg-result");

  if (!gregYear) {
    resultBox.textContent = "Please enter a valid Gregorian year.";
    return;
  }

  const targetDate = new Date(Date.UTC(gregYear, gregMonth - 1, gregDay));
  targetDate.setUTCFullYear(gregYear);

  let daysDiff = Math.round((targetDate - START_DATE) / ONE_DAY);
  let ethYear = 1900;

  if (daysDiff >= 0) {
    while (true) {
      const yearDays = isEthLeapYear(ethYear) ? 366 : 365;
      if (daysDiff < yearDays) break;
      daysDiff -= yearDays;
      ethYear++;
    }
  } else {
    while (daysDiff < 0) {
      ethYear--;
      const yearDays = isEthLeapYear(ethYear) ? 366 : 365;
      daysDiff += yearDays;
    }
  }

  const ethMonth = Math.floor(daysDiff / 30) + 1;
  const ethDay = (daysDiff % 30) + 1;

  resultBox.textContent = `የኢትዮጵያ ቀን (Ethiopian): ${ethMonths[ethMonth - 1]} ${ethDay}, ${ethYear} ዓ.ም`;
}

// =====================================
// 5. INITIALIZE DEFAULT VALUES
// =====================================
ethMonthSelect.value = 1;
updateEthDays();
ethDaySelect.value = 1;
convertEthToGreg();

gregMonthSelect.value = 11;
updateGregDays();
gregDaySelect.value = 1;
convertGregToEth();
