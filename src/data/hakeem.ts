export interface Localized {
  ar: string
  en: string
}

export type AnswerValue = string | string[]
export type Answers = Record<string, AnswerValue>

export interface Option {
  id: string
  label: Localized
  keywords: string[]
}

export interface Question {
  id: string
  summary: Localized
  prompt: Localized
  kind: 'single' | 'multi' | 'text'
  options?: Option[]
  placeholder?: Localized
  showIf?: (answers: Answers) => boolean
}

function is(answers: Answers, question: string, option: string) {
  return answers[question] === option
}

function has(answers: Answers, question: string, option: string) {
  const value = answers[question]
  return Array.isArray(value) && value.includes(option)
}

export const questions: Question[] = [
  {
    id: 'symptom',
    summary: { ar: 'العرض الأبرز', en: 'Main symptom' },
    prompt: {
      ar: 'أهلًا بك! أنا دكتور حكيم، مساعدك الصحي الذكي. أخبرني، ما العرض الذي يزعجك أكثر؟',
      en: "Hello! I'm Dr. Hakeem, your smart healthcare assistant. What symptom is bothering you the most?",
    },
    kind: 'single',
    options: [
      { id: 'headache', label: { ar: 'صداع', en: 'Headache' }, keywords: ['صداع', 'راس', 'headache', 'head'] },
      { id: 'chest', label: { ar: 'ألم في الصدر', en: 'Chest pain' }, keywords: ['صدر', 'chest'] },
      { id: 'cough', label: { ar: 'سعال', en: 'Cough' }, keywords: ['سعال', 'كحه', 'cough'] },
      { id: 'stomach', label: { ar: 'ألم في البطن', en: 'Abdominal pain' }, keywords: ['بطن', 'معده', 'stomach', 'abdominal'] },
      { id: 'fever', label: { ar: 'ارتفاع الحرارة', en: 'Fever' }, keywords: ['حراره', 'سخونه', 'fever'] },
      { id: 'dizziness', label: { ar: 'دوخة', en: 'Dizziness' }, keywords: ['دوخه', 'دوار', 'dizziness', 'dizzy'] },
      { id: 'rash', label: { ar: 'طفح جلدي', en: 'Rash' }, keywords: ['طفح', 'حكه', 'rash'] },
      { id: 'joint', label: { ar: 'ألم المفاصل', en: 'Joint pain' }, keywords: ['مفصل', 'ركب', 'joint'] },
      { id: 'breathing', label: { ar: 'ضيق تنفس', en: 'Shortness of breath' }, keywords: ['ضيق', 'نفس', 'breath'] },
      { id: 'other', label: { ar: 'عرض آخر', en: 'Another symptom' }, keywords: ['اخرى', 'other'] },
    ],
  },
  {
    id: 'chest_flags',
    summary: { ar: 'ما يرافق ألم الصدر', en: 'With the chest pain' },
    prompt: { ar: 'هل يرافق ألم الصدر أي مما يلي؟', en: 'Does any of the following come with the chest pain?' },
    kind: 'multi',
    showIf: (answers) => is(answers, 'symptom', 'chest'),
    options: [
      { id: 'radiate', label: { ar: 'يمتد إلى الذراع أو الفك', en: 'It spreads to the arm or jaw' }, keywords: ['ذراع', 'فك', 'arm', 'jaw'] },
      { id: 'sweat', label: { ar: 'تعرّق أو غثيان', en: 'Sweating or nausea' }, keywords: ['تعرق', 'عرق', 'sweat'] },
      { id: 'breathing', label: { ar: 'ضيق تنفس', en: 'Shortness of breath' }, keywords: ['ضيق', 'breath'] },
      { id: 'none', label: { ar: 'لا شيء من ذلك', en: 'None of these' }, keywords: ['لا شيء', 'none'] },
    ],
  },
  {
    id: 'cough_flags',
    summary: { ar: 'ما يرافق السعال', en: 'With the cough' },
    prompt: { ar: 'هل مع السعال أي من هذه العلامات؟', en: 'Is the cough accompanied by any of these?' },
    kind: 'multi',
    showIf: (answers) => is(answers, 'symptom', 'cough'),
    options: [
      { id: 'breathing', label: { ar: 'ضيق تنفس', en: 'Shortness of breath' }, keywords: ['ضيق', 'breath'] },
      { id: 'wheeze', label: { ar: 'صفير في الصدر', en: 'Wheezing' }, keywords: ['صفير', 'wheeze'] },
      { id: 'phlegm', label: { ar: 'بلغم', en: 'Phlegm' }, keywords: ['بلغم', 'phlegm'] },
      { id: 'blood', label: { ar: 'دم مع السعال', en: 'Blood with the cough' }, keywords: ['دم', 'blood'] },
      { id: 'none', label: { ar: 'لا شيء من ذلك', en: 'None of these' }, keywords: ['لا شيء', 'none'] },
    ],
  },
  {
    id: 'head_flags',
    summary: { ar: 'ما يرافق الصداع', en: 'With the headache' },
    prompt: { ar: 'هل مع الصداع أي علامة من هذه؟', en: 'Does the headache include any of these?' },
    kind: 'multi',
    showIf: (answers) => is(answers, 'symptom', 'headache'),
    options: [
      { id: 'vision', label: { ar: 'تشوش في الرؤية', en: 'Blurred vision' }, keywords: ['رؤيه', 'نظر', 'vision'] },
      { id: 'neck', label: { ar: 'تيبس في الرقبة', en: 'Neck stiffness' }, keywords: ['رقبه', 'neck'] },
      { id: 'sudden', label: { ar: 'بدأ فجأة وبشدة غير معتادة', en: 'It started suddenly and feels unusual' }, keywords: ['فجاه', 'sudden'] },
      { id: 'light', label: { ar: 'تزعجني الإضاءة', en: 'Light bothers me' }, keywords: ['ضوء', 'light'] },
      { id: 'none', label: { ar: 'لا شيء من ذلك', en: 'None of these' }, keywords: ['لا شيء', 'none'] },
    ],
  },
  {
    id: 'stomach_flags',
    summary: { ar: 'ما يرافق ألم البطن', en: 'With the abdominal pain' },
    prompt: { ar: 'هل يرافق ألم البطن شيء مما يلي؟', en: 'Does any of this come with the abdominal pain?' },
    kind: 'multi',
    showIf: (answers) => is(answers, 'symptom', 'stomach'),
    options: [
      { id: 'vomiting', label: { ar: 'قيء', en: 'Vomiting' }, keywords: ['قيء', 'استفراغ', 'vomit'] },
      { id: 'blood', label: { ar: 'دم في القيء أو البراز', en: 'Blood in vomit or stool' }, keywords: ['دم', 'blood'] },
      { id: 'severe', label: { ar: 'ألم موضعي شديد', en: 'Severe localized pain' }, keywords: ['شديد', 'severe'] },
      { id: 'none', label: { ar: 'لا شيء من ذلك', en: 'None of these' }, keywords: ['لا شيء', 'none'] },
    ],
  },
  {
    id: 'fever_degree',
    summary: { ar: 'تقدير الحرارة', en: 'Temperature estimate' },
    prompt: { ar: 'ما تقدير درجة الحرارة؟', en: 'What is the temperature roughly?' },
    kind: 'single',
    showIf: (answers) => is(answers, 'symptom', 'fever'),
    options: [
      { id: 'mild', label: { ar: 'أقل من ٣٨', en: 'Under 38°C' }, keywords: ['اقل', 'تحت', 'under'] },
      { id: 'high', label: { ar: 'بين ٣٨ و ٣٩.٥', en: '38 to 39.5°C' }, keywords: ['38', '٣٩'] },
      { id: 'very', label: { ar: '٣٩.٥ أو أعلى', en: '39.5°C or higher' }, keywords: ['عاليه', 'higher', '39'] },
      { id: 'unsure', label: { ar: 'لم أقسها', en: 'I have not measured it' }, keywords: ['لا اعلم', 'unsure'] },
    ],
  },
  {
    id: 'rash_flags',
    summary: { ar: 'وصف الطفح', en: 'About the rash' },
    prompt: { ar: 'هل ينطبق على الطفح أي مما يلي؟', en: 'Does any of this describe the rash?' },
    kind: 'multi',
    showIf: (answers) => is(answers, 'symptom', 'rash'),
    options: [
      { id: 'spread', label: { ar: 'ينتشر بسرعة', en: 'It is spreading quickly' }, keywords: ['ينتشر', 'spread'] },
      { id: 'face', label: { ar: 'تورم في الوجه أو الشفتين', en: 'Swelling of the face or lips' }, keywords: ['تورم', 'وجه', 'swelling', 'face'] },
      { id: 'breathing', label: { ar: 'ضيق تنفس', en: 'Shortness of breath' }, keywords: ['ضيق', 'breath'] },
      { id: 'none', label: { ar: 'لا شيء من ذلك', en: 'None of these' }, keywords: ['لا شيء', 'none'] },
    ],
  },
  {
    id: 'dizzy_flags',
    summary: { ar: 'ما يرافق الدوخة', en: 'With the dizziness' },
    prompt: { ar: 'هل حدث مع الدوخة أي مما يلي؟', en: 'Has any of this happened with the dizziness?' },
    kind: 'multi',
    showIf: (answers) => is(answers, 'symptom', 'dizziness'),
    options: [
      { id: 'faint', label: { ar: 'إغماء أو قرب الإغماء', en: 'Fainting or nearly fainting' }, keywords: ['اغماء', 'faint'] },
      { id: 'chest', label: { ar: 'ألم صدر', en: 'Chest pain' }, keywords: ['صدر', 'chest'] },
      { id: 'spin', label: { ar: 'الغرفة تدور بشدة', en: 'The room is spinning hard' }, keywords: ['دوران', 'spin'] },
      { id: 'none', label: { ar: 'لا شيء من ذلك', en: 'None of these' }, keywords: ['لا شيء', 'none'] },
    ],
  },
  {
    id: 'breath_flags',
    summary: { ar: 'وصف ضيق التنفس', en: 'About the breathlessness' },
    prompt: { ar: 'كيف تصف ضيق التنفس؟', en: 'How would you describe the breathlessness?' },
    kind: 'multi',
    showIf: (answers) => is(answers, 'symptom', 'breathing'),
    options: [
      { id: 'chest', label: { ar: 'مع ألم صدر', en: 'With chest pain' }, keywords: ['صدر', 'chest'] },
      { id: 'blue', label: { ar: 'تشوش أو ازرقاق', en: 'Confusion or a blue color' }, keywords: ['ازرق', 'تشوش', 'blue', 'confusion'] },
      { id: 'sudden', label: { ar: 'بدأ فجأة', en: 'It started suddenly' }, keywords: ['فجاه', 'sudden'] },
      { id: 'wheeze', label: { ar: 'مع صفير', en: 'With wheezing' }, keywords: ['صفير', 'wheeze'] },
      { id: 'none', label: { ar: 'ضيق فقط دون ذلك', en: 'Breathlessness alone' }, keywords: ['فقط', 'none'] },
    ],
  },
  {
    id: 'joint_flags',
    summary: { ar: 'وصف ألم المفاصل', en: 'About the joints' },
    prompt: { ar: 'كيف هو ألم المفاصل؟', en: 'What is the joint pain like?' },
    kind: 'multi',
    showIf: (answers) => is(answers, 'symptom', 'joint'),
    options: [
      { id: 'one', label: { ar: 'مفصل واحد', en: 'One joint' }, keywords: ['واحد', 'one'] },
      { id: 'many', label: { ar: 'عدة مفاصل', en: 'Several joints' }, keywords: ['عده', 'several'] },
      { id: 'swelling', label: { ar: 'يوجد تورم', en: 'There is swelling' }, keywords: ['تورم', 'swelling'] },
      { id: 'none', label: { ar: 'ألم بلا تورم واضح', en: 'Pain without clear swelling' }, keywords: ['بلا', 'none'] },
    ],
  },
  {
    id: 'other_text',
    summary: { ar: 'وصف العرض', en: 'Symptom description' },
    prompt: { ar: 'صف العرض باختصار بكلماتك.', en: 'Describe the symptom briefly in your own words.' },
    kind: 'text',
    placeholder: { ar: 'مثال: ألم في الأذن منذ أمس', en: 'Example: ear pain since yesterday' },
    showIf: (answers) => is(answers, 'symptom', 'other'),
  },
  {
    id: 'duration',
    summary: { ar: 'منذ متى', en: 'How long' },
    prompt: { ar: 'منذ متى بدأت الأعراض؟', en: 'How long ago did the symptoms start?' },
    kind: 'single',
    options: [
      { id: 'hours', label: { ar: 'منذ ساعات', en: 'Within hours' }, keywords: ['ساعات', 'hours', 'today'] },
      { id: 'days', label: { ar: 'منذ أيام', en: 'For days' }, keywords: ['ايام', 'days'] },
      { id: 'weeks', label: { ar: 'منذ أسابيع', en: 'For weeks' }, keywords: ['اسابيع', 'weeks'] },
      { id: 'longer', label: { ar: 'منذ مدة أطول', en: 'Longer than that' }, keywords: ['اطول', 'longer', 'months'] },
    ],
  },
  {
    id: 'fever_yn',
    summary: { ar: 'الحرارة', en: 'Fever' },
    prompt: { ar: 'هل لديك ارتفاع في درجة الحرارة؟', en: 'Do you have a raised temperature?' },
    kind: 'single',
    showIf: (answers) => !is(answers, 'symptom', 'fever'),
    options: [
      { id: 'no', label: { ar: 'لا', en: 'No' }, keywords: ['لا', 'no'] },
      { id: 'mild', label: { ar: 'حرارة خفيفة', en: 'A mild fever' }, keywords: ['خفيفه', 'mild'] },
      { id: 'high', label: { ar: 'حرارة مرتفعة', en: 'A high fever' }, keywords: ['مرتفعه', 'high'] },
    ],
  },
  {
    id: 'chronic',
    summary: { ar: 'أمراض مزمنة', en: 'Long-term conditions' },
    prompt: { ar: 'هل تعاني من أمراض مزمنة؟ يمكن اختيار أكثر من واحد.', en: 'Do you have any long-term conditions? You can choose more than one.' },
    kind: 'multi',
    options: [
      { id: 'diabetes', label: { ar: 'السكري', en: 'Diabetes' }, keywords: ['سكر', 'diabetes'] },
      { id: 'pressure', label: { ar: 'ضغط الدم', en: 'Blood pressure' }, keywords: ['ضغط', 'pressure'] },
      { id: 'asthma', label: { ar: 'الربو', en: 'Asthma' }, keywords: ['ربو', 'asthma'] },
      { id: 'heart', label: { ar: 'مرض في القلب', en: 'Heart disease' }, keywords: ['قلب', 'heart'] },
      { id: 'kidney', label: { ar: 'مرض في الكلى', en: 'Kidney disease' }, keywords: ['كلى', 'kidney'] },
      { id: 'none', label: { ar: 'لا يوجد', en: 'None' }, keywords: ['لا يوجد', 'none'] },
    ],
  },
  {
    id: 'meds',
    summary: { ar: 'أدوية حالية', en: 'Current medicines' },
    prompt: { ar: 'هل تستخدم أدوية حاليًا؟', en: 'Are you taking any medicines now?' },
    kind: 'single',
    options: [
      { id: 'yes', label: { ar: 'نعم', en: 'Yes' }, keywords: ['نعم', 'yes'] },
      { id: 'no', label: { ar: 'لا', en: 'No' }, keywords: ['لا', 'no'] },
    ],
  },
  {
    id: 'meds_text',
    summary: { ar: 'أسماء الأدوية', en: 'Medicine names' },
    prompt: {
      ar: 'اكتب أسماء تجريبية للأدوية إن رغبت. لا حاجة لبيانات شخصية.',
      en: 'You may type sample medicine names. No personal details are needed.',
    },
    kind: 'text',
    placeholder: { ar: 'مثال: دواء للضغط', en: 'Example: a blood-pressure medicine' },
    showIf: (answers) => is(answers, 'meds', 'yes'),
  },
  {
    id: 'allergy',
    summary: { ar: 'حساسية دوائية', en: 'Medicine allergy' },
    prompt: { ar: 'هل لديك حساسية من أدوية معينة؟', en: 'Are you allergic to any medicines?' },
    kind: 'single',
    options: [
      { id: 'yes', label: { ar: 'نعم', en: 'Yes' }, keywords: ['نعم', 'yes'] },
      { id: 'no', label: { ar: 'لا', en: 'No' }, keywords: ['لا', 'no'] },
      { id: 'unknown', label: { ar: 'لا أعلم', en: 'I am not sure' }, keywords: ['لا اعلم', 'unsure', 'not sure'] },
    ],
  },
  {
    id: 'allergy_text',
    summary: { ar: 'نوع الحساسية', en: 'Allergy detail' },
    prompt: { ar: 'ما الدواء أو المادة التي تتحسس منها؟', en: 'Which medicine or substance are you allergic to?' },
    kind: 'text',
    placeholder: { ar: 'مثال: البنسلين', en: 'Example: penicillin' },
    showIf: (answers) => is(answers, 'allergy', 'yes'),
  },
  {
    id: 'severity',
    summary: { ar: 'شدة الأعراض', en: 'Severity' },
    prompt: { ar: 'ما مدى شدة الأعراض الآن؟', en: 'How severe are the symptoms right now?' },
    kind: 'single',
    options: [
      { id: 'mild', label: { ar: 'خفيفة وأستطيع نشاطي', en: 'Mild, I can carry on' }, keywords: ['خفيفه', 'mild'] },
      { id: 'moderate', label: { ar: 'متوسطة وتحد من نشاطي', en: 'Moderate, they limit me' }, keywords: ['متوسطه', 'moderate'] },
      { id: 'severe', label: { ar: 'شديدة وصعبة الاحتمال', en: 'Severe and hard to bear' }, keywords: ['شديده', 'severe'] },
    ],
  },
  {
    id: 'extra',
    summary: { ar: 'أعراض مصاحبة', en: 'Other symptoms' },
    prompt: { ar: 'هل توجد أعراض أخرى مصاحبة؟', en: 'Are there any other symptoms with it?' },
    kind: 'multi',
    options: [
      { id: 'breathing', label: { ar: 'ضيق تنفس', en: 'Shortness of breath' }, keywords: ['ضيق', 'breath'] },
      { id: 'chest', label: { ar: 'ألم صدر', en: 'Chest pain' }, keywords: ['صدر', 'chest'] },
      { id: 'nausea', label: { ar: 'غثيان', en: 'Nausea' }, keywords: ['غثيان', 'nausea'] },
      { id: 'dizzy', label: { ar: 'دوخة', en: 'Dizziness' }, keywords: ['دوخه', 'dizzy'] },
      { id: 'rash', label: { ar: 'طفح', en: 'Rash' }, keywords: ['طفح', 'rash'] },
      { id: 'confusion', label: { ar: 'تشوش أو صعوبة في الكلام', en: 'Confusion or trouble speaking' }, keywords: ['تشوش', 'كلام', 'confusion'] },
      { id: 'bleeding', label: { ar: 'نزيف', en: 'Bleeding' }, keywords: ['نزيف', 'bleeding'] },
      { id: 'none', label: { ar: 'لا توجد', en: 'None' }, keywords: ['لا توجد', 'none'] },
    ],
  },
]

