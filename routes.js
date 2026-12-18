const express = require("express");

const {
  registerController,
  loginuser,
  googleLogin,
} = require("./controllers/authController");

const jwtmiddleware = require("./middlewares/JWTMiddleware");
const multerConfig = require("./middlewares/multerMiddleware");

const { updateProfile, getAllUsers } = require("./controllers/userController");

const JWTAdminMiddleware = require("./middlewares/JWTAdimMiddleware");

const {
  addBook,
  getAllBooks,
  getSingleBook,
  buyBook,
  getUserBoughtBooks,
  getBookStatus,
  deleteBook,
} = require("./controllers/bookController");

const routes = express.Router();

// Check imported functions
const handlers = {
  registerController,
  loginuser,
  googleLogin,
  jwtmiddleware,
  multerSingle: multerConfig?.single,
  multerArray: multerConfig?.array,
  updateProfile,
  addBook,
  getAllBooks,
  getSingleBook,
  buyBook,
  getUserBoughtBooks,
  getBookStatus,
  deleteBook,
};

Object.entries(handlers).forEach(([name, handler]) => {
  if (typeof handler !== "function") {
    throw new Error(`${name} is not a function. Check its import/export.`);
  }
});

// Authentication
routes.post("/register", registerController);
routes.post("/login", loginuser);
routes.post("/googleLogin", googleLogin);

// User
routes.get("/getLimitedBooks", jwtmiddleware, getSingleBook);

routes.patch(
  "/updateProfile",
  jwtmiddleware,
  multerConfig.single("profilePic"),
  updateProfile,
);

// Book
routes.post(
  "/addBook",
  jwtmiddleware,
  multerConfig.array("uploadedImages"),
  addBook,
);

routes.get("/getAllBooks", jwtmiddleware, getAllBooks);

routes.get("/:id/getBook", jwtmiddleware, getSingleBook);

routes.patch("/:id/buyBook", jwtmiddleware, buyBook);

routes.get("/getUserBoughtBooks", jwtmiddleware, getUserBoughtBooks);

routes.get("/getBookStatus", jwtmiddleware, getBookStatus);

routes.delete("/:id/deleteBook", jwtmiddleware, deleteBook);

routes.patch("/:id/buyBook", jwtmiddleware, buyBook);

//admin
routes.get("/getAllUsers", jwtmiddleware, JWTAdminMiddleware, getAllUsers);

module.exports = routes;
