var Db = require('./dbconfig')
var Produto = require('./produto')
const dboperations = require('./dboperations')

var express = require('express')
var bodyParser = require('body-parser')
var cors = require('cors')
var app = express()
var router = express.Router()

app.use(bodyParser.urlencoded({ extended: true }))
app.use(bodyParser.json())
app.use(cors())
app.use('/api', router)

router.route('/produtos').get((request, response) => {
  dboperations.getProdutos().then(result => {
    response.json(result[0])
  })
})

router.route('/produtos/codigo/:codigo').get((request, response) => {
  dboperations.getProdutoByCodigo(request.params.codigo).then(result => {
    response.json(result[0])
  })
})

router.route('/produtos/categoria/:categoria').get((request, response) => {
  dboperations.getProdutosByCategoria(request.params.categoria).then(result => {
    response.json(result[0])
  })
})

router.route('/produtos').post((request, response) => {
  let produto = new Produto(
    null,
    request.body.Nome,
    request.body.Codigo,
    request.body.Preco,
    request.body.Descricao,
    request.body.Quantidade,
    request.body.Avaliacao,
    request.body.Categoria,
    request.body.Imagem
  )
  dboperations.criarProduto(produto).then(result => {
    response.json(result[0])
  })
})

router.route('/produtos/:id').put((request, response) => {
  let produto = new Produto(
    null,
    request.body.Nome,
    request.body.Codigo,
    request.body.Preco,
    request.body.Descricao,
    request.body.Quantidade,
    request.body.Avaliacao,
    request.body.Categoria,
    request.body.Imagem
  )
  dboperations.atualizarProduto(request.params.id, produto).then(result => {
    response.json(result[0])
  })
})

router.route('/produtos/:id').delete((request, response) => {
  dboperations.deletarProduto(request.params.id).then(result => {
    response.json(result[0])
  })
})

var port = process.env.PORT || 3000
app.listen(port, () => {
  console.log('Api de Produtos rodando na porta: ' + port)
})
