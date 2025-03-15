const { query } = require("express");
const db = require("../config/dbConfig");

const createUser = async (userData) => {
  const { name, email, password } = userData;
  const query = "INSERT INTO users (name,email,password) VALUES (?,?,?)";
  try {
    const [result] = await db.execute(query, [name, email, password]);
    return result;
  } catch (err) {
    throw new err("Error creating user");
  }
};


