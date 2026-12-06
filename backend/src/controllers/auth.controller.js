const User = require("../models/user.model");
const bcrypt = require("bcrypt");

const signup = async (req, res) => {
  try {
    const { firstName, lastName, email, password } = req.body;

    console.log(firstName, lastName, email, password);

    //existing user
    const existingUser = await User.findOne({ email });

    if (!existingUser) {
      return res.status(409).json({
        status: false,
        message: "user already exists with this email",
      });
    }

    // hashed password
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      firstName,
      lastName,
      email,
      password: hashedPassword,
    });

    await newUser.save();

    // generate jwt
    const token = await newUser.getJWT("1hr");

    // set cookie
    res.cookie("token", token, {
      httpOnly: false,
      maxAge: 60 * 60 * 1000,
      secure: false,
      sameSite: "lax",
    });

    return res.status(201).json({
      success: true,
      message: "user is successfully signup",
      user: newUser,
      token: token,
    });
  } catch (err) {
    console.log(`error while user signup, ${err}`);

    if (err.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Email already registered",
      });
    }

    if (err.name === "validationError") {
      return res.status(400).json({
        success: false,
        message: "Invalid user data",
        errors: object.values(err.errors).map((error) => error.message),
      });
    }
    return res.status(500).json({
      success: false,
      message: "error while error during signup",
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    console.log(email, password);

    //existing user
    const existingUser = await User.findOne({ email }).select("+password");

    if (!existingUser) {
      return res.status(401).json({
        status: false,
        message: "user does not exists with this email, please sign up",
      });
    }

    //validate password
    const validatePassword = await existingUser.validatePassword(
      password,
      existingUser.password,
    );

    if (!validatePassword) {
      return res.status(401).json({
        success: false,
        message: "Invalild email or password",
      });
    }

    //get jwt
    const token = await existingUser.getJWT("1hr");

    // set cookie
    res.cookie("token", token, {
      httpOnly: false,
      maxAge: 60 * 60 * 1000,
      secure: false,
      sameSite: "lax",
    });

    return res.status(200).json({
      success: true,
      message: "user successfully loggged-in",
      user: existingUser,
      token: token,
    });
  } catch (err) {
    console.log(`error while logged-in user, ${err}`);

    return res.status(500).json({
      status: false,
      message: "Internal server error",
      error: err,
    });
  }
};

const logout = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: false,
      secure: false,
      sameSite: "lax",
    });

    return res.status(200).json({
      success: true,
      message: "User successfully logged out",
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

module.exports = { signup, login, logout };
