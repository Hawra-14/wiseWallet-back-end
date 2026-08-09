const mongoose = require("mongoose");

const balanceSchema = new mongoose.Schema(
  {
    balanceAmount: {
      type: Number,
    },
    transaction: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Transaction",
    },
  },{ timestamps: true },
);

const Balance = mongoose.model("Balance", balanceSchema);
module.exports = Balance;
