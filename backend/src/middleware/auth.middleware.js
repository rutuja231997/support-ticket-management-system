const jwt = require("jsonwebtoken");

const User = require("../models/user.model");

const authMiddleware = async (req, res, next) => {
  try {
    const { token } = req.cookies;

    // console.log(token);

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication failed, please login...",
      });
    }

    //decoded the token
    const decodedToken = jwt.verify(token, process.env.PRIVATE_KEY);

    // console.log("decoded token", decodedToken);

    //validated user
    const loggedInUser = await User.findById(decodedToken._id);

    if (!loggedInUser) {
      return res.status(401).json({
        success: false,
        message: "User not found. please, login again",
      });
    }

    req.user = loggedInUser;
    next();
  } catch (err) {
    const jwtError =
      err instanceof jwt.TokenExpiredError ||
      err instanceof jwt.JsonWebTokenError;

    if (jwtError) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired token. Please login again",
      });
    }
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = authMiddleware;
