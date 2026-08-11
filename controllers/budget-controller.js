const express = require("express");
const Budget = require("../models/budget");

const create = async (req, res) => {
  try {
    req.body.userId = req.user._id;
    const budget = await Budget.create(req.body);
    // budget._doc.userId = req.userId;
    res.status(201).json(budget);
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
};
const index = async (req, res) => {
  try {
    const budget = await Budget.find({})
      .populate("userId")
      .sort({ createdAt: "desc" });
    res.status(200).json(budget);
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
};
const show = async (req, res) => {
  try {
    const budget = await Budget.findById(req.params.budgetId).populate(
      "userId",
    );
    res.status(200).json(budget);
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
};
const update = async (req, res) => {
  try {
    const budget = await Budget.findById(req.params.budgetId);
    if (!budget.userId.equals(req.user._id)) {
      return res.status(403).send("You are not allowed");
    }
    const updatedBudget = await Budget.findByIdAndUpdate(
      req.params.budgetId,
      req.body,
      { new: true },
    );
    updatedBudget._doc.userId = req.user;
    res.status(200).json(updatedBudget);
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
};
const deleteBudget = async (req, res) => {
  try {
    const budget = await Budget.findById(req.params.budgetId);
    if (!budget.userId.equals(req.user._id)) {
      return res.status(403).send("You are not allowed");
    }
    const deletedBudget = await Budget.findByIdAndDelete(req.params.budgetId)
    res.status(200).json(deletedBudget)
  } catch (err) {
    res.status(500).json({ err: err.message })
  }
};

module.exports = {
  create,
  index,
  show,
  update,
  deleteBudget,
};
