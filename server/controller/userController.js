import db from "../config/db.js";

// GET all users
export const getUsers = async (req, res) => {
  try {
    const sql = "SELECT * FROM users";

    const [result] = await db.query(sql);

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET user by id
export const getUserById = async (req, res) => {
  try {
    const sql = "SELECT * FROM users WHERE id = ?";

    const [result] = await db.query(sql, [req.params.id]);

    if (result.length === 0) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// CREATE user
export const createUser = async (req, res) => {
  console.log("Create User Request Body:", req.body);
  try {
    const { name, email, address } = req.body;

    // validation
    if (!name || !email || !address) {
      console.log("Validation failed: Missing fields");
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedAddress = address.trim();

    // check email already exists
    const checkSql = "SELECT * FROM users WHERE email = ?";
    console.log("Checking if user exists:", trimmedEmail);
    
    const [userExist] = await db.query(checkSql, [trimmedEmail]);

    if (userExist.length > 0) {
      console.log("Email already exists:", trimmedEmail);
      return res.status(400).json({
        message: "Email already exists",
      });
    }

    // insert user
    const insertSql =
      "INSERT INTO users(name, email, address) VALUES (?, ?, ?)";
    console.log("Inserting user:", trimmedName);

    const [result] = await db.query(insertSql, [trimmedName, trimmedEmail, trimmedAddress]);
    console.log("User inserted successfully, ID:", result.insertId);

    res.status(201).json({
      message: "User Created Successfully",
      id: result.insertId
    });
  } catch (error) {
    console.error("Error in createUser:", error);
    res.status(500).json({
      message: error.message || "Internal Server Error",
    });
  }
};

// UPDATE user
export const updateUser = async (req, res) => {
  try {
    const { name, email, address } = req.body;

    // validation
    if (!name || !email || !address) {
      return res.status(400).json({
        message: "All fields are required",
      });
    }

    // check user exists
    const checkSql = "SELECT * FROM users WHERE id = ?";

    const [checkResult] = await db.query(checkSql, [req.params.id]);

    if (checkResult.length === 0) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // update user
    const updateSql =
      "UPDATE users SET name = ?, email = ?, address = ? WHERE id = ?";

    await db.query(updateSql, [name, email, address, req.params.id]);

    res.status(200).json({
      message: "User Updated Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// DELETE user
export const deleteUser = async (req, res) => {
  try {
    // check user exists
    const checkSql = "SELECT * FROM users WHERE id = ?";

    const [checkResult] = await db.query(checkSql, [req.params.id]);

    if (checkResult.length === 0) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    // delete user
    const deleteSql = "DELETE FROM users WHERE id = ?";

    await db.query(deleteSql, [req.params.id]);

    res.status(200).json({
      message: "User Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
