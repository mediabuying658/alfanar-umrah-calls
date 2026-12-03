import { esc, callCard, telHref, hero, steps, faq, faqJsonLd, trust, finalCta, media, I } from './ui.mjs';

const paymentFaq = (ctx) => ['ما طرق الدفع المتاحة؟', `يوضّح لك فريقنا طرق الدفع المعتمدة أثناء المكالمة وعند تأكيد الحجز. ${ctx.ph('', 'طرق الدفع المعتمدة لدى الفنار — بانتظار التأكيد')}`];
const hoursFaq = (ctx) => ['متى يمكنني الاتصال بكم أو زيارة الفرع؟', `${ctx.cfg.contact.phoneHoursAr ? 'استقبال المكالمات الهاتفية: ' + esc(ctx.cfg.contact.phoneHoursAr) + '. ' : ''}ساعات عمل الفرع: ${ctx.ph(ctx.cfg.contact.workingHoursAr, 'ساعات عمل الفرع')}.`];

const TRUST_ITEMS = (ctx) => [
  ['phone', 'مكالمة مباشرة مع فريقنا', 'تتكلم مع شخص من فريق الفنار مباشرة، تسأل كل ما يخطر ببالك وتأخذ الإجابة فوراً.'],
  ['lock', 'لا دفع عبر هذه الصفحة', 'لا نطلب بيانات بطاقة أو أي دفعة من خلال الموقع.'],
  ['check', 'لا حجز قبل موافقتك', 'المكالمة استفسار فقط، ولا يتم أي حجز إلا بعد موافقتك على التفاصيل والشروط.'],
  ['shield', 'بيانات بقدر الحاجة', 'لا نطلب رقم جواز سفر أو هوية في مرحلة الاستفسار.']
];

/* =========================================================
   UMRAH — single landing page, direct phone calls only
   ========================================================= */
