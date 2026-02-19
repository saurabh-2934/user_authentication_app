const User = require("../models/user.model");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const {
  userValidationSchema,
  loginUserSchema,
} = require("../validators/user.validator");

//create user
const createUser = async (req, res) => {
  try {
    const { error, value } = userValidationSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        error_msg: error.details[0].message,
      });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPass = await bcrypt.hash(value.password, salt);

    // value contains validated & trimmed data
    const user = await User.create({
      ...value,
      first_name: value.firstName,
      last_name: value.lastName,
      password: hashedPass,
    });

    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user,
    });
  } catch (err) {
    res.status(500).json({ error_msg: err.message });
  }
};

//login routes
const loginUser = async (req, res) => {
  try {
    const { error, value } = loginUserSchema.validate(req.body);

    if (error) {
      return res.status(400).json({
        success: false,
        error_msg: error.details[0].message,
      });
    }

    const user = await User.findOne({ email: value.email });

    if (!user) return res.status(400).json({ error_msg: "user not found!" });

    const accessToken = jwt.sign({ id: user._id }, process.env.ACCESS_SECRET, {
      expiresIn: "15m",
    });

    const refreshToken = jwt.sign(
      { id: user._id },
      process.env.REFRESH_SECRET,
      {
        expiresIn: "7d",
      },
    );

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
    });

    res.status(200).json({ accessToken, user });
  } catch (err) {
    res.status(500).json({ error_msg: err.message });
  }
};

const logout = (req, res) => {
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: false, // true in production
    sameSite: "lax",
  });

  res.status(200).json({
    message: "Logged out successfully",
  });
};

const refresh = (req, res) => {
  try {
    const token = req.cookie.refreshToken;

    if (!token) return res.status(401).json({ error_msg: "No token" });

    jwt.verify(token, process.env.REFRESH_TOKEN, (err, decoded) => {
      if (err)
        return res.status(403).json({ error_msg: "Invalid refresh token" });

      const newAccessToken = jwt.sign(
        { id: decoded.id },
        process.env.ACCESS_SECRET,
        { expiresIn: "15m" },
      );

      res.status(200).json({ accessToken: newAccessToken });
    });
  } catch (err) {
    res.status(500).json({ error_msg: err.message });
  }
};

const getUser = async (req, res) => {
  try {
    const { id } = req;

    const user = await User.findById(id, {
      password: 0,
    });

    if (!user) {
      return res.status(400).json({ error_msg: "user not found" });
    }

    res.status(200).json({ user });
  } catch (err) {
    res.status(500).json({ error_msg: err.message });
  }
};

module.exports = {
  createUser,
  loginUser,
  refresh,
  logout,
  getUser,
};
