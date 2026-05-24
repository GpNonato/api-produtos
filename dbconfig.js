// Reads from env vars when present (used by Docker); falls back to local values.
const config = {
  server: process.env.DB_SERVER || 'localhost',
  authentication: {
    type: 'default',
    options: {
      userName: process.env.DB_USER || 'sa',
      password: process.env.DB_PASSWORD || 'teste123',
    },
  },
  options: {
    encrypt: process.env.DB_ENCRYPT === 'true',
    trustServerCertificate: true,
    database: process.env.DB_NAME || 'ApiProdutos',
  },
  port: Number(process.env.DB_PORT) || 55482,
}

module.exports = config
