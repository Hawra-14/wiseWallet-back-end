const mongoose = require("mongoose");

const budgetSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    month: {
      type: String,
        enum: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      // required: true,
    },
    description: {
      type: String,
    } ,
    category: {
      type: String,
      enum: ['travel', 'house renovation', 'study', 'others'],
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true },
);

const Budget = mongoose.model("Budget", budgetSchema);
module.exports = Budget;
