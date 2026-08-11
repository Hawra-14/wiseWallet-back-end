const dotenv = require('dotenv').config()
const express = require('express')
const app = express()
const mongoose = require('mongoose')
const cors = require('cors')
const morgan = require('morgan')

const PORT = process.env.PORT ? process.env.PORT : "3000"

const authCtrl = require('./controllers/auth')
const usersCtrl = require('./controllers/users')
const transactionCtrl = require('./controllers/transactions')
const budgetCtrl = require('./controllers/budget-controller')

const verifyToken = require('./middleware/verify-token')

mongoose.connect(process.env.MONGODB_URI)

mongoose.connection.on('connected', () => {
  console.log(`Connected to MongoDB ${mongoose.connection.name}. 💵`)
})

app.use(cors())
app.use(express.json())
app.use(morgan('dev'))

// Routes go here
// app.get('/auth/sign-token', authCtrl.signToken)
// app.get('/auth/verify-token', authCtrl.verifyToken)
app.post('/auth/sign-up', authCtrl.signUp)
app.post('/auth/sign-in', authCtrl.signIn)

app.get('/users', verifyToken, usersCtrl.index)

app.post('/transactions', verifyToken, transactionCtrl.create)
app.get('/transactions', verifyToken, transactionCtrl.index)
app.get('/transactions/:transactionId', verifyToken, transactionCtrl.show)
app.put('/transactions/:transactionId', verifyToken, transactionCtrl.update)
app.delete('/transactions/:transactionId', verifyToken, transactionCtrl.deleteTransaction)

// Budget Routes
app.post('/budgets', verifyToken , budgetCtrl.create)
app.get('/budgets', verifyToken, budgetCtrl.index)
app.get('/budgets/:budgetId', verifyToken, budgetCtrl.show)
app.put('/budgets/:budgetId', verifyToken, budgetCtrl.update)
app.delete('/budgets/:budgetId', verifyToken, budgetCtrl.deleteBudget)


app.listen(PORT, () => {
  console.log(`The express app is ready on port ${PORT}! 💸`)
})
