const mongoose = require('mongoose')

const transactionSchema = new mongoose.Schema({
    amount: {
        type: Number,
        required: true,
    },
    expenseCategory: {
        type: String,
        enum: ['shopping', 'coffee', 'groceries', 'dining', 'health', 'rent', 'Internet', 'entertainment', 'education', 'fitness', 'utilities', 'travel', 'petrol', 'other'],
        default: 'other',
        required: true,
    },
    incomeCategory: {
        type: String,
        enum: ['salary', 'gift', 'voucher', 'sideIncome', 'bonus', 'other'],
        default: 'other',
        required: true,
    },
    date: {
        type: Date,
        required: true,
    },
    isIncome: {
        type: Boolean,
        required: true,
    },
    note: {
        type: String,
        required: true,
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
}, { timestamps: true })

const Transcation = mongoose.model('Transaction', transactionSchema)
module.exports = Transcation
