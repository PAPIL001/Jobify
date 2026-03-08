import express from "express";
import expressEjsLayouts from "express-ejs-layouts";
import path from "path";
import session from "express-session";
import MainController from "./controllers/main.controller.js";
import UserController from "./controllers/user.controller.js";
import { auth } from "./middlewares/auth.middleware.js";

const app = express();

const mainController = new MainController();
const userController = new UserController();

// Configure session
app.use(
  session({
    secret: "SecretKeyForJobify",
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false }, // false for localhost
  }),
);

app.use(expressEjsLayouts);
app.set("view engine", "ejs");
app.set("views", path.resolve("views"));
app.use(express.static("views"));
app.use("/uploads", express.static(path.resolve("public", "uploads")));

// Body parser
app.use(express.urlencoded({ extended: true }));

// Set user session local for views
app.use((req, res, next) => {
  res.locals.userEmail = req.session.userEmail;
  next();
});

import { uploadFile } from "./middlewares/fileUpload.middleware.js";

app.get("/", mainController.renderJobsPage, mainController.recommendedjob);
app.get("/jobs", mainController.jobpage);
app.get("/new-job", auth, mainController.getNewJobForm);
app.post("/new-job", auth, mainController.postNewJob);
app.get("/apply/:id", mainController.getApplyForm);
app.post(
  "/apply/:id",
  uploadFile.single("resume"),
  mainController.postApplication,
);
app.get("/applicants/:id", auth, mainController.getApplicants);

app.get("/register", userController.getRegister);
app.post("/register", userController.addUser);
app.get("/login", userController.getLogin);
app.post("/login", userController.loginUser);
app.get("/logout", userController.userLogout);

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is listening on Port ${PORT}`);
});
