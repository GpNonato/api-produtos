/* ============================================================
   Migration 001 — adiciona coluna Imagem + constraints + seed
   Idempotente: pode rodar mais de uma vez sem erro.

   IMPORTANTE: arquivo em UTF-8. Rode com -f 65001 ou os acentos
   serão corrompidos:
     sqlcmd -f 65001 -S "localhost,55482" -d ApiProdutos -U sa -P teste123 -i .\migrations\001-imagem-constraints.sql
   ============================================================ */

-- Coluna Imagem
IF NOT EXISTS (
  SELECT 1 FROM sys.columns
  WHERE Name = N'Imagem' AND Object_ID = OBJECT_ID(N'Produtos')
)
BEGIN
  ALTER TABLE Produtos ADD Imagem NVARCHAR(500) NULL;
  PRINT 'Coluna Imagem adicionada.';
END
ELSE
  PRINT 'Coluna Imagem ja existe.';
GO

-- UNIQUE(Codigo)
IF NOT EXISTS (
  SELECT 1 FROM sys.objects
  WHERE name = N'UQ_Produtos_Codigo' AND type = 'UQ'
)
BEGIN
  ALTER TABLE Produtos
    ADD CONSTRAINT UQ_Produtos_Codigo UNIQUE (Codigo);
  PRINT 'Constraint UQ_Produtos_Codigo adicionada.';
END
ELSE
  PRINT 'Constraint UQ_Produtos_Codigo ja existe.';
GO

-- CHECK 0 <= Avaliacao <= 5
IF NOT EXISTS (
  SELECT 1 FROM sys.objects
  WHERE name = N'CK_Produtos_Avaliacao' AND type = 'C'
)
BEGIN
  ALTER TABLE Produtos
    ADD CONSTRAINT CK_Produtos_Avaliacao CHECK (Avaliacao BETWEEN 0 AND 5);
  PRINT 'Constraint CK_Produtos_Avaliacao adicionada.';
END
ELSE
  PRINT 'Constraint CK_Produtos_Avaliacao ja existe.';
GO

-- CHECK Quantidade >= 0
IF NOT EXISTS (
  SELECT 1 FROM sys.objects
  WHERE name = N'CK_Produtos_Quantidade' AND type = 'C'
)
BEGIN
  ALTER TABLE Produtos
    ADD CONSTRAINT CK_Produtos_Quantidade CHECK (Quantidade >= 0);
  PRINT 'Constraint CK_Produtos_Quantidade adicionada.';
END
ELSE
  PRINT 'Constraint CK_Produtos_Quantidade ja existe.';
GO

-- Seed inicial (apenas se a tabela estiver vazia)
IF (SELECT COUNT(*) FROM Produtos) = 0
BEGIN
  INSERT INTO Produtos (Nome, Codigo, Preco, Descricao, Quantidade, Avaliacao, Categoria, Imagem) VALUES
    (N'Fone bluetooth Aero',     N'P001',  249.90, N'Fone over-ear sem fio, cancelamento de ruido passivo, 28h de bateria.',       14, 4, N'Áudio',       N'https://images.unsplash.com/photo-1518443855757-dfadac7101ae?w=400&q=80'),
    (N'Caneca esmaltada 350ml',  N'P002',   39.00, N'Caneca de aço esmaltado em branco com borda preta. Vai à fogueira.',           62, 5, N'Casa',         N'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&q=80'),
    (N'Mouse mecânico Pulse',    N'P003',  189.00, N'Sensor óptico 16000 DPI, switches ópticos, RGB por zona.',                      8, 4, N'Periféricos',  N'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&q=80'),
    (N'Caderno pautado A5',      N'P004',   24.90, N'192 paginas, papel 90g/m2, capa cartonada. Costura aparente.',                134, 5, N'Papelaria',    N'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&q=80'),
    (N'Teclado Compacto 65%',    N'P005',  599.00, N'Layout ABNT2 65%, hot-swap, switches lineares lubrificados.',                   5, 5, N'Periféricos',  N'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&q=80'),
    (N'Garrafa termica 750ml',   N'P006',   89.00, N'Aço inox de parede dupla. Mantem quente por 12h, gelado por 24h.',             47, 4, N'Casa',         N'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&q=80'),
    (N'Câmera Mirrorless X-3',   N'P007', 4990.00, N'Sensor APS-C 26MP, gravação 4K60, estabilização de 5 eixos.',                   3, 5, N'Foto',         N'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&q=80'),
    (N'Tênis de corrida Drift',  N'P008',  459.00, N'Mesh respiravel, entressola em EVA, drop de 8mm.',                              22, 4, N'Esporte',      N'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&q=80'),
    (N'Caneta tinteiro Eco',     N'P009',  129.00, N'Corpo em resina ecologica, pena de aço medio. Aceita cartucho ou bombinha.',   19, 5, N'Papelaria',    N'https://images.unsplash.com/photo-1583485088034-697b5bc36b92?w=400&q=80'),
    (N'Luminaria de mesa LED',   N'P010',  219.00, N'3000K-6500K, ajuste de intensidade em 5 niveis, USB-C.',                       11, 4, N'Casa',         N'https://images.unsplash.com/photo-1565636192335-c3a8a3a85f54?w=400&q=80'),
    (N'Mochila urbana 22L',      N'P011',  279.00, N'Tecido ripstop impermeavel, compartimento para notebook 15 polegadas.',        30, 4, N'Acessórios',   N'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&q=80'),
    (N'Relogio analogico Field', N'P012',  749.00, N'Caixa de 38mm em aço, mostrador areia, pulseira NATO trocavel.',                6, 5, N'Acessórios',   N'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400&q=80');
  PRINT 'Seed inicial de 12 produtos inserido.';
END
ELSE
  PRINT 'Tabela Produtos ja contem dados — seed pulado.';
GO
