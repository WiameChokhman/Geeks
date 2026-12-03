function timeUntilNewYear() {
  const now = new Date();
  const nextYear = now.getFullYear() + 1;
  const janFirst = new Date(nextYear, 0, 1, 0, 0, 0);

  const diffMs = janFirst - now;
  const totalSeconds = Math.floor(diffMs / 1000);

  const days = Math.floor(totalSeconds / (3600 * 24));
  const hours = Math.floor((totalSeconds % (3600 * 24)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad = (num) => String(num).padStart(2, '0');

  return `the 1st January is in ${days} days and ${pad(hours)}:${pad(minutes)}:${pad(seconds)} hours`;
}

module.exports = timeUntilNewYear;