export function visibleQuestions(answers: Answers) {
  return questions.filter((question) => !question.showIf || question.showIf(answers))
}

const SESSION_KEY = 'aref-hakeem'

export function saveHakeemSession(answers: Answers) {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify(answers))
}

export function loadHakeemSession(): Answers | null {
  const raw = sessionStorage.getItem(SESSION_KEY)
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as Answers
    return parsed && typeof parsed === 'object' ? parsed : null
  } catch {
    return null
  }
}

export function clearHakeemSession() {
  sessionStorage.removeItem(SESSION_KEY)
}

export interface Outcome {
  track: 'emergency' | 'gp' | 'specialty'
  urgency: 'emergency' | 'soon' | 'routine'
  department: Localized
  tests: Localized[]
  next: Localized
  rationale: Localized
  summary: { label: Localized; value: Localized }[]
}

function answerText(question: Question, value: AnswerValue): Localized {
  if (question.kind === 'text') {
    const text = typeof value === 'string' && value.trim() ? value.trim() : '—'
    return { ar: text, en: text }
  }
  const ids = Array.isArray(value) ? value : [value]
  const picked = ids
    .map((id) => question.options?.find((option) => option.id === id))
    .filter((option) => option !== undefined)
  if (picked.length === 0) return { ar: '—', en: '—' }
  return {
    ar: picked.map((option) => option.label.ar).join('، '),
    en: picked.map((option) => option.label.en).join(', '),
  }
}

