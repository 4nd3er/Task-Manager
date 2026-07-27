import express from 'express';

const app = express();

app.get('/', (req, res) => {
    res.send('Hello again!')
})

app.listen(3000, () => {
    console.log('hello world again!');
})