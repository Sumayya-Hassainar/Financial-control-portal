const router = require("express").Router()
const { auth } = require("../middleware/auth")
const { authorize } = require("../middleware/role")

const { getDashboard } = require("../controllers/dashboardController")

router.get("/", auth, authorize("analyst", "admin"), getDashboard)

module.exports = router