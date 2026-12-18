const jwt = require("jsonwebtoken");
const jwtmiddleware = async (req, res, next) => {
  try {
    let token = req.headers.authorization.split(" ")[1];
    //   split use aakana bearer aah token inn eduth kalayan
    if (token) {
      let decoded = jwt.verify(token, process.env.jwtSecret);

      if (decoded) {
        req.userMail = decoded.email;
        next();
      } else {
        res.status(403).json({ message: "invalid token, Login Again" });
      }
    } else {
      res.status(401).json({ message: "token missing , login agin and try" });
    }
  } catch (error) {
    console.log(error);
    res
      .status(500)
      .json({ message: "something went wrong while validating tolken" });
  }
};
module.exports = jwtmiddleware;
