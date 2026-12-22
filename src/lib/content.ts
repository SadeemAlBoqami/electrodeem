export type Language = 'en' | 'ar';
export const languages: Language[] = ['en', 'ar'];
export const isLanguage = (value: string): value is Language => languages.includes(value as Language);
const copy = {
  en: {
    home: 'Home', services: 'Services', projects: 'Projects', about: 'Our Identity', contact: 'Contact',
    start: 'Start a Project', explore: 'Explore Our Work', eyebrow: 'Independent engineering practice',
    headline: 'Engineering Ideas Into Intelligent Solutions.',
    intro: 'We build practical software, AI-powered applications, and integrated systems that turn complex challenges into working solutions.',
    serviceLabel: 'What we do', serviceTitle: 'Engineering services', serviceIntro: 'From intelligent applications to reliable infrastructure, each engagement starts with a clear problem.',
    workLabel: 'Selected work', workTitle: 'Portfolio case studies', allProjects: 'View all projects',
    processLabel: 'Our approach', processTitle: 'From discovery to delivery',
    steps: ['Discover', 'Define', 'Build', 'Deliver'],
    stepDescriptions: ['Understand the context and the problem.', 'Agree on scope, outcomes, and priorities.', 'Implement and iterate on the solution.', 'Hand over the work with clear documentation.'],
    brandLabel: 'Brand identity', brandTitle: 'Engineering with purpose', brandText: 'ElectroDeem brings engineering and technology together to create practical solutions around real needs.',
    visionLabel: 'Our vision', visionText: 'Make intelligent technology easier to understand, adopt, and use in everyday work.',
    missionLabel: 'Our mission', missionText: 'Translate complex requirements into clear, useful software and engineering solutions.',
    valuesLabel: 'Our principles', values: ['Clarity', 'Practical thinking', 'Precision', 'Continuity'],
    learn: 'Explore our identity', inquiryTitle: 'Have a project in mind?', inquiryText: 'Share your requirements and let’s define the next step.',
    footer: 'Independent Engineering & Technology Practice', serviceDetails: 'Service details', problems: 'Problems it solves', deliverables: 'Deliverables', technologies: 'Technologies',
    all: 'All', caseStudy: 'Portfolio case study', aboutTitle: 'The ElectroDeem identity', aboutText: 'An independent engineering and technology practice focused on useful, well-considered solutions.',
    focus: 'Areas of focus', contactTitle: 'Get in touch', contactText: 'For project discussions, submit an inquiry with your requirements.',
    inquiry: 'Project inquiry', clientInfo: 'Client information', projectInfo: 'Project information', budgetInfo: 'Budget and timeline',
    fullName: 'Full name', email: 'Email', phone: 'Phone / WhatsApp (optional)', clientType: 'Client type',
    clientTypes: ['Individual', 'Student', 'Startup', 'Company', 'Other'],
    projectTitle: 'Project title', service: 'Required service', description: 'Project description', problem: 'Main problem to solve', expected: 'Expected deliverables', existing: 'Existing systems or technologies (optional)',
    budget: 'Estimated budget (SAR)', budgets: ['Below 500', '500–1,500', '1,500–3,000', '3,000–5,000', '5,000–10,000', 'Above 10,000', 'Not sure'],
    timeline: 'Expected timeline', timelines: ['Within one week', '2–4 weeks', '1–3 months', 'Flexible'],
    submit: 'Submit inquiry', submitting: 'Submitting…', error: 'The inquiry could not be submitted. Please check the details and try again.',
    success: 'Inquiry received', reference: 'Your reference', back: 'Back to home', required: 'Please complete all required fields.',
    filter: 'Filter projects', menu: 'Open navigation', contactLinks: 'Contact links', unavailable: 'Contact links will be available when configured.'
  },
  ar: {
    home: 'الرئيسية', services: 'الخدمات', projects: 'المشاريع', about: 'هويتنا', contact: 'التواصل',
    start: 'ابدأ مشروعًا', explore: 'استكشف أعمالنا', eyebrow: 'ممارسة هندسية مستقلة',
    headline: 'نحوّل الأفكار الهندسية إلى حلول ذكية.',
    intro: 'نبني برمجيات عملية وتطبيقات مدعومة بالذكاء الاصطناعي وأنظمة متكاملة تحوّل التحديات المعقدة إلى حلول قابلة للاستخدام.',
    serviceLabel: 'ما نقدمه', serviceTitle: 'الخدمات الهندسية', serviceIntro: 'من التطبيقات الذكية إلى البنية التحتية، يبدأ كل مشروع بفهم واضح للمشكلة.',
    workLabel: 'أعمال مختارة', workTitle: 'دراسات الحالة', allProjects: 'عرض جميع المشاريع',
    processLabel: 'منهجيتنا', processTitle: 'من الاكتشاف إلى التسليم',
    steps: ['الاكتشاف', 'التحديد', 'البناء', 'التسليم'],
    stepDescriptions: ['فهم السياق والمشكلة.', 'تحديد النطاق والنتائج والأولويات.', 'تنفيذ الحل وتطويره تدريجيًا.', 'تسليم العمل مع توثيق واضح.'],
    brandLabel: 'هوية العلامة', brandTitle: 'هندسة بحلول عملية', brandText: 'تجمع إلكترو ديم بين الهندسة والتقنية لتطوير حلول عملية تنطلق من احتياجات واضحة.',
    visionLabel: 'رؤيتنا', visionText: 'جعل التقنية الذكية أسهل فهمًا وتبنّيًا واستخدامًا في العمل اليومي.',
    missionLabel: 'رسالتنا', missionText: 'تحويل المتطلبات المعقدة إلى حلول هندسية وبرمجية واضحة ونافعة.',
    valuesLabel: 'مبادئنا', values: ['الوضوح', 'العملية', 'الدقة', 'الاستمرارية'],
    learn: 'اكتشف هويتنا', inquiryTitle: 'لديك فكرة مشروع؟', inquiryText: 'شارك متطلباتك لنحدد الخطوة التالية.',
    footer: 'ممارسة مستقلة للهندسة والتقنية', serviceDetails: 'تفاصيل الخدمة', problems: 'المشكلات التي تحلها', deliverables: 'المخرجات', technologies: 'التقنيات',
    all: 'الكل', caseStudy: 'دراسة حالة', aboutTitle: 'هوية إلكترو ديم', aboutText: 'ممارسة مستقلة للهندسة والتقنية تركز على حلول مفيدة ومدروسة.',
    focus: 'مجالات التركيز', contactTitle: 'تواصل معنا', contactText: 'لمناقشة مشروع، أرسل طلبًا يتضمن متطلباتك.',
    inquiry: 'طلب مشروع', clientInfo: 'معلومات العميل', projectInfo: 'معلومات المشروع', budgetInfo: 'الميزانية والمدة',
    fullName: 'الاسم الكامل', email: 'البريد الإلكتروني', phone: 'الهاتف أو واتساب (اختياري)', clientType: 'نوع العميل',
    clientTypes: ['فرد', 'طالب', 'شركة ناشئة', 'شركة', 'أخرى'],
    projectTitle: 'عنوان المشروع', service: 'الخدمة المطلوبة', description: 'وصف المشروع', problem: 'المشكلة الرئيسية', expected: 'المخرجات المتوقعة', existing: 'الأنظمة أو التقنيات الحالية (اختياري)',
    budget: 'الميزانية التقديرية (ريال)', budgets: ['أقل من 500', '500–1,500', '1,500–3,000', '3,000–5,000', '5,000–10,000', 'أكثر من 10,000', 'غير محددة'],
    timeline: 'المدة المتوقعة', timelines: ['خلال أسبوع', '2–4 أسابيع', '1–3 أشهر', 'مرنة'],
    submit: 'إرسال الطلب', submitting: 'جارٍ الإرسال…', error: 'تعذر إرسال الطلب. تحقق من البيانات وحاول مجددًا.',
    success: 'تم استلام الطلب', reference: 'رقم مرجعك', back: 'العودة للرئيسية', required: 'يرجى إكمال الحقول المطلوبة.',
    filter: 'تصفية المشاريع', menu: 'فتح القائمة', contactLinks: 'روابط التواصل', unavailable: 'ستظهر روابط التواصل عند تهيئتها.'
  }
};
export const getCopy = (lang: Language) => copy[lang];

