const connection = require("../config/db");

function registerUser(req, res) {
  const { username, email, password } = req.body;

  connection.query(
    "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
    [username, email, password],
    (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Database error",
        });
      }

      res.status(201).json({
        message: "User registered successfully",
      });
    },
  );
}

function loginUser(req, res) {
  const { email, password } = req.body;

  connection.query(
    "SELECT * FROM users WHERE email = ?",
    [email],
    async (err, result) => {
      if (err) {
        return res.status(500).json({
          message: "Database error"
        });
      }
      
      if (result.length == 0) {
        return res.status(404).json({
          message: "User not found"
        });
      }

      const user = result[0];

      const isMatch = await bcrypt.compare(
        password,
        user.password
      );

      if(!isMatch) {
        return res.status(401).json({
          message: "Invalid password"
        });
      }

      res.status(200).json({
        message: "Login successful",
        user: {
          id: user.id,
          username: user.username,
          email: user.email
        }
      });
    }
  )
}

module.exports = {
  registerUser,
  loginUser,
};
