// const sessionIdToUserMap = new Map();
const jwt = require("jsonwebtoken");
const secret = "your_jwt_secret"; 
function setUser(user) {
  const payload = { _id: user._id, email: user.email };
  return jwt.sign(payload, secret);
}

function getUser(token) {
  try {
    return jwt.verify(token, secret);
  } catch (err) {
    return null;
  }
}

module.exports = {
  setUser,
  getUser,
};