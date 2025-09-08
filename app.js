import express from 'express'
import connectDB from './config/mongoose-config.js'
import ENV from './config/env-config.js'

const app = express()

connectDB();

app.use(express.json())

import createRouter from './routes/create-user.js'
import readRouter from './routes/read-user.js'
import updateRouter from './routes/update-user.js'
import deleteRouter from './routes/delete-user.js'

app.use('/register', createRouter)
app.use('/profile', readRouter)
app.use('/profile/update', updateRouter)
app.use('/profile/delete', deleteRouter)


const PORT = ENV.PORT

app.listen(PORT, () => {
  console.log(`APP running on port ${PORT}`)
})