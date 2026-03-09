const express = require('express')
const serverConnect = require('./config/serverConnect.js')
const cors = require('cors')

serverConnect()
const todoRoutes = require('./routes/user.routes')

require('dotenv').config()



const app = express()
const PORT = process.env.PORT || 3000

app.use(
cors({
		methods: 'GET, POST, DELETE, PATCH',
		origin: "http://127.0.0.1:5500"
	}))

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use('', todoRoutes)

app.listen(PORT, () => {
	console.log(`Server is running on port: ${PORT}`)
})
