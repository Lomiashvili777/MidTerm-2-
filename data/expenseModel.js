const fs = require('fs/promises')
const path = require('path')

const expensesFilePath = path.join(__dirname, '..', 'expenses.json')

async function readExpenses() {
    try {
        const data = await fs.readFile(expensesFilePath, 'utf-8')
        let expenses = JSON.parse(data)
        
        return expenses.map(e => ({
            ...e,
            id: parseInt(e.id)
        }))
    } catch (error) {
        if (error.code === 'ENOENT') {
            return []
        }
        throw error
    }
}

async function writeExpenses(expenses) {
    await fs.writeFile(expensesFilePath, JSON.stringify(expenses, null, 4))
}

async function getAllExpenses() {
    return await readExpenses()
}

async function getExpenseById(id) {
    const expenses = await readExpenses()
    const numericId = parseInt(id)
    return expenses.find(e => e.id === numericId)
}

async function createExpense(expenseData) {
    const expenses = await readExpenses()
    
    const lastId = expenses[expenses.length - 1]?.id || 0
    const newId = lastId + 1
    
    const newExpense = {
        id: newId,
        name: expenseData.name,
        amount: parseFloat(expenseData.amount),
        date: expenseData.date || new Date().toISOString().split('T')[0]
    }
    expenses.push(newExpense)
    await writeExpenses(expenses)
    return newExpense
}

async function updateExpense(id, updateData) {
    const numericId = parseInt(id)
    const expenses = await readExpenses()
    const index = expenses.findIndex(e => e.id === numericId)

    if (index === -1) {
        return null
    }

    expenses[index] = {
        ...expenses[index],
        name: updateData.name || expenses[index].name,
        amount: parseFloat(updateData.amount) || expenses[index].amount,
        date: updateData.date || expenses[index].date
    }

    await writeExpenses(expenses)
    return expenses[index]
}

async function deleteExpense(id) {
    const numericId = parseInt(id)
    let expenses = await readExpenses()
    const initialLength = expenses.length
    
    expenses = expenses.filter(e => e.id !== numericId)
    
    if (expenses.length < initialLength) {
        await writeExpenses(expenses)
        return true
    }
    return false
}

module.exports = {
    getAllExpenses,
    getExpenseById,
    createExpense,
    updateExpense,
    deleteExpense,
}