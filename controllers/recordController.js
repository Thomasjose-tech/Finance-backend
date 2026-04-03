const Record = require("../models/Record");

exports.createRecord = async (req, res) => {
  try {
    const record = await Record.create(req.body);
    res.json(record);
  } catch {
    res.status(500).json({ msg: "Error creating record" });
  }
};

exports.getRecords = async (req, res) => {
  try {
    const { type, category, startDate, endDate } = req.query;

    let filter = {};
    if (type) filter.type = type;
    if (category) filter.category = category;

    if (startDate && endDate) {
      filter.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    const records = await Record.find(filter);
    res.json(records);
  } catch {
    res.status(500).json({ msg: "Error fetching records" });
  }
};

exports.updateRecord = async (req, res) => {
  try {
    const record = await Record.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(record);
  } catch {
    res.status(500).json({ msg: "Error updating record" });
  }
};

exports.deleteRecord = async (req, res) => {
  try {
    await Record.findByIdAndDelete(req.params.id);
    res.json({ msg: "Deleted" });
  } catch {
    res.status(500).json({ msg: "Error deleting record" });
  }
};

exports.getSummary = async (req, res) => {
  try {
    const records = await Record.find();

    let income = 0,
      expense = 0;
    let categoryTotals = {};

    records.forEach((r) => {
      if (r.type === "income") income += r.amount;
      else expense += r.amount;

      categoryTotals[r.category] =
        (categoryTotals[r.category] || 0) + r.amount;
    });

    const recent = await Record.find().sort({ date: -1 }).limit(5);

    res.json({
      totalIncome: income,
      totalExpense: expense,
      balance: income - expense,
      categoryTotals,
      recentActivity: recent,
    });
  } catch {
    res.status(500).json({ msg: "Error generating summary" });
  }
};