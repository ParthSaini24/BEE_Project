import express from 'express'
import { getCarDataById, getCarsData } from './controllers/getData.js'
import { logger } from './middlewares/logger.js'
const app = express()
app.use(logger)

app.use(express.static("public"))

app.get("/getallcardetails", getCarsData)
app.get("/cars/:id", getCarDataById)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Your server is running at port ${PORT}`)
})

app.get("/errorhandling", (req, res, next) => {
    const error = new Error("Error occurred")
    next(error)
})

app.use((err, req, res, next) => {
    console.error(err)
    res.status(500).json({
        message: "Something went wrong"
    })
})