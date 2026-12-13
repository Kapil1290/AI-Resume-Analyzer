require('dotenv').config()
const app = require('./src/app')
const connectDB = require('./src/db/db')

connectDB();

app.listen(3000, (req, res)=>{
    console.log("App is running on port 3000");
})

app.get('/', (req,res)=>{
    res.status(200).json({
        message: "Hello from port 3000"
    })
})