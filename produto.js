class Produto {
  constructor(Id, Nome, Codigo, Preco, Descricao, Quantidade, Avaliacao, Categoria, Imagem) {
    this.Id = Id
    this.Nome = Nome
    this.Codigo = Codigo
    this.Preco = Preco
    this.Descricao = Descricao
    this.Quantidade = Quantidade
    this.Avaliacao = Avaliacao
    this.Categoria = Categoria
    this.Imagem = Imagem
  }
}

module.exports = Produto
