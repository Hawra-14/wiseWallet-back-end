const express = require("express")
const Budget = require("../models/budget")

const create = async (req,res) => {
    try{
        req.body.userId = req.body._id 
        const budget = await Budget.create(req.body)
        budget._doc.userId = req.userId
        res.status(201).json(budget)

    } catch(err){
        res.status(500).json({err: err.message })
    }
}
module.exports = {
    create ,
}