const express = require('express')
const path = require('path')
const apiRouter = require('./api/api.router')
const expenseModel = require('./data/expenseModel')

const PORT = 3000
const app = express()

app.set('view engine', 'ejs')
app.set('views', path.join(__dirname, 'views'))

app.use(express.static(path.join(__dirname, 'public')))

app.use(express.urlencoded({ extended: true }))
app.use(express.json())


const viewRouter = express.Router()

viewRouter.get('/', async (req, res) => {
    try {
        const { category } = req.query
        let expenses = await expenseModel.getAllExpenses()

        if (category) {
            const normalizedCategory = category.trim().toLowerCase()
            expenses = expenses.filter(e =>
                e.category && e.category.toLowerCase().includes(normalizedCategory)
            )
        }

        res.render('pages/home', {
            title: 'მთავარი გვერდი',
            expenses: expenses,
            currentCategory: category || ''
        })
    } catch (error) {
        console.error("View Router Error (Home):", error)
        res.status(500).send("მონაცემების ჩატვირთვის შცდომა.")
    }
})

viewRouter.get('/create', (req, res) => {
    res.render('pages/create', { title: 'ახალი ხარჯი', error: null })
})

viewRouter.post('/create', async (req, res) => {
    try {
        await expenseModel.createExpense(req.body)
        res.redirect('/')
    } catch (error) {
        console.error("View Router Error (Create POST):", error)
        res.render('pages/create', {
            title: 'ახალი ხარჯი',
            error: 'ხარჯის შექმნის შეცდომა.'
        })
    }
})

viewRouter.get('/details/:id', async (req, res) => {
    try {
        const expense = await expenseModel.getExpenseById(req.params.id)
        if (!expense) return res.status(404).send('ხარჯი ვერ მოიძებნ')
        res.render('pages/details', { title: 'ხარჯის დეტალები', expense })
    } catch (error) {
        console.error("View Router Error (Details):", error)
        res.status(500).send("დეტალების ჩატვირთვის შეცდომა.")
    }
})

viewRouter.get('/update/:id', async (req, res) => {
    try {
        const expense = await expenseModel.getExpenseById(req.params.id)
        if (!expense) return res.status(404).send('ხარჯი ვერ მოიძება')
        res.render('pages/update', {
            title: 'ხარჯის განახლება',
            expense: expense,
            error: null
        })
    } catch (error) {
        console.error("View Router Error", error)
        res.status(500).send("განახლების ფორმის ჩატვირთვს შეცდომა.")
    }
})

viewRouter.post('/update/:id', async (req, res) => {
    try {
        const updated = await expenseModel.updateExpense(req.params.id, req.body)
        if (!updated) return res.status(404).send('ხარჯი ვერ მოიძებნა განახლებისს')
        res.redirect('/details/' + req.params.id)
    } catch (error) {
        console.error("View Router Error ", error)
        const expense = await expenseModel.getExpenseById(req.params.id)
        res.render('pages/update', {
            title: 'ხარჯის განახლება',
            expense: expense,
            error: 'ხარჯის განახლების შეცდომა'
        })
    }
})

viewRouter.post('/delete/:id', async (req, res) => {
    try {
        const deleted = await expenseModel.deleteExpense(req.params.id)
        if (!deleted) return res.status(404).send('ხარჯი ვერ მოიძებნა')
        res.redirect('/')
    } catch (error) {
        console.error("View Router Erro:", error)
        res.status(500).send("ხარჯის წაშლის შეცდომ.")
    }
})

app.use('/', viewRouter)
app.use('/api', apiRouter)
app.listen(PORT, () => {



    console.log(`Server running on http://localhost:${PORT}`)

})


// ესეიგი ფილტრი ვერ ავამუშავე მაგრა ვიწვალე სხვათაშორის ყველანაირი AI დავიხმარე და მაგრა ვიწაველ ესეიგი :დ
//ფილტრზე ნერვები მომეშალა ვერ ავამოქმედე იმ პროექტს სამწუხაროდ ვერ ჩავუჯდები რაღაცა ოჯახური პრობლემების გამომდინარე
// შეიძლება ვერ შემოვიდე შემდეგ ლექციაზე მაგრამ ვეცდები რომ დავესწრო
//წესით სწორედ გავაკეტე ფრონტ ის გაკეთება ძალიან დამეზარა :( 