export function umrah(ctx) {
  const S = ctx.cfg.services;
  const phone = esc(ctx.cfg.contact.phoneDisplay);
  const page = {
    route: '/', service: 'umrah', form: false,
    title: 'رحلات العمرة | اتصل بنا مباشرة – الفنار للسياحة',
    description: 'رتّب رحلة العمرة باتصال واحد: طيران، سكن في مكة المكرمة والمدينة المنورة، وتنقلات. اتصل بفريق الفنار للسياحة على ' + ctx.cfg.contact.phoneDisplay + '.',
    cta: 'اتصل بنا الآن', heroPreload: 'umrah/hero-kaaba-golden-hour'
  };
  const card = callCard(ctx, {
    title: 'اتصل بنا لترتيب عمرتك',
    sub: 'كلّمنا مباشرة ورتّب كل التفاصيل في مكالمة واحدة.',
    cta: 'اتصل الآن',
    points: ['تذاكر الطيران', 'السكن في مكة المكرمة والمدينة المنورة', 'التنقلات من المطار وبين المدينتين'],
    note: [
      S.umrahVisaServiceConfirmed ? '' : 'خدمة التأشيرة غير مشمولة حالياً؛ يُرجى التحقق من المتطلبات الرسمية في المملكة العربية السعودية قبل السفر.',
      'لا نطلب أي دفع أو بيانات جواز سفر عبر الموقع.'
    ].filter(Boolean).join(' ')
  });
  const faqs = [
    ['هل تقدمون باقات عمرة؟', S.umrahPackagesConfirmed ? 'نعم. اتصل بنا وسيعرض عليك فريقنا الخيارات المتاحة لتواريخك.' : 'اتصل بنا وسيوضح لك فريقنا ما يمكن ترتيبه من طيران وسكن وتنقلات حسب التواريخ المطلوبة.'],
    ['هل تساعدون في تأشيرة العمرة؟', S.umrahVisaServiceConfirmed ? 'نعم، اسأل فريقنا خلال المكالمة وسيوضح لك المتطلبات.' : 'لا تشمل خدماتنا التأشيرة حالياً. تحقّق من المتطلبات الرسمية عبر الجهات المختصة في المملكة العربية السعودية قبل السفر.'],
    ['هل يمكن طلب فندق قريب من الحرم؟', 'نعم. اذكر المسافة المفضّلة من الحرم خلال المكالمة، وسيوضح لك الفريق الخيارات المتاحة ومسافتها التقريبية.'],
    ['معنا كبار سن أو مستخدم كرسي متحرك، هل تراعون ذلك؟', 'اذكر ذلك لفريقنا خلال المكالمة حتى يُؤخذ في الاعتبار عند اقتراح السكن والتنقل قدر الإمكان.'],
    ['ماذا أجهّز قبل الاتصال؟', 'تاريخ السفر التقريبي، عدد المسافرين (بالغين وأطفال)، وعدد الليالي في مكة المكرمة والمدينة المنورة — وإن لم تكن متأكداً سيساعدك فريقنا في التخطيط.'],
    ['متى يُفضّل الاتصال؟', 'في مواسم الذروة مثل رمضان والإجازات يزداد الطلب وقد تقل الخيارات المتاحة، لذلك يُفضّل الاتصال مبكراً قدر الإمكان.'],
    ['هل يتم الحجز أثناء المكالمة مباشرة؟', 'لا. المكالمة استفسار، ولا يتم أي حجز أو دفع قبل موافقتك على التفاصيل والشروط.'],
    paymentFaq(ctx),
    hoursFaq(ctx)
  ];
  page.jsonld = [faqJsonLd(faqs)];
  const body = `
${hero(ctx, {
    eyebrow: 'رحلات العمرة — ' + esc(ctx.cfg.brand.nameAr),
    h1: 'إذا قلبك مشتاق لبيت الله.. <span class="accent">لا تأجّل هالزيارة.</span>',
    lead: 'خلّ تركيزك على عمرتك.. وخلّنا نساعدك بترتيبات السكن والطيران والتنقل لرحلة تريح بالك. اتصل فينا مباشرة على <a href="' + telHref(ctx) + '" data-call="hero_lead" dir="ltr" class="hero__tel">' + phone + '</a>',
    points: [['calendar', 'مواعيد ومدة تناسبك'], ['mosque', 'إقامة مكة والمدينة حسب طلبك'], ['accessible', 'مراعاة كبار السن والتنقل']],
    assure: ['بدون دفع عبر الموقع'],
    mediaOpts: { file: 'umrah/hero-kaaba-golden-hour', alt: 'الكعبة المشرفة وصحن المسجد الحرام عند الغروب', icon: 'mosque', need: 'مكة المكرمة (Hero)', pos: '70% 55%', posMobile: '72% 50%' },
    formHtml: card
  })}
${steps('كيف نرتّب رحلتك؟', 'خطوات واضحة تبدأ بمكالمة واحدة.', [
    ['phone', 'اتصل بنا', `على الرقم <a href="${telHref(ctx)}" data-call="steps" dir="ltr">${phone}</a> وتكلّم مع فريقنا مباشرة.`],
    ['chat', 'نوضّح لك الخيارات', 'نسألك عن التواريخ وخط السير وعدد الليالي والمسافرين، ونقترح ما يناسبك من سكن وطيران وتنقلات.'],
    ['check', 'تراجع وتقرر', 'تسأل عن المسافة والشروط، ولا يتم أي حجز إلا بعد موافقتك.']
  ])}
<section class="section section--sand" aria-labelledby="care-h">
  <div class="container split">
    <div>
      <h2 id="care-h">تفاصيل نراعيها في رحلتك</h2>
      <p style="color:var(--muted)">اذكرها لنا في المكالمة حتى نقترح ترتيبات أنسب لك ولمن معك.</p>
      <ul class="checklist">
        <li>${I.pin}<div><b>المسافة من الحرم</b><span>قريب مشياً أو مسافة متوسطة مع مواصلات — حسب تفضيلك.</span></div></li>
        <li>${I.car}<div><b>التنقلات</b><span>من وإلى المطار وبين مكة المكرمة والمدينة المنورة إذا احتجتها.</span></div></li>
        <li>${I.accessible}<div><b>كبار السن والاحتياجات الخاصة</b><span>اذكرها حتى تُراعى في اختيار السكن والتنقل.</span></div></li>
        <li>${I.users}<div><b>ترتيب الغرف للعائلة</b><span>ثنائية أو ثلاثية أو رباعية أو غرف متصلة.</span></div></li>
      </ul>
      <p style="margin-top:18px"><a class="btn btn--call" href="${telHref(ctx)}" data-call="care">${I.phone}<span>اتصل الآن — <span dir="ltr">${phone}</span></span></a></p>
    </div>
    ${media(ctx, { file: 'umrah/pilgrim-airport-ihram', alt: 'معتمر بلباس الإحرام يجر حقيبته في صالة المطار عند الغروب', icon: 'mosque', need: 'معتمر في المطار', ar: '4/5', pos: '35% 40%' })}
  </div>
</section>
${trust(ctx, 'استفسر براحة واطمئنان', TRUST_ITEMS(ctx))}
${faq('faq', 'أسئلة شائعة عن رحلات العمرة', faqs, media(ctx, { file: 'umrah/couple-kaaba-sunset', alt: 'معتمر وزوجته أمام الكعبة المشرفة عند الغروب', icon: 'mosque', need: 'معتمران أمام الكعبة', ar: '4/5', pos: '50% 60%' }))}
${finalCta(ctx, 'ابدأ ترتيبات رحلتك للعمرة', `اتصل بنا الآن على <span dir="ltr">${phone}</span> وخلّ فريقنا يرتّب لك كل التفاصيل.`, 'اتصل الآن')}
`;
  return { page, body };
}

/* =========================================================
   LEGAL placeholders — must be completed and reviewed by counsel
   ========================================================= */
