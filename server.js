const app = require('./src/app')

const port = process.env.PORT || 3000
app.listen(port, () => {
  console.log('Api de Produtos rodando na porta: ' + port)
})
