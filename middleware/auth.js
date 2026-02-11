const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    console.log("Auth header:", authHeader);

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    const secret = process.env.JWT_SECRET || "default-secret-key";

    const decoded = jwt.verify(token, secret);

    req.user = decoded;

    next();
  } catch (error) {
    console.log("JWT Error:", error.message);
    return res.status(401).json({ error: "Invalid token" });
  }
};

module.exports = authMiddleware;



// const jwt = require("jsonwebtoken");

// const authMiddleware = (req, res, next) => {
//   try {
//     const authHeader = req.headers.authorization;
// console.log("Auth header:", authHeader);
//     if (!authHeader || !authHeader.startsWith("Bearer ")) {
//       return res.status(401).json({ error: "No token provided" });
//     }

//     const token = authHeader.split(" ")[1];

//     const secret = process.env.JWT_SECRET || "default-secret-key";

//     const decoded = jwt.verify(token, secret);

//     req.user = decoded;

//     next(); // 🔥 THIS IS VERY IMPORTANT
//   } catch (error) {
//     return res.status(401).json({ error: "Invalid token" });
//   }
// };

// module.exports = authMiddleware;











// const jwt = require("jsonwebtoken");

// module.exports = function (req, res, next) {
  
//   const token = req.headers.authorization;

//   if (!token) {
//     return res.status(401).json({ error: "Unauthorized" });
//   }

//   try {
//     const secret = process.env.JWT_SECRET || "default-secret-key";
//     const decoded = jwt.verify(token.replace("Bearer ", ""), secret);
//     req.user = decoded;
//   } catch (error) {
//     return res.status(401).json({ error: "Invalid token" });
//   }
// };
