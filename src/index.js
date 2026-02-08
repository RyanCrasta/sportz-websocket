import express from 'express'

const app = express();

const PORT = 8000;

app.use(express.json())


app.get('/', (req, res) => {
    res.send('hello from express server')
})

app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`)
})