const serviceData = [
  { id: 'ai', en: 'AI Applications', ar: 'تطبيقات الذكاء الاصطناعي', description: ['Intelligent tools that make knowledge easier to access and use.', 'أدوات ذكية تسهّل الوصول إلى المعرفة واستخدامها.'], problem: ['Finding answers across scattered documents and information.', 'العثور على الإجابات في مستندات ومعلومات متفرقة.'], outputs: [['RAG applications', 'LLM integrations', 'Intelligent assistants', 'Knowledge-based systems'], ['تطبيقات التوليد المعزز بالاسترجاع', 'تكامل النماذج اللغوية', 'مساعدات ذكية', 'أنظمة معرفية']], tech: ['Python', 'LLMs', 'Vector search'] },
  { id: 'automation', en: 'Automation & Integrations', ar: 'الأتمتة والتكامل', description: ['Connected workflows that reduce repetitive work across systems.', 'سير عمل مترابط يقلل المهام المتكررة بين الأنظمة.'], problem: ['Manual handoffs and disconnected tools slow down operations.', 'تبطئ الخطوات اليدوية والأدوات المنفصلة العمليات.'], outputs: [['Python automation', 'API integrations', 'Workflow automation', 'System integrations'], ['أتمتة Python', 'تكامل واجهات API', 'أتمتة سير العمل', 'تكامل الأنظمة']], tech: ['Python', 'REST APIs', 'Webhooks'] },
  { id: 'software', en: 'Software Development', ar: 'تطوير البرمجيات', description: ['Purpose-built applications for managing data and daily operations.', 'تطبيقات مصممة لإدارة البيانات والعمليات اليومية.'], problem: ['Fragmented information and manual administrative processes.', 'المعلومات المتفرقة والعمليات الإدارية اليدوية.'], outputs: [['Web applications', 'Backend development', 'Internal management systems', 'Database-driven applications'], ['تطبيقات ويب', 'تطوير الأنظمة الخلفية', 'أنظمة إدارة داخلية', 'تطبيقات قواعد البيانات']], tech: ['TypeScript', 'React', 'SQL'] },
  { id: 'infrastructure', en: 'Deployment & Infrastructure', ar: 'النشر والبنية التحتية', description: ['Practical environments for deploying and observing applications.', 'بيئات عملية لنشر التطبيقات ومتابعة أدائها.'], problem: ['Inconsistent environments and limited application visibility.', 'اختلاف البيئات وصعوبة متابعة أداء التطبيقات.'], outputs: [['Docker deployment', 'Linux environments', 'Application hosting', 'Monitoring and observability'], ['النشر باستخدام Docker', 'بيئات Linux', 'استضافة التطبيقات', 'المراقبة وقابلية الرصد']], tech: ['Docker', 'Linux', 'Monitoring'] },
  { id: 'consulting', en: 'Engineering Consulting', ar: 'الاستشارات الهندسية', description: ['Engineering guidance for planning technology projects and evaluating connected systems.', 'استشارات تساعد على تخطيط المشاريع التقنية وتقييم الأنظمة المتصلة.'], problem: ['Choosing a practical technical direction and clarifying project requirements.', 'الحاجة إلى تحديد المتطلبات واختيار التوجه التقني المناسب للمشروع.'], outputs: [['Requirements assessment', 'Technical options review', 'Project roadmap', 'Internet of Things solution planning'], ['تقييم المتطلبات', 'مراجعة الخيارات التقنية', 'خارطة طريق للمشروع', 'تخطيط حلول إنترنت الأشياء']], tech: ['IoT', 'System design', 'Project planning'] }
];
export const services = serviceData;
export const projects = [
  { id: 'labor-law', title: ['Intelligent Access to Knowledge', 'الوصول الذكي إلى المعرفة'], category: 'ai', description: ['A conversational assistant that makes regulatory information easier to explore, with Saudi labor law as its focus.', 'مساعد حواري يسهّل استكشاف المعلومات النظامية وفهمها، مع التركيز على نظام العمل السعودي.'] },
  { id: 'marketing', title: ['Smarter Marketing Content', 'محتوى تسويقي بأفكار أسرع'], category: 'ai', description: ['A web experience for turning campaign ideas into marketing content drafts.', 'تجربة ويب تساعد على تحويل أفكار الحملات إلى مسودات محتوى تسويقي.'] },
  { id: 'deployment', title: ['AI Application Operations', 'تشغيل التطبيقات الذكية'], category: 'infrastructure', description: ['An approach to hosting AI applications and keeping their performance visible during operation.', 'تهيئة بيئة لتشغيل تطبيقات الذكاء الاصطناعي ومتابعة أدائها أثناء العمل.'] },
  { id: 'graduation-iot', title: ['Connected Engineering Solutions', 'حلول هندسية متصلة'], category: 'consulting', description: ['A graduation project exploring how Internet of Things technology connects engineering systems and devices.', 'مشروع تخرج يستكشف توظيف إنترنت الأشياء لربط الأنظمة والأجهزة في السياق الهندسي.'] }
];
export function localized(value: string[], lang: Language) { return value[lang === 'ar' ? 1 : 0]; }
