const jwt = require('jsonwebtoken')
const config = require('./config')
const result = require('./result')

function authUser(req,res,next){

     const url = req.url
     if(url == '/user/sigin' || '/user/signup'){
        next()
     }else{

        const bearertoken = req.headers.authorization
        if(bearertoken){
            const token = bearertoken.split('')[1]
            try{
                const payload = jwt.verify(token,config.secret)
                req.headers.uid = payload.uid
                next()
            }catch(ex){
                res.send(result.createResult('Token is Invalid'))
            }
        }else
            res.send(result.createResult('Token is Missing'))
     }

}

module.exports = authUser