const mongoose = require('mongoose')

const transactionSchema = new mongoose.Schema({
    name: {
        type: String,
    },
    amount: {
        type: Number,
        required: true,
    },
    expenseCategory: {
        type: String,
        enum: ['housing', 'food and dining', 'transportation', 'health and fitness', 'learning', 'entertainment and subscriptions', 'shopping', 'personal care', 'fees and charges', 'travel', 'other'],
        default: 'other',
    },
    incomeCategory: {
        type: String,
        enum: ['salary', 'gift', 'voucher', 'sideIncome', 'bonus', 'other'],
        default: 'other',
    },
    month: {
        type: String,
        enum: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
        required: true,
    },
    isIncome: {
        type: Boolean,
        required: true,
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
    },
}, { timestamps: true })

const Transcation = mongoose.model('Transaction', transactionSchema)
module.exports = Transcation
