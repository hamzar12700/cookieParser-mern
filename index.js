import express from 'express'
import cookieParser from 'cookie-parser';
let app = express();

app.use(cookieParser())
app.get('/', (req, res) => {
    res.send({ msg: 'this is home page' })
})

app.get('/set-cookie', (req, res) => {
    res.cookie("username", "Hamza Raza", {
        httpOnly: true,
        maxAge: 1000 * 60 * 15     // 15 minute
    })
})

app.listen(3000, () => {
    console.log('server is running on 3000');
})

console.log(express);

