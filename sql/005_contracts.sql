-- Apply after the initial schema and portfolio updates.
CREATE TABLE dbo.Contracts (
  Id uniqueidentifier NOT NULL CONSTRAINT PK_Contracts PRIMARY KEY DEFAULT NEWID(),
  Reference nvarchar(40) NOT NULL CONSTRAINT UQ_Contracts_Reference UNIQUE,
  ClientId uniqueidentifier NOT NULL REFERENCES dbo.Clients(Id),
  ProposalId uniqueidentifier NULL REFERENCES dbo.Proposals(Id),
  ProjectName nvarchar(250) NOT NULL,
  Scope nvarchar(max) NOT NULL,
  Deliverables nvarchar(max) NOT NULL,
  ValueSar decimal(18,2) NOT NULL,
  StartDate date NULL,
  EndDate date NULL,
  Terms nvarchar(max) NOT NULL,
  Status nvarchar(40) NOT NULL,
  CreatedAt datetime2 NOT NULL DEFAULT SYSUTCDATETIME(),
  UpdatedAt datetime2 NOT NULL DEFAULT SYSUTCDATETIME()
);
CREATE INDEX IX_Contracts_Client ON dbo.Contracts(ClientId);
