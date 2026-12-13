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
        "http://localhost:8080"
    ],
    credentials:true
}));

// app.use((req, res, next) => {
//     console.log("Incoming Request:", req.method, req.url);
//     next();
// });

app.use('/api/auth', authRouter)
app.use('/api/interview', interviewRouter)


module.exports = app;