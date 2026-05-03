const cors = require('cors')
const express = require('express')
const cookieParser = require('cookie-parser')
const morgan = require("morgan")
const path = require("path")

const app = express()

/**
 * Routes
 */
const authRoutes = require('./routes/auth.routes')
const songRoutes = require('./routes/song.routes')

app.use(cors({
    origin: 'https://spotify-5x4t.onrender.com',
    credentials: true
}))
app.use(express.json())
app.use(cookieParser())
app.use(morgan("dev"))
app.use('/api/auth', authRoutes)
app.use('/api/songs', songRoutes)
app.use(express.static("./public"))

app.use("*name", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "/public/index.html"))
})

module.exports = app