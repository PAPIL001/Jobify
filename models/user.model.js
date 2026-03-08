export default class UserModel {
  constructor(id, name, email, password) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.password = password;
  }

  static users = [];

  static add(userObj) {
    const newUser = new UserModel(
      UserModel.users.length + 1,
      userObj.name,
      userObj.email,
      userObj.password,
    );
    UserModel.users.push(newUser);
    return newUser;
  }

  static isValidUser(email, password) {
    return UserModel.users.find(
      (user) => user.email === email && user.password === password,
    );
  }
}
