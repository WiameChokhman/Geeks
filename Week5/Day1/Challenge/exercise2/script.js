const minutesLived = require('./date');

// Standard version (hardcoded birthdate)
const hardcodedBirthdate = '2000-05-15';
console.log(`Hardcoded (${hardcodedBirthdate}): You have lived ${minutesLived(hardcodedBirthdate).toLocaleString()} minutes.`);

// Bonus: Prompt user for birthdate using 'prompt-sync' (run `npm install` first)
try {
  const prompt = require('prompt-sync')({ sigint: true });
  const userBirthdate = prompt('Enter your birthdate (YYYY-MM-DD): ');
  if (userBirthdate) {
    console.log(`You have lived ${minutesLived(userBirthdate).toLocaleString()} minutes.`);
  }
} catch (err) {
  console.log('Bonus tip: Run "npm install" in exercise2 folder to enable interactive birthdate prompt.');
}
