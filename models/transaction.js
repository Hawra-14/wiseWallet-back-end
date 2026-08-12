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
    date: { 
        type: Date, 
        required: true, 
        default: Date.now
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
