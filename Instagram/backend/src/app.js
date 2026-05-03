const cors = require('cors')
const express = require('express');
const cookieParser = require("cookie-parser")
const morgan = require("morgan")
const path = require("path")
const app = express();

app.use(cors({
    credentials: true,
    origin: [
    "http://localhost:5173",
    "http://localhost:5174",
    "http://localhost:5175",
    ],
    methods: ["GET", "POST", "PUT", "DELETE"],
}))

app.use(express.json());
app.use(cookieParser())
app.use(morgan("dev"))
app.use(express.static("./public"))



/* require routes */
const authRouter = require("./routes/auth.routes")
const postRouter = require("./routes/post.routes")
const userRouter = require("./routes/user.routes")

/* using routes */
app.use("/api/auth", authRouter)
app.use("/api/posts", postRouter)
app.use("/api/users", userRouter)

/* fallback - commented out for now
app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "..", "/public/index.html"))
})
*/

module.exports = app;