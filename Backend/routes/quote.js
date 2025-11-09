const express = require('express')


const pool = require('../utils/db')
const result = require('../utils/result')

const router = express.Router()


router.get('/', (req, res) => {
    const sql = `SELECT * FROM quote`
    pool.query(sql, (error, data) => {
        res.send(result.createResult(error, data))
    })
})

router.post('/addQuote', async (req, res) => {
    const sql = `INSERT INTO quote(author,contents) VALUES(?,?)`
    const { author,contents} = req.body
    try {
        
        pool.query(sql, [author,contents], (error, data) => {
            res.send(result.createResult(error, data))
        })
    } catch (error) {
        res.send(result.createResult(error))
    }
})

router.delete('/:id', (req, resp) => {
    const qid = req.params.id
    const sql = `DELETE FROM quote WHERE id = ${qid}`
    db.query(sql, (error, data) => {
        resp.send(result.createResult(error, data))
    })
})

// router.put('/:id', (req,resp) => {
//     const qid = req.params.id
//     const sql = `UPDATE quote SET price = ? , quantity = ? , shortDescription = ? WHERE id = ${bid}`
//     const{price,quantity,shortDescription} = req.body
//     db.query(sql, [price , quantity,shortDescription,bid] ,(error,data) => {
//         resp.send(result.createResult(error,data))
//     } )

// })

module.exports = router
