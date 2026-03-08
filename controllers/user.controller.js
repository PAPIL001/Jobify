import UserModel from "../models/user.model.js";

export default class UserController {
  getRegister(req, res, next) {
    res.render("register", { errorMessage: null });
  }

  addUser(req, res, next) {
    const { name, email, password } = req.body;
    UserModel.add({ name, email, password });
    res.redirect("/login");
  }

  getLogin(req, res, next) {
    res.render("login", { errorMessage: null });
  }

  loginUser(req, res, next) {
    const { email, password } = req.body;
    const user = UserModel.isValidUser(email, password);
    if (!user) {
      return res.render("login", {
        errorMessage: "Invalid credentials. Please try again.",
      });
    }
    // Set user session on successful login
    req.session.userEmail = email;
    res.redirect("/");
  }

  userLogout(req, res, next) {
    req.session.destroy((err) => {
      if (err) {
        console.log(err);
      }
      res.redirect("/login");
    });
  }
}
