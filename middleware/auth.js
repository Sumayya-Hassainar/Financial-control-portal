const jwt = require("jsonwebtoken")
const AppError = require("../utils/AppError")

exports.auth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1]
  if (!token) return next(new AppError("Unauthorized", 401))

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.user = decoded
    next()
  } catch {
    next(new AppError("Invalid token", 401))
  }
}