import { moreMedications } from './medications-more.ts'

export interface Localized {
  ar: string
  en: string
}

export interface Medication {
  id: string
  barcode: string
  trade: Localized
  scientific: Localized
  active: Localized
  form: Localized
  uses: Localized
  age: Localized
  dose: Localized
  howToUse: Localized
  sideEffects: Localized
  warnings: Localized
  storage: Localized
  aliases: string[]
}

const core: Medication[] = [
  {
    id: 'paracetamol',
    barcode: '6281007000011',
    trade: { ar: 'بانادول', en: 'Panadol' },
    scientific: { ar: 'باراسيتامول', en: 'Paracetamol' },
    active: { ar: 'باراسيتامول ٥٠٠ ملغ في قرص العينة', en: 'Paracetamol 500 mg per sample tablet' },
    form: { ar: 'أقراص', en: 'Tablets' },
    uses: {
      ar: 'يُستخدم في بيانات العرض لخفض الحرارة وتسكين الألم الخفيف إلى المتوسط، مثل الصداع وآلام الجسم.',
      en: 'In the demo data it is used to reduce fever and relieve mild to moderate pain, such as headache and body aches.',
    },
    age: {
      ar: 'البالغون والمراهقون وفق ملصق العينة. للأطفال يُختار مستحضر مخصص بعد سؤال الصيدلي.',
      en: 'Adults and adolescents according to the sample label. For children, a dedicated product should be chosen after asking a pharmacist.',
    },
    dose: {
      ar: 'جرعة العينة للعرض: قرص إلى قرصين من عيار ٥٠٠ ملغ كل ٦–٨ ساعات عند الحاجة، دون تجاوز الحد المكتوب على عبوة العينة. هذه ليست جرعة مخصصة لك.',
      en: 'Sample demo dose: one to two 500 mg tablets every 6–8 hours if needed, without exceeding the maximum printed on the sample pack. This is not a personal dose.',
    },
    howToUse: {
      ar: 'تُبلع الأقراص مع الماء. يمكن أخذها مع الطعام إذا سببت معدة حساسة.',
      en: 'Swallow the tablets with water. They can be taken with food if the stomach is sensitive.',
    },
    sideEffects: {
      ar: 'قد يظهر غثيان أو طفح لدى قلة من الناس. تجاوز حد الملصق يرتبط بضرر على الكبد.',
      en: 'Nausea or rash may occur in a small number of people. Going over the label limit is linked to liver injury.',
    },
    warnings: {
      ar: 'لا تجمعه مع دواء آخر يحتوي على الباراسيتامول. من لديه مرض في الكبد يراجع الصيدلي أو الطبيب قبل الاستخدام.',
      en: 'Do not combine it with another medicine that contains paracetamol. People with liver disease should ask a pharmacist or doctor first.',
    },
    storage: {
      ar: 'يحفظ في درجة حرارة الغرفة، بعيدًا عن الرطوبة وعن متناول الأطفال.',
      en: 'Store at room temperature, away from moisture and out of children’s reach.',
    },
    aliases: ['بنادول', 'بانادول', 'باراسيتامول', 'باراستامول', 'panadol', 'paracetamol', 'acetaminophen', 'مسكن', 'حرارة', 'بنادول ازرق', 'بانادول الازرق'],
  },
  {
    id: 'ibuprofen',
    barcode: '6281007000028',
    trade: { ar: 'بروفين', en: 'Brufen' },
    scientific: { ar: 'أيبوبروفين', en: 'Ibuprofen' },
    active: { ar: 'أيبوبروفين ٤٠٠ ملغ في قرص العينة', en: 'Ibuprofen 400 mg per sample tablet' },
    form: { ar: 'أقراص', en: 'Tablets' },
    uses: {
      ar: 'في بيانات العرض: تسكين الألم وخفض الحرارة وتخفيف الالتهاب البسيط، مثل ألم الأسنان أو المفاصل الخفيف.',
      en: 'In the demo data: relief of pain, fever, and mild inflammation, such as toothache or mild joint pain.',
    },
    age: {
      ar: 'البالغون وفق ملصق العينة. لا يُعرض هنا للأطفال أو للحامل إلا بعد تقييم مختص.',
      en: 'Adults according to the sample label. This demo does not present it for children or pregnancy without a clinician’s advice.',
    },
    dose: {
      ar: 'جرعة العينة للعرض: قرص ٤٠٠ ملغ كل ٨ ساعات مع الطعام عند الحاجة، وبحد أقصى وفق الملصق. ليست وصفة.',
      en: 'Sample demo dose: one 400 mg tablet every 8 hours with food if needed, up to the label maximum. Not a prescription.',
    },
    howToUse: {
      ar: 'يُؤخذ مع الطعام أو بعده مع كوب ماء، ويُبلع القرص كاملًا.',
      en: 'Take with or after food and a glass of water. Swallow the tablet whole.',
    },
    sideEffects: {
      ar: 'قد يسبب حرقة أو ألم معدة أو دوخة. الاستخدام الطويل قد يؤثر على المعدة أو الكلى.',
      en: 'It may cause heartburn, stomach pain, or dizziness. Longer use may affect the stomach or kidneys.',
    },
    warnings: {
      ar: 'يُتجنب مع قرحة المعدة، ومشاكل الكلى، وفي أواخر الحمل، ومع أدوية السيولة إلا بقرار طبي. من لديه ربو حساس للمسكنات يراجع الصيدلي.',
      en: 'Avoid with stomach ulcers, kidney problems, late pregnancy, and blood thinners unless a clinician decides otherwise. People with painkiller-sensitive asthma should ask a pharmacist.',
    },
    storage: {
      ar: 'يحفظ في عبوته مغلقة بدرجة حرارة الغرفة.',
      en: 'Keep in the closed pack at room temperature.',
    },
    aliases: ['بروفين', 'ايبوبروفين', 'أيبوبروفين', 'ibuprofen', 'brufen', 'مسكن', 'بروفين', 'advil', 'nurofen', 'ادفل', 'بروفينال'],
  },
  {
    id: 'aspirin',
    barcode: '6281007000035',
    trade: { ar: 'أسبرين', en: 'Aspirin' },
    scientific: { ar: 'حمض الأسيتيل ساليسيليك', en: 'Acetylsalicylic acid' },
    active: { ar: 'حمض الأسيتيل ساليسيليك ٨١ ملغ في قرص العينة', en: 'Acetylsalicylic acid 81 mg per sample tablet' },
    form: { ar: 'أقراص', en: 'Tablets' },
    uses: {
      ar: 'قرص العينة منخفض العيار يُعرض هنا كمثال شائع يُستخدم بوصفة لتقليل خطر التجلط، لا كمسكن حر.',
      en: 'The low-dose sample tablet is shown as a common example used, when prescribed, to reduce clot risk — not as a free painkiller.',
    },
    age: {
      ar: 'البالغون حسب قرار الطبيب في سيناريو العرض. لا يُستخدم للأطفال عند الإصابة الفيروسية.',
      en: 'Adults as decided by a physician in this demo scenario. It is not used for children during a viral illness.',
    },
    dose: {
      ar: 'جرعة العينة للعرض: قرص ٨١ ملغ مرة يوميًا إذا كان الطبيب قد وصفه. لا تبدأه ولا توقفه من هذا الموقع.',
      en: 'Sample demo dose: one 81 mg tablet once daily only if a doctor has prescribed it. Do not start or stop it from this website.',
    },
    howToUse: {
      ar: 'يُبلع مع الطعام والماء في الموعد الذي حدده الطبيب.',
      en: 'Swallow with food and water at the time set by the doctor.',
    },
    sideEffects: {
      ar: 'تهيج المعدة، وكدمات، ونزيف أسهل من المعتاد.',
      en: 'Stomach irritation, bruising, and bleeding more easily than usual.',
    },
    warnings: {
      ar: 'أي نزيف أو براز أسود يستدعي تقييمًا عاجلًا. لا يجمع مع مسكنات أخرى أو مميعات دون مراجعة الصيدلي.',
      en: 'Any bleeding or black stools needs urgent assessment. Do not combine with other painkillers or blood thinners without a pharmacist.',
    },
    storage: {
      ar: 'يحفظ جافًا بعيدًا عن الحرارة والأطفال.',
      en: 'Store dry, away from heat and children.',
    },
    aliases: ['اسبرين', 'أسبرين', 'aspirin', 'acetylsalicylic', 'مميع'],
  },
  {
    id: 'warfarin',
    barcode: '6281007000042',
    trade: { ar: 'وارفارين', en: 'Warfarin' },
    scientific: { ar: 'وارفارين', en: 'Warfarin' },
    active: { ar: 'وارفارين صوديوم حسب عيار الوصفة في العينة', en: 'Warfarin sodium at the sample prescription strength' },
    form: { ar: 'أقراص', en: 'Tablets' },
    uses: {
      ar: 'مميع للدم يُصرف بوصفة ومتابعة تحليل سيولة. العرض هنا للتوعية فقط.',
      en: 'A prescription blood thinner followed with clotting tests. Shown here for awareness only.',
    },
    age: {
      ar: 'البالغون تحت متابعة طبيب. الجرعة فردية ولا تُنسخ من هذا النموذج.',
      en: 'Adults under a physician’s follow-up. The dose is individual and must not be copied from this prototype.',
    },
    dose: {
      ar: 'لا توجد جرعة عامة في بيانات العرض. العينة تذكر فقط أن الطبيب يحدد العيار حسب تحليل السيولة.',
      en: 'The demo data has no general dose. The sample only states that a doctor sets the strength from clotting tests.',
    },
    howToUse: {
      ar: 'يُؤخذ في الوقت نفسه كل يوم كما وصف الطبيب، دون مضاعفة القرص إذا نُسيت جرعة إلا حسب تعليماته.',
      en: 'Take it at the same time each day as prescribed. Do not double a missed tablet unless the doctor said so.',
    },
    sideEffects: {
      ar: 'نزيف من اللثة أو الأنف، كدمات واسعة، وبول أو براز بلون غير معتاد.',
      en: 'Bleeding from the gums or nose, large bruises, and unusual urine or stool color.',
    },
    warnings: {
      ar: 'النزيف علامة خطر وتُوجَّه إلى الطوارئ. أطعمة وفيتامين ك وأدوية كثيرة تغيّر مفعوله، لذلك أي دواء جديد يمر على الصيدلي.',
      en: 'Bleeding is a danger sign and is directed to emergency care. Food, vitamin K, and many medicines change its effect, so any new medicine should pass by a pharmacist.',
    },
    storage: {
      ar: 'يحفظ في علبته الأصلية بعيدًا عن الضوء والرطوبة.',
      en: 'Keep in the original pack, away from light and moisture.',
    },
    aliases: ['وارفارين', 'warf', 'warfarin', 'مميع', 'سيولة'],
  },
  {
    id: 'augmentin',
    barcode: '6281007000059',
    trade: { ar: 'أوجمنتين', en: 'Augmentin' },
    scientific: { ar: 'أموكسيسيلين مع حمض الكلافولانيك', en: 'Amoxicillin with clavulanic acid' },
    active: { ar: 'أموكسيسيلين وحمض الكلافولانيك في قرص العينة ١٠٠٠/١٢٥', en: 'Amoxicillin and clavulanic acid in the 1000/125 sample tablet' },
    form: { ar: 'أقراص', en: 'Tablets' },
    uses: {
      ar: 'مضاد بكتيري في بيانات العرض لالتهابات يقررها الطبيب، وليس لنزلات البرد الفيروسية.',
      en: 'A bacterial antibiotic in the demo data for infections a doctor decides on. It does not treat viral colds.',
    },
    age: {
      ar: 'البالغون بوصفة. الأطفال لهم تحضير سائل بجرعة حسب الوزن لدى الصيدلي.',
      en: 'Adults by prescription. Children use a liquid preparation with a weight-based dose from a pharmacist.',
    },
    dose: {
      ar: 'جرعة العينة للعرض: قرص كل ١٢ ساعة لمدة يحددها الطبيب. أكمل المدة حتى لو تحسنت الأعراض، إذا كانت هذه تعليمته.',
      en: 'Sample demo dose: one tablet every 12 hours for the duration a doctor sets. Finish that course if those were the instructions, even if you feel better.',
    },
    howToUse: {
      ar: 'يُؤخذ في بداية الوجبة لتقليل اضطراب المعدة.',
      en: 'Take at the start of a meal to reduce stomach upset.',
    },
    sideEffects: {
      ar: 'إسهال، غثيان، وطفح. الإسهال الشديد أو ضيق التنفس يحتاج تقييمًا سريعًا.',
      en: 'Diarrhea, nausea, and rash. Severe diarrhea or trouble breathing needs prompt assessment.',
    },
    warnings: {
      ar: 'من لديه حساسية من البنسلين لا يستخدمه. أخبر الصيدلي عن مميعات الدم.',
      en: 'Do not use it if you are allergic to penicillin. Tell the pharmacist if you take a blood thinner.',
    },
    storage: {
      ar: 'الأقراص في درجة الغرفة. المعلق بعد التحضير يُحفظ في الثلاجة للمدة المكتوبة فقط.',
      en: 'Tablets at room temperature. After mixing, a suspension is refrigerated only for the time written on the label.',
    },
    aliases: ['اوجمنتين', 'أوجمنتين', 'augmentin', 'amoxicillin', 'clavulanate', 'مضاد'],
  },
  {
    id: 'metformin',
    barcode: '6281007000066',
    trade: { ar: 'جلوكوفاج', en: 'Glucophage' },
    scientific: { ar: 'ميتفورمين', en: 'Metformin' },
    active: { ar: 'ميتفورمين هيدروكلوريد ٥٠٠ ملغ في قرص العينة', en: 'Metformin hydrochloride 500 mg per sample tablet' },
    form: { ar: 'أقراص', en: 'Tablets' },
    uses: {
      ar: 'يساعد على خفض سكر الدم لدى مرضى السكري من النوع الثاني حسب خطة الطبيب.',
      en: 'Helps lower blood glucose in type 2 diabetes as part of a doctor’s plan.',
    },
    age: {
      ar: 'البالغون المشخّصون بالسكري وتحت متابعة. ليس علاجًا يبدأ من موقع إرشادي.',
      en: 'Adults with diagnosed diabetes under follow-up. It is not started from a guidance website.',
    },
    dose: {
      ar: 'جرعة العينة للعرض: قرص ٥٠٠ ملغ مع الوجبة، وقد يرفعها الطبيب تدريجيًا. لا تنسخ رقمًا من هنا.',
      en: 'Sample demo dose: one 500 mg tablet with a meal. A doctor may increase it gradually. Do not copy a number from here.',
    },
    howToUse: {
      ar: 'يُؤخذ مع الطعام أو بعده مباشرة لتقليل الغثيان.',
      en: 'Take with food or right after it to reduce nausea.',
    },
    sideEffects: {
      ar: 'غثيان أو إسهال في بداية الاستخدام غالبًا يتحسن. ألم عضلي شديد مع تعب غير معتاد يستدعي اتصالًا بالطبيب.',
      en: 'Nausea or diarrhea at the start often settles. Severe muscle pain with unusual tiredness should be reported to a doctor.',
    },
    warnings: {
      ar: 'يُراجع طبيب الكلى قبل الاستمرار، ويُخبر الفريق الطبي به قبل الأشعة بالصبغة. الكحول الكثير يزيد الخطر.',
      en: 'Kidney function is reviewed before it is continued. Tell the care team before contrast scans. Heavy alcohol increases risk.',
    },
    storage: {
      ar: 'يحفظ بدرجة الغرفة بعيدًا عن الرطوبة.',
      en: 'Store at room temperature, away from moisture.',
    },
    aliases: ['جلوكوفاج', 'ميتفورمين', 'glucophage', 'metformin', 'سكر'],
  },
  {
    id: 'atorvastatin',
    barcode: '6281007000073',
    trade: { ar: 'ليبيتور', en: 'Lipitor' },
    scientific: { ar: 'أتورفاستاتين', en: 'Atorvastatin' },
    active: { ar: 'أتورفاستاتين ٢٠ ملغ في قرص العينة', en: 'Atorvastatin 20 mg per sample tablet' },
    form: { ar: 'أقراص', en: 'Tablets' },
    uses: {
      ar: 'يخفض الكوليسترول الضار ضمن خطة الطبيب الغذائية والدوائية.',
      en: 'Lowers LDL cholesterol as part of a doctor’s diet and medicine plan.',
    },
    age: {
      ar: 'البالغون بوصفة. لا يُستخدم في الحمل.',
      en: 'Adults by prescription. It is not used in pregnancy.',
    },
    dose: {
      ar: 'جرعة العينة للعرض: قرص ٢٠ ملغ مرة يوميًا. العيار الحقيقي يحدده الطبيب حسب التحليل.',
      en: 'Sample demo dose: one 20 mg tablet once daily. The real strength is set by a doctor from lab results.',
    },
    howToUse: {
      ar: 'يُؤخذ في الوقت نفسه يوميًا، مع الطعام أو بدونه حسب التعود.',
      en: 'Take it at the same time each day, with or without food as you usually do.',
    },
    sideEffects: {
      ar: 'صداع أو اضطراب هضم. ألم عضلي غير مفسر يُبلغ للطبيب.',
      en: 'Headache or stomach upset. Unexplained muscle pain should be reported to a doctor.',
    },
    warnings: {
      ar: 'أخبر الصيدلي عن كل دواء آخر، فبعض المضادات والفطريات ترفع تركيزه. تجنب عصير الجريب فروت بكميات كبيرة.',
      en: 'Tell the pharmacist about every other medicine. Some antibiotics and antifungals raise its level. Avoid large amounts of grapefruit juice.',
    },
    storage: {
      ar: 'يحفظ في درجة حرارة الغرفة داخل الشريط.',
      en: 'Store at room temperature in the blister.',
    },
    aliases: ['ليبيتور', 'اتورفاستاتين', 'أتورفاستاتين', 'lipitor', 'atorvastatin', 'كوليسترول'],
  },
  {
    id: 'bisoprolol',
    barcode: '6281007000080',
    trade: { ar: 'كونكور', en: 'Concor' },
    scientific: { ar: 'بيسوبرولول', en: 'Bisoprolol' },
    active: { ar: 'بيسوبرولول فيومارات ٥ ملغ في قرص العينة', en: 'Bisoprolol fumarate 5 mg per sample tablet' },
    form: { ar: 'أقراص', en: 'Tablets' },
    uses: {
      ar: 'يُستخدم بوصفة لضغط الدم أو بعض حالات القلب، ويهدئ سرعة النبض.',
      en: 'Prescribed for blood pressure or some heart conditions. It slows the pulse.',
    },
    age: {
      ar: 'البالغون تحت متابعة. لا يوقف فجأة.',
      en: 'Adults under follow-up. It is not stopped suddenly.',
    },
    dose: {
      ar: 'جرعة العينة للعرض: قرص ٥ ملغ صباحًا. طبيبك قد يختار عيارًا مختلفًا.',
      en: 'Sample demo dose: one 5 mg tablet in the morning. Your doctor may choose a different strength.',
    },
    howToUse: {
      ar: 'يُبلع في موعد ثابت. إذا أحسست بدوخة فقم ببطء من الجلوس.',
      en: 'Swallow it at a fixed time. If you feel dizzy, stand up slowly.',
    },
    sideEffects: {
      ar: 'برودة الأطراف، تعب، وبطء النبض. ضيق تنفس جديد يُقيَّم طبيًا.',
      en: 'Cold hands or feet, tiredness, and a slow pulse. New shortness of breath should be assessed.',
    },
    warnings: {
      ar: 'قد يقلل مفعول موسعات الربو. لا توقفه دون الطبيب، وأخبر الصيدلي قبل أي مسكن.',
      en: 'It may reduce the effect of asthma inhalers. Do not stop it without a doctor, and tell the pharmacist before any painkiller.',
    },
    storage: {
      ar: 'يحفظ بعيدًا عن الضوء والرطوبة.',
      en: 'Store away from light and moisture.',
    },
    aliases: ['كونكور', 'بيسوبرولول', 'bisoprolol', 'concor', 'ضغط'],
  },
  {
    id: 'omeprazole',
    barcode: '6281007000097',
    trade: { ar: 'أوميبرازول', en: 'Omeprazole' },
    scientific: { ar: 'أوميبرازول', en: 'Omeprazole' },
    active: { ar: 'أوميبرازول ٢٠ ملغ في كبسولة العينة', en: 'Omeprazole 20 mg per sample capsule' },
    form: { ar: 'كبسولات', en: 'Capsules' },
    uses: {
      ar: 'يقلل حمض المعدة في الحرقة والارتجاع حسب مدة يحددها الطبيب أو الصيدلي.',
      en: 'Reduces stomach acid in heartburn and reflux for a duration set by a doctor or pharmacist.',
    },
    age: {
      ar: 'البالغون لفترات قصيرة ما لم يقرر الطبيب غير ذلك.',
      en: 'Adults, for short courses unless a doctor decides otherwise.',
    },
    dose: {
      ar: 'جرعة العينة للعرض: كبسولة ٢٠ ملغ مرة يوميًا قبل الإفطار لمدة محدودة على الملصق.',
      en: 'Sample demo dose: one 20 mg capsule once daily before breakfast for the limited time on the label.',
    },
    howToUse: {
      ar: 'تُبلع الكبسولة كاملة قبل الأكل بنصف ساعة. لا تُفتح إلا إذا أجاز الصيدلي ذلك.',
      en: 'Swallow the capsule whole half an hour before food. Do not open it unless a pharmacist says you may.',
    },
    sideEffects: {
      ar: 'صداع، غازات، أو إمساك. الاستخدام الطويل بلا متابعة غير مناسب في هذا النموذج.',
      en: 'Headache, gas, or constipation. Long use without follow-up is not advised in this prototype.',
    },
    warnings: {
      ar: 'قد يؤثر على امتصاص بعض الأدوية. أخبر الصيدلي إذا كنت تستخدم مميعًا أو دواء للفطريات.',
      en: 'It may change how some medicines are absorbed. Tell the pharmacist if you use a blood thinner or an antifungal.',
    },
    storage: {
      ar: 'يحفظ في الشريط حتى موعد الجرعة، بعيدًا عن الرطوبة.',
      en: 'Keep it in the blister until the dose, away from moisture.',
    },
    aliases: ['اوميبرازول', 'أوميبرازول', 'omeprazole', 'losec', 'حرقة', 'معدة', 'لوزك', 'لوسك', 'جاستروزول', 'gastroloc'],
  },
  {
    id: 'cetirizine',
    barcode: '6281007000103',
    trade: { ar: 'زيرتك', en: 'Zyrtec' },
    scientific: { ar: 'سيتريزين', en: 'Cetirizine' },
    active: { ar: 'سيتريزين هيدروكلوريد ١٠ ملغ في قرص العينة', en: 'Cetirizine hydrochloride 10 mg per sample tablet' },
    form: { ar: 'أقراص', en: 'Tablets' },
    uses: {
      ar: 'يخفف أعراض الحساسية مثل العطاس والحكة وسيلان الأنف في بيانات العرض.',
      en: 'Relieves allergy symptoms such as sneezing, itching, and a runny nose in the demo data.',
    },
    age: {
      ar: 'البالغون وفق الملصق. للأطفال أشكال وتركيزات مختلفة يختارها الصيدلي.',
      en: 'Adults according to the label. Children use different forms and strengths chosen by a pharmacist.',
    },
    dose: {
      ar: 'جرعة العينة للعرض: قرص ١٠ ملغ مرة يوميًا. من لديه ضعف في الكلى يسأل الصيدلي قبل التكرار.',
      en: 'Sample demo dose: one 10 mg tablet once daily. People with reduced kidney function should ask a pharmacist before repeating it.',
    },
    howToUse: {
      ar: 'يُؤخذ مع الماء في أي وقت ثابت من اليوم، مع الطعام أو بدونه.',
      en: 'Take with water at a regular time of day, with or without food.',
    },
    sideEffects: {
      ar: 'نعاس خفيف أو جفاف فم لدى بعض الناس.',
      en: 'Mild sleepiness or a dry mouth in some people.',
    },
    warnings: {
      ar: 'توخ الحذر عند القيادة إذا أحسست بالنعاس. لا تضاعف القرص لزيادة المفعول.',
      en: 'Be careful when driving if you feel sleepy. Do not double the tablet to get a stronger effect.',
    },
    storage: {
      ar: 'درجة حرارة الغرفة بعيدًا عن الأطفال.',
      en: 'Room temperature, out of children’s reach.',
    },
    aliases: ['زيرتك', 'زيرتيك', 'سيتريزين', 'cetirizine', 'zyrtec', 'حساسية'],
  },
  {
    id: 'salbutamol',
    barcode: '6281007000110',
    trade: { ar: 'فنتولين', en: 'Ventolin' },
    scientific: { ar: 'سالبوتامول', en: 'Salbutamol' },
    active: { ar: 'سالبوتامول ١٠٠ ميكروغرام في البخة الواحدة من عينة البخاخ', en: 'Salbutamol 100 micrograms per puff of the sample inhaler' },
    form: { ar: 'بخاخ استنشاق', en: 'Inhaler' },
    uses: {
      ar: 'يفتح الشعب الهوائية بسرعة عند ضيق التنفس المصاحب للربو، حسب خطة الطبيب.',
      en: 'Opens the airways quickly during asthma-related breathlessness, according to a doctor’s plan.',
    },
    age: {
      ar: 'يُعلَّم استخدامه لكل عمر وصفه له الطبيب، مع غرفة استنشاق للأطفال إذا لزم.',
      en: 'Its use is taught at any age a doctor prescribed it for, with a spacer for children when needed.',
    },
    dose: {
      ar: 'جرعة العينة للعرض: بخة إلى بختين عند الحاجة للأعراض. إذا احتجته أكثر من المعتاد فراجع الطبيب ولا تزد العدد وحدك.',
      en: 'Sample demo dose: one to two puffs when symptoms need it. If you need it more than usual, see a doctor and do not raise the number on your own.',
    },
    howToUse: {
      ar: 'رُج البخاخ، أخرج الزفير، ثم استنشق البخة ببطء واحبس النفس نحو عشر ثوان. الصيدلي يعيد التعليم عمليًا.',
      en: 'Shake the inhaler, breathe out, then inhale the puff slowly and hold your breath for about ten seconds. A pharmacist should coach the technique.',
    },
    sideEffects: {
      ar: 'رعشة خفيفة، تسارع نبض، أو صداع تزول غالبًا.',
      en: 'A light tremor, a faster pulse, or a headache that usually settles.',
    },
    warnings: {
      ar: 'ضيق التنفس الذي لا يستجيب للبخاخ حالة طارئة. بعض أدوية القلب قد تقلل فائدته.',
      en: 'Breathlessness that does not respond to the inhaler is an emergency. Some heart medicines may reduce its benefit.',
    },
    storage: {
      ar: 'يحفظ بدرجة الغرفة. لا يُثقب ولا يُترك في السيارة الحارة. راقب عداد الجرعات.',
      en: 'Store at room temperature. Do not puncture it or leave it in a hot car. Watch the dose counter.',
    },
    aliases: ['فنتولين', 'سالبوتامول', 'ventolin', 'salbutamol', 'بخاخ', 'ربو'],
  },
  {
    id: 'amlodipine',
    barcode: '6281007000127',
    trade: { ar: 'أملوديبين', en: 'Amlodipine' },
    scientific: { ar: 'أملوديبين', en: 'Amlodipine' },
    active: { ar: 'أملوديبين ٥ ملغ في قرص العينة', en: 'Amlodipine 5 mg per sample tablet' },
    form: { ar: 'أقراص', en: 'Tablets' },
    uses: {
      ar: 'دواء ضغط من مجموعة حاصرات الكالسيوم، يوصف لمتابعة ضغط الدم.',
      en: 'A blood-pressure medicine from the calcium-channel blocker group, prescribed for ongoing blood-pressure care.',
    },
    age: {
      ar: 'البالغون بوصفة ومتابعة قياس الضغط.',
      en: 'Adults by prescription, with blood-pressure follow-up.',
    },
    dose: {
      ar: 'جرعة العينة للعرض: قرص ٥ ملغ مرة يوميًا. لا تغيّر العيار لأن القراءة المنزلية اختلفت يومًا واحدًا.',
      en: 'Sample demo dose: one 5 mg tablet once daily. Do not change the strength because one home reading was different.',
    },
    howToUse: {
      ar: 'يُؤخذ في الوقت نفسه كل يوم مع الماء.',
      en: 'Take it at the same time every day with water.',
    },
    sideEffects: {
      ar: 'تورم الكاحل، صداع، أو احمرار وجه. التورم المستمر يُعرض على الطبيب.',
      en: 'Ankle swelling, headache, or facial flushing. Swelling that continues should be shown to a doctor.',
    },
    warnings: {
      ar: 'قد يزيد بعض المسكنات مقاومة الضغط للعلاج. أخبر الصيدلي قبل استخدامها بانتظام.',
      en: 'Some painkillers can make blood pressure harder to control. Tell the pharmacist before using them regularly.',
    },
    storage: {
      ar: 'درجة حرارة الغرفة في عبوته.',
      en: 'Room temperature, in its pack.',
    },
    aliases: ['املوديبين', 'أملوديبين', 'amlodipine', 'norvasc', 'ضغط', 'نورفاسك', 'املور', 'amlor'],
  },
]

export const medications: Medication[] = [...core, ...moreMedications]

export function normalize(value: string) {
  return value
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function searchMedications(query: string) {
  const q = normalize(query)
  if (q.length < 1) return []
  return medications
    .filter((item) => {
      const hay = normalize(
        [
          item.trade.ar,
          item.trade.en,
          item.scientific.ar,
          item.scientific.en,
          item.active.ar,
          item.active.en,
          item.barcode,
          ...item.aliases,
        ].join(' '),
      )
      return hay.includes(q)
    })
    .sort((a, b) => rankMatch(a, q) - rankMatch(b, q))
    .slice(0, 12)
}

function rankMatch(item: Medication, q: string) {
  const names = [item.trade.ar, item.trade.en, item.scientific.ar, item.scientific.en, ...item.aliases].map((value) => normalize(value))
  if (names.some((value) => value === q || value.startsWith(q))) return 0
  if (names.some((value) => value.includes(q))) return 1
  return 2
}

export function findMedication(id: string) {
  return medications.find((item) => item.id === id)
}

export function findByBarcode(code: string) {
  const clean = code.replace(/\s/g, '')
  return medications.find((item) => item.barcode === clean)
}
