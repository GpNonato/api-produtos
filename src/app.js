const path = require('path')
const express = require('express')
const bodyParser = require('body-parser')
const cors = require('cors')
const produtoRoutes = require('./modules/produtos/produto.routes')

const app = express()

app.use(bodyParser.urlencoded({ extended: true }))
app.use(bodyParser.json())
app.use(cors())

app.use(express.static(path.join(__dirname, '..', 'public')))
app.use('/api', produtoRoutes)

module.exports = app
