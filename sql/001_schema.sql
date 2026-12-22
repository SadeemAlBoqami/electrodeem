-- Run against an existing ElectroDeem SQL Server database.
CREATE TABLE dbo.Clients (
  Id uniqueidentifier NOT NULL CONSTRAINT PK_Clients PRIMARY KEY DEFAULT NEWID(),
  FullName nvarchar(250) NOT NULL, Email nvarchar(254) NOT NULL, Phone nvarchar(250) NULL,
  ClientType int NOT NULL,
  CreatedAt datetime2 NOT NULL DEFAULT SYSUTCDATETIME(), UpdatedAt datetime2 NOT NULL DEFAULT SYSUTCDATETIME(),
  CONSTRAINT UQ_Clients_Email UNIQUE (Email)
);
CREATE TABLE dbo.Services (
  Id nvarchar(40) NOT NULL CONSTRAINT PK_Services PRIMARY KEY,
  NameEn nvarchar(250) NOT NULL, NameAr nvarchar(250) NOT NULL,
  DescriptionEn nvarchar(max) NOT NULL, DescriptionAr nvarchar(max) NOT NULL,
  CreatedAt datetime2 NOT NULL DEFAULT SYSUTCDATETIME(), UpdatedAt datetime2 NOT NULL DEFAULT SYSUTCDATETIME()
);
CREATE TABLE dbo.PortfolioProjects (
  Id uniqueidentifier NOT NULL CONSTRAINT PK_PortfolioProjects PRIMARY KEY DEFAULT NEWID(),
  ServiceId nvarchar(40) NOT NULL REFERENCES dbo.Services(Id),
  TitleEn nvarchar(250) NOT NULL, TitleAr nvarchar(250) NOT NULL,
  DescriptionEn nvarchar(max) NOT NULL, DescriptionAr nvarchar(max) NOT NULL,
  CreatedAt datetime2 NOT NULL DEFAULT SYSUTCDATETIME(), UpdatedAt datetime2 NOT NULL DEFAULT SYSUTCDATETIME()
);
CREATE TABLE dbo.ProjectRequests (
  Id uniqueidentifier NOT NULL CONSTRAINT PK_ProjectRequests PRIMARY KEY DEFAULT NEWID(),
  ClientId uniqueidentifier NOT NULL REFERENCES dbo.Clients(Id),
  Reference nvarchar(40) NOT NULL CONSTRAINT UQ_ProjectRequests_Reference UNIQUE,
  Title nvarchar(250) NOT NULL, ServiceId nvarchar(40) NOT NULL REFERENCES dbo.Services(Id),
  Description nvarchar(max) NOT NULL, Problem nvarchar(max) NOT NULL, ExpectedDeliverables nvarchar(max) NOT NULL,
  ExistingSystems nvarchar(250) NULL, BudgetRange int NOT NULL, Timeline int NOT NULL,
  Status nvarchar(40) NOT NULL DEFAULT N'New', FollowUpAt date NULL,
  CreatedAt datetime2 NOT NULL DEFAULT SYSUTCDATETIME(), UpdatedAt datetime2 NOT NULL DEFAULT SYSUTCDATETIME()
);
CREATE INDEX IX_ProjectRequests_Client ON dbo.ProjectRequests(ClientId);
CREATE INDEX IX_ProjectRequests_Status_Created ON dbo.ProjectRequests(Status, CreatedAt DESC);
CREATE TABLE dbo.RequestNotes (
  Id uniqueidentifier NOT NULL PRIMARY KEY DEFAULT NEWID(),
  RequestId uniqueidentifier NOT NULL REFERENCES dbo.ProjectRequests(Id), Body nvarchar(max) NOT NULL,
  CreatedAt datetime2 NOT NULL DEFAULT SYSUTCDATETIME()
);
CREATE TABLE dbo.RequestAttachments (
  Id uniqueidentifier NOT NULL PRIMARY KEY DEFAULT NEWID(),
  RequestId uniqueidentifier NOT NULL REFERENCES dbo.ProjectRequests(Id),
  StorageKey nvarchar(250) NOT NULL, OriginalName nvarchar(250) NOT NULL, ContentType nvarchar(100) NOT NULL,
  SizeBytes bigint NOT NULL, CreatedAt datetime2 NOT NULL DEFAULT SYSUTCDATETIME()
);
CREATE TABLE dbo.Proposals (
  Id uniqueidentifier NOT NULL PRIMARY KEY DEFAULT NEWID(),
  ClientId uniqueidentifier NOT NULL REFERENCES dbo.Clients(Id),
  RequestId uniqueidentifier NULL REFERENCES dbo.ProjectRequests(Id),
  Reference nvarchar(40) NOT NULL UNIQUE, Scope nvarchar(max) NOT NULL, PriceSar decimal(18,2) NOT NULL,
  Duration nvarchar(250) NOT NULL, Terms nvarchar(max) NOT NULL, Status nvarchar(40) NOT NULL,
  CreatedAt datetime2 NOT NULL DEFAULT SYSUTCDATETIME(), UpdatedAt datetime2 NOT NULL DEFAULT SYSUTCDATETIME()
);
CREATE TABLE dbo.ProposalItems (
  Id uniqueidentifier NOT NULL PRIMARY KEY DEFAULT NEWID(),
  ProposalId uniqueidentifier NOT NULL REFERENCES dbo.Proposals(Id), Description nvarchar(max) NOT NULL
);
CREATE TABLE dbo.Projects (
  Id uniqueidentifier NOT NULL PRIMARY KEY DEFAULT NEWID(),
  ClientId uniqueidentifier NOT NULL REFERENCES dbo.Clients(Id), ProposalId uniqueidentifier NULL REFERENCES dbo.Proposals(Id),
  Name nvarchar(250) NOT NULL, Description nvarchar(max) NOT NULL, StartDate date NULL, ExpectedCompletion date NULL,
  Status nvarchar(40) NOT NULL, BudgetSar decimal(18,2) NULL, InternalNotes nvarchar(max) NULL,
  CreatedAt datetime2 NOT NULL DEFAULT SYSUTCDATETIME(), UpdatedAt datetime2 NOT NULL DEFAULT SYSUTCDATETIME()
);
CREATE TABLE dbo.ProjectDeliverables (
  Id uniqueidentifier NOT NULL PRIMARY KEY DEFAULT NEWID(),
  ProjectId uniqueidentifier NOT NULL REFERENCES dbo.Projects(Id), Description nvarchar(max) NOT NULL
);
CREATE TABLE dbo.ActivityLogs (
  Id uniqueidentifier NOT NULL PRIMARY KEY DEFAULT NEWID(),
  EntityType nvarchar(40) NOT NULL, EntityId uniqueidentifier NULL, Action nvarchar(100) NOT NULL,
  CreatedAt datetime2 NOT NULL DEFAULT SYSUTCDATETIME()
);
