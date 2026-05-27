const express = require('express')
const router = express.Router()
const Produto = require('./produto.model')
const repository = require('./produto.repository')

router.get('/produtos', async (req, res) => {
  const result = await repository.getProdutos()
  res.json(result[0])
})

router.get('/produtos/codigo/:codigo', async (req, res) => {
  const result = await repository.getProdutoByCodigo(req.params.codigo)
  res.json(result[0])
})

router.get('/produtos/categoria/:categoria', async (req, res) => {
  const result = await repository.getProdutosByCategoria(req.params.categoria)
  res.json(result[0])
})

router.post('/produtos', async (req, res) => {
  const produto = new Produto(
    null,
    req.body.Nome,
    req.body.Codigo,
    req.body.Preco,
    req.body.Descricao,
    req.body.Quantidade,
    req.body.Avaliacao,
    req.body.Categoria,
    req.body.Imagem
  )
  const result = await repository.criarProduto(produto)
  res.json(result[0])
})

router.put('/produtos/:id', async (req, res) => {
  const produto = new Produto(
    null,
    req.body.Nome,
    req.body.Codigo,
    req.body.Preco,
    req.body.Descricao,
    req.body.Quantidade,
    req.body.Avaliacao,
    req.body.Categoria,
    req.body.Imagem
  )
  const result = await repository.atualizarProduto(req.params.id, produto)
  res.json(result[0])
})

router.delete('/produtos/:id', async (req, res) => {
  const result = await repository.deletarProduto(req.params.id)
  res.json(result[0])
})

module.exports = router
