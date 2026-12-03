function minutesLived(birthdate) {
  const birth = new Date(birthdate);
  const now = new Date();

  if (isNaN(birth.getTime())) {
    throw new Error('Invalid birthdate format. Use YYYY-MM-DD.');
  }

  const diffMs = now - birth;
  const minutes = Math.floor(diffMs / (1000 * 60));

  return minutes;
}

module.exports = minutesLived;
