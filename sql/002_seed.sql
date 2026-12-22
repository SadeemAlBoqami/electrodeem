-- Run after 001_schema.sql on a development database.
INSERT dbo.Services (Id, NameEn, NameAr, DescriptionEn, DescriptionAr) VALUES
('ai', N'AI Applications', N'تطبيقات الذكاء الاصطناعي', N'Intelligent knowledge applications.', N'تطبيقات معرفية ذكية.'),
('automation', N'Automation & Integrations', N'الأتمتة والتكامل', N'Connected workflows.', N'سير عمل مترابط.'),
('software', N'Software Development', N'تطوير البرمجيات', N'Purpose-built applications.', N'تطبيقات مصممة للغرض.'),
('infrastructure', N'Deployment & Infrastructure', N'النشر والبنية التحتية', N'Application deployment environments.', N'بيئات نشر التطبيقات.'),
('consulting', N'Engineering Consulting', N'الاستشارات الهندسية', N'Technical project planning and assessment.', N'تخطيط المشاريع التقنية وتقييمها.');
INSERT dbo.PortfolioProjects (ServiceId, TitleEn, TitleAr, DescriptionEn, DescriptionAr) VALUES
('ai', N'Smart Assistant for Saudi Labor Law', N'مساعد ذكي لفهم نظام العمل السعودي', N'A chatbot that answers questions using relevant passages in labor law documents.', N'شات بوت يجيب عن الأسئلة بالرجوع إلى النصوص ذات الصلة في وثائق نظام العمل السعودي.'),
('ai', N'Marketing Content Generator', N'موقع لتوليد المحتوى التسويقي', N'A website for generating marketing content drafts.', N'موقع يساعد على توليد مسودات محتوى تسويقي.'),
('infrastructure', N'Hosting and Monitoring AI Applications', N'تشغيل تطبيقات الذكاء الاصطناعي ومتابعة أدائها', N'An environment for running and monitoring AI applications.', N'بيئة لتشغيل تطبيقات الذكاء الاصطناعي ومتابعة أدائها.'),
('consulting', N'Graduation Project in Internet of Things', N'مشروع تخرج في إنترنت الأشياء', N'A graduation project exploring engineering and connected devices.', N'مشروع تخرج يجمع بين الهندسة والتقنيات المتصلة.');
