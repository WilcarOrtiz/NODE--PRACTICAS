import express from 'express'
import dotev from 'dotenv'
import jwt from 'jsonwebtoken'
import cookieParser from 'cookie-parser'
import { UserRepository } from './user-repository.js'

const PORT = process.env.PORT || 3000

dotev.config()
const app = express()
app.set('view engine', 'ejs')
app.use(express.json())
app.use(cookieParser())

app.use((req, res, next) => {
    const token = req.cookies.access_token
    req.session = { user: null }
    try {
        const data = jwt.verify(token, process.env.SECRET_KEY_JWT)
        req.session.username = data.username
    } catch { }
    next()
})


app.get('/', (req, res) => {
    const { username } = req.session
    res.render('index', { username })
})

app.post('/login', async (req, res) => {
    const { username, password } = req.body
    try {
        const user = await UserRepository.login({ username, password })
        const token = jwt.sign(
            { id: user._id, username: user.username },
            process.env.SECRET_KEY_JWT,
            { expiresIn: '1h' }
        )

        res.cookie('access_token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 1000 * 60 * 60
        }).send({ token })
    } catch (error) {
        res.status(401).send(error.message)
    }
})

app.post('/register', async (req, res) => {
    const { username, password } = req.body
    try {
        const id = await UserRepository.create({ username, password })
        res.send({ id })
    } catch (error) {
        res.status(400).send(error.message)
    }
})

app.get('/protected', (req, res) => {
    const { username } = req.session
    if (!username) return res.status(403).send('Acceso no autorizado')
    res.render('protected', { username })
})

app.post('/logout', (req, res) => {
    res.clearCookie('access_token').render('index')
})

app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto ${PORT}`)
})
