const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const pool = require('../utils/db')
const config = require('../utils/config')
const result = require('../utils/result')


const router = express.Router()

router.get('/', (req, res) => {
    const sql = `SELECT * FROM user`
    pool.query(sql, (error, data) => {
        res.send(result.createResult(error, data))
    })
})


router.post('/signup', async (req, res) => {
    const sql = `INSERT INTO user(firstName,lastName,email,password,phoneno,address) VALUES(?,?,?,?,?,?)`
    const { firstName,lastName,email,password,phoneno,address } = req.body
    try {
        const hashPassword = await bcrypt.hash(password, config.saltRound)
        pool.query(sql, [firstName,lastName,email,hashPassword,phoneno,address], (error, data) => {
            res.send(result.createResult(error, data))
        })
    } catch (error) {
        res.send(result.createResult(error))
    }
})


router.post('/signin', (req, res) => {
    const sql = `SELECT * FROM user WHERE email=?`
    const { email, password } = req.body
    pool.query(sql, [email], async (error, data) => {
        if (data.length == 0)
            res.send(result.createResult('Invalid Email'))
        else {
            const userData = data[0]
            try {
                const passwordMatched = await bcrypt.compare(password, userData.password)
                if (passwordMatched) {
                    const payload = { uid: userData.uid }
                    const token = jwt.sign(payload, config.secret)
                    const user = {
                        token,
                        firstName: userData.firstName,
                        lastName:userData.lastName,
                        email: userData.email,
                        phoneno: userData.phoneno
                    }
                    res.send(result.createResult(null, user))
                }
                else
                    res.send(result.createResult('Invalid Password'))
            } catch (ex) {
                res.send(result.createResult(ex))
            }
        }
    })
})






module.exports = router