import dotenv from "dotenv"
import { GoogleGenerativeAI } from "@google/generative-ai"
// import express from "express"

const {API_KEY} = require('../teste_IA/.env.local')

dotenv.config()

// const app = express()
// const port = 3000

const genAI = new GoogleGenerativeAI(process.env.API_KEY)

async function main(txt) {
    const model = genAI.getGenerativeModel({ model: "gemini-pro"})

    const prompt = txt
    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()
    
    return text

}


export {
    main
}