const CapitalizeFirstLetter = (str: string): string => {
  if (typeof str !== 'string' || str.length === 0) {
    return str; // Return unchanged if input is not a non-empty string
  }
  return str.charAt(0).toUpperCase() + str.slice(1);
};

const capitalizeWords = (str: string): string | undefined => {
  // Check if the input string is valid
  if (typeof str !== 'string' || str.length === 0) {
    return; // Return undefined if the input is not a valid string
  }
  return str
    .replace(/\b(\w)/g, s => s.toUpperCase())
    .replace(/\B(\w)/g, s => s.toLowerCase());
};

// Function to check if a string contains a substring
const containsSubstring = (str: string, searchString: string): boolean => {
  return str.includes(searchString);
};

// Function to get two letters from a string
const getTwoLetters = (inputString: string): string => {
  const words = inputString.split(' ');

  if (words.length === 1) {
    return words[0].substring(0, 2); // If there's only one word, return its first two letters
  } else {
    const firstLetter = words[0].charAt(0);
    const secondLetter = words[1].charAt(1);
    return `${firstLetter}${secondLetter}`;
  }
};

// Convert the input string to uppercase
const convertToUpperCase = (text: string): string => {
  return text.toUpperCase();
};
// Convert the input string to lowercase
const convertToLowerCase = (text: string): string => {
  return text.toLowerCase();
};

function getInitials(username: string): string {
  const trimmed = username.trim();
  const words = trimmed.split(/\s+/);
  
  if (words.length >= 2) {
      // Get first character from first two words
      return (words[0][0] + words[1][0]).toUpperCase();
  } else {
      // Get first two characters from single word
      return trimmed.slice(0, 2).toUpperCase().padEnd(2, trimmed[0] || '').toUpperCase();
  }
}

export {
  CapitalizeFirstLetter,
  capitalizeWords,
  containsSubstring,
  getTwoLetters,
  convertToUpperCase,
  convertToLowerCase,
  getInitials
};
