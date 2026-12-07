// Create a login tracker using nested functions and closures
function createLoginTracker(userInfo) {
  let attemptCount = 0;
  const maxAttempts = 3;

  // Nested arrow function to handle login attempts
  const loginAttempt = (passwordAttempt) => {

    // Prevent login after three failed attempts
    if (attemptCount >= maxAttempts) {
      return "Account locked due to too many failed login attempts";
    }

    // Check whether the password is correct
    if (passwordAttempt === userInfo.password) {
      return "Login successful";
    }

    // Increment failed login attempts
    attemptCount++;

    return `Attempt ${attemptCount}: Login failed`;
  };

  // Return the nested arrow function
  return loginAttempt;
}

// Export function for Jest testing
module.exports = {
  createLoginTracker

};
