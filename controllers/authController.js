const userModel = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

exports.registerController = async (req, res) => {
  try {
    let { userName, email, password } = req.body;
    let existingUser = await userModel.findOne({ email });
    if (existingUser) {
      res
        .status(409)
        .json({ message: "User with this mail id already exists" });
    } else {
      let hashedPSWD = await bcrypt.hash(password, 12);
      

      let newUser = new userModel({ userName, password: hashedPSWD, email });
      await newUser.save();
      res.status(201).json({ message: "Registration sucessfull ", newUser });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in server" });
  }
};

//LOGIN CONTROLLER -to handle login
exports.loginuser = async (req, res) => {
  try {
    let { email, password } = req.body;
    let existingUser = await userModel.findOne({ email });
    if (existingUser) {
      let isPswdMatch = await bcrypt.compare(password, existingUser.password);
      if (isPswdMatch) {
        let payload = {
          userName: existingUser.userName,
          email: existingUser.password,
          userType: existingUser.userType,
        };

        let token = jwt.sign(payload, process.env.jwtSecret);
        let user = {
          profilePic: existingUser.profilePic,
          userName: existingUser.userName,
          bio: existingUser.bio,
          userType: existingUser.userType,
        };
        res.status(200).json({ message: "Login successfull", token, user });
      } else {
        res.status(401).json({ message: "Invalid Password" });
      }
    } else {
      res
        .status(401)
        .json({ message: "user with this email is is not registered" });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in server" });
  }
};

exports.googleLogin = async (req, res) => {
  try {
    let { email, userName, profilePic } = req.body;
    let existingUser = await userModel.findOne({ email });

    if (existingUser) {
      // login
      let payload = {
        userName: existingUser.userName,
        email: existingUser.password,
        userType: existingUser.userType,
      };
      let token = jwt.sign(payload, process.env.jwtSecret);
      let user = {
        profilePic: existingUser.profilePic,
        userName: existingUser.userName,
        bio: existingUser.bio,
        userType: existingUser.userType,
      };
      res.status(200).json({ message: "Login successfull", token, user });
    } else {
      // New reg by Google login
      let newUser = new userModel({
        email,
        userName,
        profilePic,
        password: "qwerty",
      });
      await newUser.save();
      let payload = {
        userName: newUser.userName,
        email: newUser.password,
        userType: newUser.userType,
      };
      let token = jwt.sign(payload, process.env.jwtSecret);
      let user = {
        profilePic: newUser.profilePic,
        userName: newUser.userName,
        bio: newUser.bio,
        userType: newUser.userType,
      };

      res.status(200).json({ message: "Login successfull", token, user });
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "something went wrong in server" });
  }
};
