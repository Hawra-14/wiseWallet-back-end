const express = require("express")
const Transaction = require("../models/transaction.js")

const create = async (req, res) => {
  try {
    req.body.userId = req.user._id // Put the logged in user as a owner
    const transaction = await Transaction.create(req.body)
    transaction._doc.userId = req.user
    res.status(201).json(transaction)
  } catch (err) {
    res.status(500).json({ err: err.message })
  }
}

const index = async (req, res) => {
  try {
    const transactions = await Transaction.find({})
      .populate("userId")
      .sort({ createdAt: "desc" })
    res.status(200).json(transactions)
  } catch (err) {
    res.status(500).json({ err: err.message })
  }
}

const show = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.transactionId).populate("userId")
    res.status(200).json(transaction)
  } catch (err) {
    res.status(500).json({ err: err.message })
  }
}

const update = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.transactionId)

    if (!transaction.userId.equals(req.user._id)) {
      return res.status(403).send("You're not allowed to do that!")
    }

    const updatedTransaction = await Transaction.findByIdAndUpdate(
      req.params.transactionId,
      req.body,
      { new: true }
    )

    // Append req.user to the author property:
    updatedTransaction._doc.userId = req.user

    // Issue JSON response:
    res.status(200).json(updatedTransaction)
  } catch (err) {
    res.status(500).json({ err: err.message })
  }
}

const deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.transactionId)

    if (!transaction.userId.equals(req.user._id)) {
      return res.status(403).send("You're not allowed to do that!")
    }

    const deletedTransaction = await Transaction.findByIdAndDelete(req.params.transactionId)
    res.status(200).json(deletedTransaction)
  } catch (err) {
    res.status(500).json({ err: err.message })
  }
}


module.exports = {
    create,
    index,
    show,
    update,
    deleteTransaction,
}
