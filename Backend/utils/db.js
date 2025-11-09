const mysql = require("mysql2")

const pool = mysql.createPool({
    host: 'localhost',
    user:'kd2-pallavi-92426',
    password:'manager',
    database: 'quotes_db'
})

module.exports = pool