export function privacy(ctx) {
  const b = ctx.cfg.brand;
  const page = { route: '/privacy', service: 'legal', form: false, noindex: !ctx.cfg.integrations.privacyPolicyApproved, title: 'سياسة الخصوصية – ' + b.nameAr, description: 'سياسة الخصوصية لموقع ' + b.nameAr + '.' };
  const body = `
<section class="section"><div class="container"><article class="legal">
  <h1>سياسة الخصوصية</h1>
  ${ctx.cfg.integrations.privacyPolicyApproved || ctx.cfg.showEditorNotes === false ? '' : `<p class="ph-block">مسودة هيكلية فقط — يجب أن يراجعها مستشار قانوني ويعتمدها ${esc(b.nameAr)} قبل الإطلاق، بما يتوافق مع لائحة حماية خصوصية البيانات المعمول بها في دولة الكويت وأي متطلبات أخرى منطبقة.</p>`}
  <h2>من نحن</h2><p>${ctx.ph(b.legalNameAr, 'الاسم القانوني للشركة')}، الكويت. للتواصل: هاتف <span dir="ltr">${esc(ctx.cfg.contact.phoneDisplay || '')}</span>.</p>
  <h2>البيانات التي نجمعها</h2>
  <p>لا يحتوي هذا الموقع على نماذج لإدخال البيانات؛ يتم التواصل معنا عبر الاتصال الهاتفي المباشر. لا نطلب عبر الموقع رقم جواز سفر أو هوية أو بيانات دفع.</p>
  <p>بيانات الحملة الإعلانية (مثل مصدر الزيارة ومعرّفات UTM)، ومعرّفات النقر الإعلانية (مثل GCLID).</p>
  <h2>كيف نستخدمها</h2><p>للرد على استفسارك، ولقياس فعالية إعلاناتنا بشكل إجمالي. ${ctx.ph('', 'أي استخدامات إضافية يحددها الفنار')}</p>
  <h2>الاتصال الهاتفي</h2><p>عند الضغط على زر الاتصال يفتح هاتفك تطبيق الاتصال بالرقم الخاص بنا، وقرار إجراء المكالمة يعود لك.</p>
  <h2>مدة الاحتفاظ</h2><p>${ctx.ph('', 'مدة الاحتفاظ بالطلبات والبيانات')}</p>
  <h2>مشاركة البيانات</h2><p>${ctx.ph('', 'الجهات التي تتم مشاركة البيانات معها (مثل مزودي الفنادق وشركات الطيران عند التأكيد، ومزودي التحليلات)')}</p>
  <h2>حقوقك</h2><p>${ctx.ph('', 'آلية طلب الاطلاع على البيانات أو تصحيحها أو حذفها')}</p>
  <h2>ملفات تعريف الارتباط</h2><p>نستخدم ملفات تعريف الارتباط وأدوات القياس لقياس أداء الموقع والإعلانات. يمكنك حذفها أو منعها من إعدادات متصفحك.</p>
</article></div></section>`;
  return { page, body };
}
export function terms(ctx) {
  const b = ctx.cfg.brand;
  const page = { route: '/terms', service: 'legal', form: false, noindex: true, title: 'الشروط والأحكام – ' + b.nameAr, description: 'الشروط والأحكام لموقع ' + b.nameAr + '.' };
  const body = `
<section class="section"><div class="container"><article class="legal">
  <h1>الشروط والأحكام</h1>
  ${ctx.cfg.showEditorNotes === false ? '' : `<p class="ph-block">مسودة هيكلية فقط — تُستكمل وتُعتمد من ${esc(b.nameAr)} ومستشار قانوني قبل الإطلاق.</p>`}
  <h2>طبيعة الخدمة</h2><p>هذا الموقع للتعريف بخدماتنا والتواصل الهاتفي فقط، ولا تمثل حجزاً أو عرض سعر ملزماً. يتم أي حجز فقط بعد موافقتك على التفاصيل والسعر والشروط مع فريقنا.</p>
  <h2>الأسعار والتوفر</h2><p>الأسعار والتوفر تحددهما الفنادق وشركات الطيران ومزودو الخدمة وقد تتغير حتى لحظة التأكيد.</p>
  <h2>الإلغاء والتعديل</h2><p>${ctx.ph('', 'سياسة الإلغاء والتعديل المعتمدة لدى الفنار، بالإضافة إلى شروط كل مزود')}</p>
  <h2>الدفع</h2><p>${ctx.ph('', 'طرق الدفع وشروطه')}</p>
  <h2>المسؤولية</h2><p>${ctx.ph('', 'حدود المسؤولية — يصيغها المستشار القانوني')}</p>
  <h2>بيانات الشركة</h2><p>السجل التجاري: ${ctx.ph(ctx.cfg.licensing.commercialRegistration, 'رقم السجل التجاري')} · الترخيص السياحي: ${ctx.ph(ctx.cfg.licensing.tourismLicense, 'رقم الترخيص')}</p>
</article></div></section>`;
  return { page, body };
}
export function notFound(ctx) {
  const page = { route: '/404', service: 'legal', form: false, noindex: true, title: 'الصفحة غير موجودة – ' + ctx.cfg.brand.nameAr, description: '' };
  const body = `<section class="section"><div class="container" style="text-align:center"><h1>الصفحة غير موجودة</h1><p style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn" href="${ctx.link('/')}">رحلات العمرة</a><a class="btn btn--call" href="${telHref(ctx)}" data-call="404">${I.phone}<span>اتصل بنا</span></a></p></div></section>`;
  return { page, body };
}
