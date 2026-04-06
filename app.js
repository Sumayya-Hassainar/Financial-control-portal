const express = require("express")
const cors = require("cors")

const authRoutes = require("./routes/authRoutes")
const recordRoutes = require("./routes/recordRoutes")
const dashboardRoutes = require("./routes/dashboardRoutes")

const errorHandler = require("./middleware/errorHandler")

const app = express()

app.use(cors())
app.use(express.json())

app.use("/api/auth", authRoutes)
app.use("/api/records", recordRoutes)
app.use("/api/dashboard", dashboardRoutes)

app.use(errorHandler)

module.exports = app