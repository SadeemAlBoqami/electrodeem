-- Generated from src/lib/content.ts. Existing rows are preserved.
INSERT INTO electrodeem.services (id,name_en,name_ar,description_en,description_ar,details)
    VALUES ('ai','AI Applications','تطبيقات الذكاء الاصطناعي','Intelligent tools that make knowledge easier to access and use.','أدوات ذكية تسهّل الوصول إلى المعرفة واستخدامها.','{"problem":["Finding answers across scattered documents and information.","العثور على الإجابات في مستندات ومعلومات متفرقة."],"outputs":[["RAG applications","LLM integrations","Intelligent assistants","Knowledge-based systems"],["تطبيقات التوليد المعزز بالاسترجاع","تكامل النماذج اللغوية","مساعدات ذكية","أنظمة معرفية"]],"tech":["Python","LLMs","Vector search"]}')
    ON CONFLICT (id) DO NOTHING;
INSERT INTO electrodeem.services (id,name_en,name_ar,description_en,description_ar,details)
    VALUES ('automation','Automation & Integrations','الأتمتة والتكامل','Connected workflows that reduce repetitive work across systems.','سير عمل مترابط يقلل المهام المتكررة بين الأنظمة.','{"problem":["Manual handoffs and disconnected tools slow down operations.","تبطئ الخطوات اليدوية والأدوات المنفصلة العمليات."],"outputs":[["Python automation","API integrations","Workflow automation","System integrations"],["أتمتة Python","تكامل واجهات API","أتمتة سير العمل","تكامل الأنظمة"]],"tech":["Python","REST APIs","Webhooks"]}')
    ON CONFLICT (id) DO NOTHING;
INSERT INTO electrodeem.services (id,name_en,name_ar,description_en,description_ar,details)
    VALUES ('software','Software Development','تطوير البرمجيات','Purpose-built applications for managing data and daily operations.','تطبيقات مصممة لإدارة البيانات والعمليات اليومية.','{"problem":["Fragmented information and manual administrative processes.","المعلومات المتفرقة والعمليات الإدارية اليدوية."],"outputs":[["Web applications","Backend development","Internal management systems","Database-driven applications"],["تطبيقات ويب","تطوير الأنظمة الخلفية","أنظمة إدارة داخلية","تطبيقات قواعد البيانات"]],"tech":["TypeScript","React","SQL"]}')
    ON CONFLICT (id) DO NOTHING;
INSERT INTO electrodeem.services (id,name_en,name_ar,description_en,description_ar,details)
    VALUES ('infrastructure','Deployment & Infrastructure','النشر والبنية التحتية','Practical environments for deploying and observing applications.','بيئات عملية لنشر التطبيقات ومتابعة أدائها.','{"problem":["Inconsistent environments and limited application visibility.","اختلاف البيئات وصعوبة متابعة أداء التطبيقات."],"outputs":[["Docker deployment","Linux environments","Application hosting","Monitoring and observability"],["النشر باستخدام Docker","بيئات Linux","استضافة التطبيقات","المراقبة وقابلية الرصد"]],"tech":["Docker","Linux","Monitoring"]}')
    ON CONFLICT (id) DO NOTHING;
INSERT INTO electrodeem.services (id,name_en,name_ar,description_en,description_ar,details)
    VALUES ('consulting','Engineering Consulting','الاستشارات الهندسية','Engineering guidance for planning technology projects and evaluating connected systems.','استشارات تساعد على تخطيط المشاريع التقنية وتقييم الأنظمة المتصلة.','{"problem":["Choosing a practical technical direction and clarifying project requirements.","الحاجة إلى تحديد المتطلبات واختيار التوجه التقني المناسب للمشروع."],"outputs":[["Requirements assessment","Technical options review","Project roadmap","Internet of Things solution planning"],["تقييم المتطلبات","مراجعة الخيارات التقنية","خارطة طريق للمشروع","تخطيط حلول إنترنت الأشياء"]],"tech":["IoT","System design","Project planning"]}')
    ON CONFLICT (id) DO NOTHING;
INSERT INTO electrodeem.portfolio_projects (id,service_id,title_en,title_ar,description_en,description_ar)
    VALUES ('labor-law','ai','Intelligent Access to Knowledge','الوصول الذكي إلى المعرفة','A conversational assistant that makes regulatory information easier to explore, with Saudi labor law as its focus.','مساعد حواري يسهّل استكشاف المعلومات النظامية وفهمها، مع التركيز على نظام العمل السعودي.')
    ON CONFLICT (id) DO NOTHING;
INSERT INTO electrodeem.portfolio_projects (id,service_id,title_en,title_ar,description_en,description_ar)
    VALUES ('marketing','ai','Smarter Marketing Content','محتوى تسويقي بأفكار أسرع','A web experience for turning campaign ideas into marketing content drafts.','تجربة ويب تساعد على تحويل أفكار الحملات إلى مسودات محتوى تسويقي.')
    ON CONFLICT (id) DO NOTHING;
INSERT INTO electrodeem.portfolio_projects (id,service_id,title_en,title_ar,description_en,description_ar)
    VALUES ('deployment','infrastructure','AI Application Operations','تشغيل التطبيقات الذكية','An approach to hosting AI applications and keeping their performance visible during operation.','تهيئة بيئة لتشغيل تطبيقات الذكاء الاصطناعي ومتابعة أدائها أثناء العمل.')
    ON CONFLICT (id) DO NOTHING;
INSERT INTO electrodeem.portfolio_projects (id,service_id,title_en,title_ar,description_en,description_ar)
    VALUES ('graduation-iot','consulting','Connected Engineering Solutions','حلول هندسية متصلة','A graduation project exploring how Internet of Things technology connects engineering systems and devices.','مشروع تخرج يستكشف توظيف إنترنت الأشياء لربط الأنظمة والأجهزة في السياق الهندسي.')
    ON CONFLICT (id) DO NOTHING;
