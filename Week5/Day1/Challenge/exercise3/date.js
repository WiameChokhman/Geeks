function timeUntilNextHoliday() {
  const now = new Date();
  const todayStr = now.toDateString();

  // Default hardcoded holiday
  let holidayName = "New Year's Day";
  let holidayDate = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);

  // Bonus: Use 'date-holidays' package if installed
  try {
    const Holidays = require('date-holidays');
    const hd = new Holidays('MA'); // Change country code if needed (e.g., 'US', 'FR', 'MA')
    const currentYearHolidays = hd.getHolidays(now.getFullYear());
    const nextYearHolidays = hd.getHolidays(now.getFullYear() + 1);
    const allHolidays = [...currentYearHolidays, ...nextYearHolidays];

    const upcoming = allHolidays.find((h) => new Date(h.date) > now);
    if (upcoming) {
      holidayName = upcoming.name;
      holidayDate = new Date(upcoming.date);
    }
  } catch (err) {
    // Fallback to hardcoded holiday if date-holidays is not installed
  }

  const diffMs = holidayDate - now;
  const totalSeconds = Math.floor(diffMs / 1000);

  const days = Math.floor(totalSeconds / (3600 * 24));
  const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad = (num) => String(num).padStart(2, '0');

  return `Today is ${todayStr}. The next holiday (${holidayName}) is in ${days} days and ${pad(hours)}:${pad(minutes)}:${pad(seconds)} hours`;
}

module.exports = timeUntilNextHoliday;
