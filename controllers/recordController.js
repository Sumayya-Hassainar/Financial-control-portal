const Record = require("../models/Record")
const { recordSchema } = require("../validators/recodValidator")

exports.createRecord = async (req, res, next) => {
  const { error } = recordSchema.validate(req.body)
  if (error) return res.status(400).json({ message: error.message })

  const record = await Record.create({
    ...req.body,
    createdBy: req.user.id
  })

  res.json(record)
}

exports.getRecords = async (req, res) => {
  const records = await Record.find()
  res.json(records)
}