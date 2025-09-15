const db = require("../config/firebase");

class UserModel {
  static async createUser(userData) {
    const userRef = db.collection("users").doc();
    await userRef.set(userData);
    return { id: userRef.id, ...userData };
  }

  static async getAllUsers() {
    const snapshot = await db.collection("users").get();
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  }

  static async updateUser(id, updatedData) {
    const userRef = db.collection("users").doc(id);
    await userRef.update(updatedData);
    const updatedDoc = await userRef.get();
    return { id: updatedDoc.id, ...updatedDoc.data() };
  }

  static async deleteUser(id) {
    const userRef = db.collection("users").doc(id);
    await userRef.delete();
    return true;
  }
}

module.exports = UserModel;
