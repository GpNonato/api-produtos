const sql = require('mssql')
const config = require('../../config/database')

async function getProdutos() {
  try {
    let pool = await sql.connect(config)
    let produtos = await pool.request().query('SELECT * FROM Produtos ORDER BY Nome')
    return produtos.recordsets
  } catch (error) {
    console.log(error)
  }
}

async function getProdutoByCodigo(codigo) {
  try {
    let pool = await sql.connect(config)
    let resultado = await pool.request()
      .input('Codigo', sql.NVarChar(50), codigo)
      .query('SELECT * FROM Produtos WHERE Codigo = @Codigo')
    return resultado.recordsets
  } catch (error) {
    console.log(error)
  }
}

async function getProdutosByCategoria(categoria) {
  try {
    let pool = await sql.connect(config)
    let resultado = await pool.request()
      .input('Categoria', sql.NVarChar(100), categoria)
      .query("SELECT * FROM Produtos WHERE Categoria LIKE '%' + @Categoria + '%' ORDER BY Nome")
    return resultado.recordsets
  } catch (error) {
    console.log(error)
  }
}

async function criarProduto(produto) {
  try {
    let pool = await sql.connect(config)
    let resultado = await pool.request()
      .input('Nome', sql.NVarChar(150), produto.Nome)
      .input('Codigo', sql.NVarChar(50), produto.Codigo)
      .input('Preco', sql.Decimal(10, 2), produto.Preco)
      .input('Descricao', sql.NVarChar(500), produto.Descricao)
      .input('Quantidade', sql.Int, produto.Quantidade)
      .input('Avaliacao', sql.Decimal(3, 2), produto.Avaliacao)
      .input('Categoria', sql.NVarChar(100), produto.Categoria)
      .input('Imagem', sql.NVarChar(500), produto.Imagem)
      .query('INSERT INTO Produtos (Nome, Codigo, Preco, Descricao, Quantidade, Avaliacao, Categoria, Imagem) VALUES (@Nome, @Codigo, @Preco, @Descricao, @Quantidade, @Avaliacao, @Categoria, @Imagem); SELECT * FROM Produtos WHERE Id = SCOPE_IDENTITY()')
    return resultado.recordsets
  } catch (error) {
    console.log(error)
  }
}

async function atualizarProduto(id, produto) {
  try {
    let pool = await sql.connect(config)
    let resultado = await pool.request()
      .input('Id', sql.Int, id)
      .input('Nome', sql.NVarChar(150), produto.Nome)
      .input('Codigo', sql.NVarChar(50), produto.Codigo)
      .input('Preco', sql.Decimal(10, 2), produto.Preco)
      .input('Descricao', sql.NVarChar(500), produto.Descricao)
      .input('Quantidade', sql.Int, produto.Quantidade)
      .input('Avaliacao', sql.Decimal(3, 2), produto.Avaliacao)
      .input('Categoria', sql.NVarChar(100), produto.Categoria)
      .input('Imagem', sql.NVarChar(500), produto.Imagem)
      .query('UPDATE Produtos SET Nome=@Nome, Codigo=@Codigo, Preco=@Preco, Descricao=@Descricao, Quantidade=@Quantidade, Avaliacao=@Avaliacao, Categoria=@Categoria, Imagem=@Imagem WHERE Id=@Id; SELECT * FROM Produtos WHERE Id=@Id')
    return resultado.recordsets
  } catch (error) {
    console.log(error)
  }
}

async function deletarProduto(id) {
  try {
    let pool = await sql.connect(config)
    let resultado = await pool.request()
      .input('Id', sql.Int, id)
      .query('SELECT * FROM Produtos WHERE Id=@Id; DELETE FROM Produtos WHERE Id=@Id')
    return resultado.recordsets
  } catch (error) {
    console.log(error)
  }
}

module.exports = {
  getProdutos,
  getProdutoByCodigo,
  getProdutosByCategoria,
  criarProduto,
  atualizarProduto,
  deletarProduto,
}
