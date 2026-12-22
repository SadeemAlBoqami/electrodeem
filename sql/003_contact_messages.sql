CREATE TABLE dbo.ContactMessages (
  Id uniqueidentifier NOT NULL CONSTRAINT PK_ContactMessages PRIMARY KEY DEFAULT NEWID(),
  Name nvarchar(250) NOT NULL,
  Phone nvarchar(40) NOT NULL,
  RequestType nvarchar(30) NOT NULL,
  Message nvarchar(5000) NOT NULL,
  Status nvarchar(30) NOT NULL DEFAULT N'New',
  CreatedAt datetime2 NOT NULL DEFAULT SYSUTCDATETIME(),
  UpdatedAt datetime2 NOT NULL DEFAULT SYSUTCDATETIME()
);
CREATE INDEX IX_ContactMessages_Created ON dbo.ContactMessages(CreatedAt DESC);
