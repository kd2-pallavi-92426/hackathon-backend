const express = require('express')
const cors = require('cors')
const authUser = require('./utils/auth')

const userRouter = require('./routes/user')
const quoteRouter = require('./routes/quote')
const favRouter = require('./routes/favorite')

const app = express()

app.use(cors())

app.use(express.json())
app.use(authUser)
app.use('/user' , userRouter)
app.use('/quote',quoteRouter)
app.use('/favourite', favRouter)


app.listen(4000 ,'localhost' , () => {
    console.log("server started at port 4000")
})