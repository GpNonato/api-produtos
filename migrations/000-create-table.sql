/* ============================================================
   Migration 000 — cria tabela Produtos + trigger AtualizadoEm
   Idempotente. Roda apenas se a tabela ainda nao existir.
   ============================================================ */

IF NOT EXISTS (
  SELECT 1 FROM sys.objects WHERE name = N'Produtos' AND type = 'U'
)
BEGIN
  CREATE TABLE Produtos (
    Id           INT IDENTITY(1,1) PRIMARY KEY,
    Nome         NVARCHAR(150) NOT NULL,
    Codigo       NVARCHAR(50)  NOT NULL,
    Preco        DECIMAL(10,2) NOT NULL,
    Descricao    NVARCHAR(500) NULL,
    Quantidade   INT           NOT NULL DEFAULT 0,
    Avaliacao    DECIMAL(3,2)  NULL,
    Categoria    NVARCHAR(100) NULL,
    CriadoEm     DATETIME2     NOT NULL DEFAULT GETUTCDATE(),
    AtualizadoEm DATETIME2     NOT NULL DEFAULT GETUTCDATE()
  );
  PRINT 'Tabela Produtos criada.';
END
ELSE
  PRINT 'Tabela Produtos ja existe.';
GO

-- Trigger que atualiza AtualizadoEm em cada UPDATE
IF NOT EXISTS (
  SELECT 1 FROM sys.triggers WHERE name = N'TR_Produtos_AtualizadoEm'
)
BEGIN
  EXEC('
    CREATE TRIGGER TR_Produtos_AtualizadoEm
    ON Produtos
    AFTER UPDATE
    AS
    BEGIN
      SET NOCOUNT ON;
      UPDATE p
        SET p.AtualizadoEm = GETUTCDATE()
      FROM Produtos p
      INNER JOIN inserted i ON p.Id = i.Id;
    END
  ');
  PRINT 'Trigger TR_Produtos_AtualizadoEm criada.';
END
ELSE
  PRINT 'Trigger TR_Produtos_AtualizadoEm ja existe.';
GO
