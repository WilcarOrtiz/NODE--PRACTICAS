import express from 'express'
import logger from 'morgan'
import dotenv from 'dotenv'
dotenv.config();
import { createClient } from '@libsql/client'

import { Server } from 'socket.io'
import { createServer } from 'node:http'


const port = process.env.PORT ?? 3000
const app = express()
const server = createServer(app)
const io = new Server(server, { connectionStateRecovery: {} })

const db = createClient(
    {
        url: process.env.TURSO_URL,
        authToken: process.env.TURSO_TOKEN,
    }
)

await db.execute(`
    CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    content TEXT,
    username TEXT)
    `)


io.on('connection', async (socket) => {
    socket.on('disconnect', () => {
        console.log('an user has disconnect')
    })

    socket.on('chat message', async (msg) => {
        let result
        let username = socket.handshake.auth.username ?? 'anonymous'
        try {
            result = await db.execute({
                sql: 'INSERT INTO messages (content, username) VALUES (:msg,:username)',
                args: { msg, username }
            })
        } catch (error) {
            console.log(error)
            return
        }
        io.emit('chat message', msg, result.lastInsertRowid.toString(), username)
    })

    if (!socket.recovered) {
        try {
            const result = await db.execute({
                sql: 'SELECT id, content, username FROM messages WHERE id > ?',
                args: [socket.handshake.auth.serverOffset ?? 0]
            })

            result.rows.forEach(
                row => {
                    io.emit('chat message', row.content, row.id.toString(), row.username)
                }
            )
        } catch (error) {
            console.log(error)
        }
    }
})


app.use(logger('dev'))

app.get('/', (req, res) => {
    res.sendFile(process.cwd() + '/client/index.html')
})

server.listen(port, () => {
    console.log(`server listening ${port}`)
})