function feverHigh(answers: Answers) {
  return is(answers, 'fever_yn', 'high') || is(answers, 'fever_degree', 'high') || is(answers, 'fever_degree', 'very')
}

export function evaluateHakeem(answers: Answers): Outcome | null {
  if (!answers.symptom || !answers.severity) return null

  const symptom = String(answers.symptom)
  const severe = is(answers, 'severity', 'severe')
  const moderate = is(answers, 'severity', 'moderate')
  const mild = is(answers, 'severity', 'mild')

  const emergency =
    (symptom === 'chest' &&
      (severe ||
        has(answers, 'chest_flags', 'radiate') ||
        has(answers, 'chest_flags', 'sweat') ||
        has(answers, 'chest_flags', 'breathing') ||
        (moderate && !has(answers, 'chest_flags', 'none')))) ||
    (symptom === 'breathing' && (severe || moderate || has(answers, 'breath_flags', 'chest') || has(answers, 'breath_flags', 'blue') || has(answers, 'breath_flags', 'sudden'))) ||
    has(answers, 'extra', 'confusion') ||
    has(answers, 'extra', 'bleeding') ||
    (severe && (has(answers, 'extra', 'breathing') || has(answers, 'extra', 'chest'))) ||
    has(answers, 'cough_flags', 'blood') ||
    has(answers, 'stomach_flags', 'blood') ||
    has(answers, 'dizzy_flags', 'faint') ||
    has(answers, 'dizzy_flags', 'chest') ||
    has(answers, 'rash_flags', 'breathing') ||
    has(answers, 'rash_flags', 'face') ||
    has(answers, 'head_flags', 'sudden') ||
    (has(answers, 'head_flags', 'neck') && feverHigh(answers)) ||
    (is(answers, 'fever_degree', 'very') && severe)

  let department: Localized = { ar: 'عيادة الطبيب العام', en: 'General practice clinic' }
  let track: Outcome['track'] = 'gp'

  if (emergency) {
    track = 'emergency'
    department = { ar: 'قسم الطوارئ', en: 'Emergency department' }
  } else if (symptom === 'joint' && (has(answers, 'joint_flags', 'swelling') || has(answers, 'joint_flags', 'many'))) {
    track = 'specialty'
    department = { ar: 'عيادة الروماتيزم', en: 'Rheumatology clinic' }
  } else if (symptom === 'rash') {
    track = 'specialty'
    department = { ar: 'عيادة الجلدية', en: 'Dermatology clinic' }
  } else if (symptom === 'cough' && (has(answers, 'chronic', 'asthma') || is(answers, 'duration', 'weeks') || is(answers, 'duration', 'longer'))) {
    track = 'specialty'
    department = { ar: 'عيادة الصدرية', en: 'Pulmonology clinic' }
  } else if (symptom === 'stomach' && has(answers, 'stomach_flags', 'vomiting') && !mild) {
    track = 'specialty'
    department = { ar: 'عيادة الجهاز الهضمي', en: 'Gastroenterology clinic' }
  } else if (symptom === 'dizziness' && (has(answers, 'chronic', 'heart') || has(answers, 'chronic', 'pressure'))) {
    track = 'specialty'
    department = { ar: 'عيادة القلب', en: 'Cardiology clinic' }
  } else if (symptom === 'headache' && (is(answers, 'duration', 'weeks') || is(answers, 'duration', 'longer'))) {
    track = 'specialty'
    department = { ar: 'عيادة الأعصاب', en: 'Neurology clinic' }
  } else if (symptom === 'breathing') {
    track = 'specialty'
    department = { ar: 'عيادة الصدرية', en: 'Pulmonology clinic' }
  }

  const urgency: Outcome['urgency'] = emergency ? 'emergency' : severe || moderate ? 'soon' : 'routine'

  const tests: Localized[] = emergency
    ? symptom === 'chest' || has(answers, 'extra', 'chest') || has(answers, 'dizzy_flags', 'chest')
      ? [
          { ar: 'قياس العلامات الحيوية فور الوصول.', en: 'Vital signs as soon as you arrive.' },
          { ar: 'تقييم طبيب الطوارئ، وقد يطلب تخطيط قلب إذا رأى ذلك مناسبًا.', en: 'Assessment by an emergency physician, who may request an ECG if they consider it appropriate.' },
        ]
      : [
          { ar: 'تقييم سريري فوري في الطوارئ.', en: 'Immediate clinical assessment in emergency care.' },
          { ar: 'قياس العلامات الحيوية قبل أي قرار علاجي.', en: 'Vital signs before any treatment decision.' },
        ]
    : track === 'specialty'
      ? [
          { ar: 'فحص سريري في العيادة المقترحة.', en: 'A clinical exam in the suggested clinic.' },
          { ar: 'أي تحليل أو أشعة يقررها طبيب العيادة فقط، لا هذا النموذج.', en: 'Any lab test or image is decided only by that clinic’s physician, not by this prototype.' },
        ]
      : [
          { ar: 'فحص سريري لدى الطبيب العام.', en: 'A clinical exam with a general practitioner.' },
          { ar: 'قياس الحرارة والضغط والنبض أثناء الزيارة.', en: 'Temperature, blood pressure, and pulse during the visit.' },
        ]

  const rationale: Localized = emergency
    ? {
        ar: 'ظهرت في الإجابات أنماط تُعرض في هذا النموذج كعلامات خطر، لذلك التوجيه التوضيحي هو الطوارئ وليس الانتظار.',
        en: 'The answers include patterns this prototype treats as danger signs, so the illustrative direction is emergency care rather than waiting.',
      }
    : track === 'specialty'
      ? {
          ar: 'الأعراض في هذا المسار التجريبي أقرب إلى عيادة متخصصة، بعد أن لم تظهر علامة خطر من علامات النموذج.',
          en: 'In this demo path the symptoms sit closer to a specialty clinic, after no danger sign from the prototype’s list appeared.',
        }
      : {
          ar: 'الأعراض في بيانات هذه المحادثة تبقى ضمن مسار الطبيب العام التوضيحي، مع العودة إلى الطوارئ إذا ساء الوضع.',
          en: 'The symptoms in this conversation stay on the illustrative general-practice path, with a return to emergency care if things worsen.',
        }

  const next: Localized = emergency
    ? {
        ar: 'توجّه الآن إلى الطوارئ، أو اطلب من مرافقك المساعدة إذا كنت غير قادر على المشي. لا تنتظر ورقة هذا النموذج، ولا تغيّر أدويتك بسببها.',
        en: 'Go to the emergency department now, or ask someone with you for help if you cannot walk. Do not wait for this prototype’s sheet, and do not change your medicines because of it.',
      }
    : urgency === 'soon'
      ? {
          ar: 'احجز أقرب زيارة متاحة في الجهة المقترحة. إذا زاد الألم أو ظهر ضيق تنفس أو تشوش أو نزيف، توجّه إلى الطوارئ. لا تغيّر جرعاتك بناءً على هذا العرض.',
          en: 'Book the earliest visit you can at the suggested service. If pain increases, or breathlessness, confusion, or bleeding appears, go to emergency care. Do not change your doses because of this demo.',
        }
      : {
          ar: 'يمكن بدء الزيارة في وقت مناسب. راجع الصيدلي إذا كان سؤالك عن دواء، وتوجّه إلى الطوارئ عند ظهور علامة خطر. هذا التوجيه لا يصف علاجًا.',
          en: 'You can start with a visit at a suitable time. Ask a pharmacist if your question is about a medicine, and go to emergency care if a danger sign appears. This guidance does not prescribe treatment.',
        }

  const summary = visibleQuestions(answers)
    .filter((question) => answers[question.id] !== undefined)
    .map((question) => ({
      label: question.summary,
      value: answerText(question, answers[question.id] ?? ''),
    }))

  return { track, urgency, department, tests, next, rationale, summary }
}

export function normalizeSpeech(value: string) {
  return value
    .toLowerCase()
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/\s+/g, ' ')
    .trim()
}

export function matchOption(text: string, options: Option[]) {
  const spoken = normalizeSpeech(text)
  return options.find((option) => {
    const bag = [option.label.ar, option.label.en, ...option.keywords]
    return bag.some((item) => {
      const key = normalizeSpeech(item)
      return key.length >= 3 && spoken.includes(key)
    })
  })
}
