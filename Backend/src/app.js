const express = require('express')
const authRouter = require('./routes/auth.route')
const cookieParser = require('cookie-parser')
const cors = require('cors')
const interviewRouter = require('./routes/interview.routes')

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: [
        "https://my-frontend-latest-7c4o.onrender.com",
        "http://localhost:5173",
        "http://localhost:8080"
    ],
    credentials:true
}));

app.use('/api/auth', authRouter)
app.use('/api/interview', interviewRouter)


module.exports = app;