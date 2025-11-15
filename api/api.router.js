const express = require('express')
const router = express.Router()
const expenseModel = require('../data/expenseModel')

router.get('/expenses', async (req, res) => {
    try {
        const expenses = await expenseModel.getAllExpenses()
        res.json(expenses)
    } catch (error) {
        console.error("Error reading expenses:", error)
        res.status(500).json({ message: "მონაცემების წაკითხვის შეცდომა." })
    }
})

router.get('/expenses/:id', async (req, res) => {
    try {
        const id = req.params.id
        const expense = await expenseModel.getExpenseById(id)
        
        if (!expense) {
            return res.status(404).json({ message: 'ხარჯი ვერ მოიძებნა' })
        }
        res.json(expense)
    } catch (error) {
        console.error("Error reading expense by ID:", error)
        res.status(500).json({ message: "მონაცემების წაკითხვის შეცდომა." })
    }
})


router.post('/expenses', async (req, res) => {
    try {
        const newExpense = await expenseModel.createExpense(req.body)
        res.status(201).json(newExpense)
    } catch (error) {
        console.error("Error creating expense:", error)
        res.status(500).json({ message: "ხარჯის შექმნის შეცდომა." })
    }
})


router.put('/expenses/:id', async (req, res) => {
    try {
        const id = req.params.id
        const updatedExpense = await expenseModel.updateExpense(id, req.body)
        
        if (!updatedExpense) {
            return res.status(404).json({ message: 'ხარჯი ვერ მოიძებნა' })
        }
        res.json(updatedExpense)
    } catch (error) {
        console.error("Error updating expense:", error)
        res.status(500).json({ message: "ხარჯის განახლების შეცდომა." })
    }
})


router.delete('/expenses/:id', async (req, res) => {
    try {
        const id = req.params.id
        const success = await expenseModel.deleteExpense(id)
        
        if (success) {
            return res.status(204).send()
        }
        res.status(404).json({ message: 'ხარჯი ვერ მოიძებნა' })
    } catch (error) {
        console.error("Error deleting expense:", error)
        res.status(500).json({ message: "ხარჯის წაშლის შეცდომა." })
    }
})

module.exports = router