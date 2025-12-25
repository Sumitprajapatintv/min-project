const express = require('express');
const bodyParser = require('body-parser');
const dbConfig = require('./config/database.config.js');
const mongoose = require('mongoose');
const OrderRoute = require('./route/order.js')
const app = express();
const dotenv = require('dotenv');
dotenv.config();

const url = process.env.MONGO_URL; // Replace with your MongoDB connection URL
mongoose.connect(url, {  });
const con = mongoose.connection;

app.use(express.json());

try {
    con.on('open', () => {
        console.log('Connected to the database');
    })
} catch (error) {
    console.log("Error: " + error);
}
app.use(bodyParser.urlencoded({ extended: true }))
app.use(bodyParser.json())
// app.get('/api/', (req, res) => {
//     res.json({"message": "Hello Crud Node Express"});
// });


app.use('/api/order/',OrderRoute)
app.listen(5000, () => {
    console.log("Server is listening on port 3000");
});