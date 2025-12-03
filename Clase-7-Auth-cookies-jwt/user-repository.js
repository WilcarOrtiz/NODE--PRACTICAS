import DBLocal from 'db-local'
import crypto from 'crypto'
import bcrypt from 'bcrypt'

const { Schema } = new DBLocal({ path: './db' })

const User = Schema('User', {
    _id: { type: String, required: true },
    username: { type: String, required: true },
    password: { type: String, required: true }
})

class Validaciones {
    static username({ username }) {
        console.log("username:", username)
        if (typeof username != 'string') throw new Error('Username must be a string')
        if (username.length < 3) throw new Error('Username no puede ser menor a 3 caracteres')
    }

    static password({ password }) {
        console.log("password:", password)
        if (typeof password != 'string') throw new Error('Password must be a string')
        if (password.length < 6) throw new Error('password no puede tener menos de 6 caracteres')
    }
}

export class UserRepository {
    static async create({ username, password }) {
        Validaciones.username({ username })
        Validaciones.password({ password })

        // 1. validar que no existe}
        const user = User.findOne({ username })
        if (user) throw new Error('El usuario ya existe')
        const id = crypto.randomUUID()

        //2. encryptar
        const hashedPassword = await bcrypt.hash(password, 10)
        User.create({
            _id: id,
            username,
            password: hashedPassword
        }).save()

        return id
    }

    static async login({ username, password }) {
        Validaciones.username({ username })
        Validaciones.password({ password })

        const user = User.findOne({ username })
        if (!user) throw new Error('El usuario no existe...')

        const isValid = await bcrypt.compare(password, user.password)
        if (!isValid) throw new Error('No es la misma contraseña...')

        const { password: _, ...publicUser } = user

        return publicUser
    }
}