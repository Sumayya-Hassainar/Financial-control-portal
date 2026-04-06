const router = require("express").Router()
const { auth } = require("../middleware/auth")
const { authorize } = require("../middleware/role")

const { createRecord, getRecords } = require("../controllers/recordController")

router.post("/", auth, authorize("admin"), createRecord)
router.get("/", auth, getRecords)

module.exports = router