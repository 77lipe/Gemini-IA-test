const express = require('express')
const cors = require('cors')
const { error } = require('console')
const {main} = require('./gemini-start')
// const bodyparserJSON = bodyparser.json()

const app = express()
app.use(express.json())
app.use(cors())

app.post('/generate', async (req, res) =>{
    try {
        const userText = req.body.text

        if(!userText){
            return res.status(400).send({ error: 'Não foi recebido nenhum texto no campo "text".' })
        }
        const  iaResponse = await main(userText)
        res.send({ iaResponse})
    } catch (error) {
        res.send({ error: error.message })
    }
})


app.listen(3000, ()=> {
    console.log('API rodando...')
})



