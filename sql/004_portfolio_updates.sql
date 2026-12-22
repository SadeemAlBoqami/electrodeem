-- Apply to an existing database after the initial schema and seed.
IF NOT EXISTS (SELECT 1 FROM dbo.Services WHERE Id = N'consulting')
  INSERT dbo.Services (Id, NameEn, NameAr, DescriptionEn, DescriptionAr)
  VALUES (N'consulting', N'Engineering Consulting', N'الاستشارات الهندسية',
    N'Technical project planning and assessment.', N'تخطيط المشاريع التقنية وتقييمها.');

UPDATE dbo.PortfolioProjects SET
  TitleEn = N'Smart Assistant for Saudi Labor Law', TitleAr = N'مساعد ذكي لفهم نظام العمل السعودي',
  DescriptionEn = N'A chatbot answering questions using relevant labor law documents.',
  DescriptionAr = N'شات بوت يجيب عن الأسئلة بالرجوع إلى النصوص ذات الصلة في وثائق نظام العمل السعودي.',
  UpdatedAt = SYSUTCDATETIME()
WHERE TitleEn = N'Saudi Labor Law RAG';

UPDATE dbo.PortfolioProjects SET
  TitleEn = N'Hosting and Monitoring AI Applications', TitleAr = N'تشغيل تطبيقات الذكاء الاصطناعي ومتابعة أدائها',
  DescriptionEn = N'An environment for running and monitoring AI applications.',
  DescriptionAr = N'بيئة لتشغيل تطبيقات الذكاء الاصطناعي ومتابعة أدائها.',
  UpdatedAt = SYSUTCDATETIME()
WHERE TitleEn = N'AI Infrastructure & Deployment';

DELETE FROM dbo.PortfolioProjects WHERE TitleEn = N'Workforce Position Management';

IF NOT EXISTS (SELECT 1 FROM dbo.PortfolioProjects WHERE TitleEn = N'Marketing Content Generator')
  INSERT dbo.PortfolioProjects (ServiceId, TitleEn, TitleAr, DescriptionEn, DescriptionAr)
  VALUES (N'ai', N'Marketing Content Generator', N'موقع لتوليد المحتوى التسويقي',
    N'A website for generating marketing content drafts.', N'موقع يساعد على توليد مسودات محتوى تسويقي.');

IF NOT EXISTS (SELECT 1 FROM dbo.PortfolioProjects WHERE TitleEn = N'Graduation Project in Internet of Things')
  INSERT dbo.PortfolioProjects (ServiceId, TitleEn, TitleAr, DescriptionEn, DescriptionAr)
  VALUES (N'consulting', N'Graduation Project in Internet of Things', N'مشروع تخرج في إنترنت الأشياء',
    N'A graduation project exploring engineering and connected devices.', N'مشروع تخرج يجمع بين الهندسة والتقنيات المتصلة.');
