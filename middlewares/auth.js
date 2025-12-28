const { getUser } = require("../service/auth");

async function restrictToLoggedinUserOnly(req, res, next) {
  const userUid = req.cookies?.uid;

  if (!userUid) return res.redirect("/login");
  try {
    const user = getUser(userUid);
    if (!user) return res.redirect("/login");
    req.user = user;
    next();
  } catch (err) {
    // If JWT is malformed, redirect to login
    return res.redirect("/login");
  }
}

async function checkAuth(req, res, next) {
  try {
    const token = req.cookies?.uid;
    if (!token) {
      req.user = null;
      return next();
    }
    const user = getUser(token);
    req.user = user;
    next();
  } catch (err) {
    req.user = null;
    next();
  }
}

module.exports = {
  restrictToLoggedinUserOnly,
  checkAuth,
};