/**
 * Manages JWT token in localStorage
 * @param {string|null} token - JWT token or null to remove
 */
const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('token', token);
  } else {
    localStorage.removeItem('token');
  }
};

export default setAuthToken;