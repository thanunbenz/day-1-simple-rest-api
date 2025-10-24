const express = require('express');
const { pool }  = require('./config/db');
const app = express();
const port = 3000;
const todo = require('./routers/todo')
app.use(express.json());

app.use('/api', todo);

app.use('/health', (req, res) => {
    res.status(200).send('OK');
})

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

