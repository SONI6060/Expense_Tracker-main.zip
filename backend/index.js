import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import bodyParser from 'body-parser';
import 'dotenv/config';

import expensesRouter from './routes/expenses.js';
import categoriesRouter from './routes/categories.js';

const app = express();
const port = process.env.PORT || 5000;
const cors = require("cors");

app.use(cors({origin: 'https://localhost:5174'}));
app.use(bodyParser.json());

app.use('/api/expenses', expensesRouter);
app.use('/api/categories', categoriesRouter);

app.get('/', (req, res) => {
  res.send('Hello from the backend!');
});
app.post('/',(req, res) =>{
  console.log(req.body);
  res.json({message: "Data recieved sucessfully"});
})

mongoose.connect(process.env.MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

app.listen(port, () => {
  console.log(`Server started at http://localhost:${port}`);
});