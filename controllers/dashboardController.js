const Record = require("../models/Record")

exports.getDashboard = async (req, res) => {
  const summary = await Record.aggregate([
    {
      $group: {
        _id: "$type",
        total: { $sum: "$amount" }
      }
    }
  ])

  const categoryWise = await Record.aggregate([
    {
      $group: {
        _id: "$category",
        total: { $sum: "$amount" }
      }
    }
  ])

  res.json({ summary, categoryWise })
}