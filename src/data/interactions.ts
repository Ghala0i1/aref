export type Severity = 'high' | 'moderate' | 'low' | 'none'

export interface Interaction {
  pair: [string, string]
  severity: Exclude<Severity, 'none'>
  reason: { ar: string; en: string }
}

const catalog: Interaction[] = [
  {
    pair: ['warfarin', 'aspirin'],
    severity: 'high',
    reason: {
      ar: 'في بيانات العرض، جمع الوارفارين مع الأسبرين يرفع خطر النزيف. هذا تنبيه توضيحي وليس تقييمًا لوصفتك.',
      en: 'In the demo data, warfarin with aspirin is flagged for a higher bleeding risk. This is an illustrative alert, not an assessment of your prescription.',
    },
  },
  {
    pair: ['warfarin', 'ibuprofen'],
    severity: 'high',
    reason: {
      ar: 'مسكن الأيبوبروفين مع الوارفارين يظهر في العينة كاجتماع يزيد خطر النزف المعدي.',
      en: 'Ibuprofen with warfarin is shown in the sample as a combination that increases the risk of stomach bleeding.',
    },
  },
  {
    pair: ['aspirin', 'ibuprofen'],
    severity: 'moderate',
    reason: {
      ar: 'العينة تنبّه إلى أن الأيبوبروفين قد يقلل فائدة الأسبرين منخفض العيار ويزيد تهيج المعدة.',
      en: 'The sample flags that ibuprofen may reduce the benefit of low-dose aspirin and add stomach irritation.',
    },
  },
  {
    pair: ['warfarin', 'augmentin'],
    severity: 'moderate',
    reason: {
      ar: 'بعض المضادات، ومنها هذه العينة، قد تغيّر نتيجة سيولة الدم لدى من يستخدم الوارفارين.',
      en: 'Some antibiotics, including this sample, may change clotting-test results for a person taking warfarin.',
    },
  },
  {
    pair: ['warfarin', 'paracetamol'],
    severity: 'low',
    reason: {
      ar: 'الباراسيتامول بالجرعات العالية المتكررة ذُكر في العينة كملاحظة قد تؤثر على السيولة. الجرعة العادية القصيرة أقل إثارة للانتباه.',
      en: 'Repeated high doses of paracetamol are noted in the sample as something that may affect clotting. A short ordinary dose draws less attention.',
    },
  },
  {
    pair: ['ibuprofen', 'bisoprolol'],
    severity: 'moderate',
    reason: {
      ar: 'مسكنات هذه المجموعة قد تقلل أثر أدوية الضغط مثل البيسوبرولول إذا استُخدمت باستمرار.',
      en: 'Painkillers in this group may reduce the effect of blood-pressure medicines such as bisoprolol when used regularly.',
    },
  },
  {
    pair: ['ibuprofen', 'amlodipine'],
    severity: 'moderate',
    reason: {
      ar: 'الاستخدام المنتظم للأيبوبروفين في العينة قد يجعل التحكم في الضغط أصعب مع الأملوديبين.',
      en: 'Regular ibuprofen in the sample may make blood pressure harder to control alongside amlodipine.',
    },
  },
  {
    pair: ['ibuprofen', 'metformin'],
    severity: 'moderate',
    reason: {
      ar: 'المسكن قد يؤثر على الكلى، وهذا مهم لمن يستخدم الميتفورمين. التنبيه يدعو لمراجعة الصيدلي لا لإيقاف دواء.',
      en: 'The painkiller may affect the kidneys, which matters for someone taking metformin. The alert asks for a pharmacist, not for stopping a medicine.',
    },
  },
  {
    pair: ['warfarin', 'cataflam'],
    severity: 'high',
    reason: {
      ar: 'ديكلوفيناك كتافلام مع الوارفارين في العينة يرفع خطر النزف المعدي.',
      en: 'Diclofenac in Cataflam with warfarin is flagged in the sample for a higher risk of stomach bleeding.',
    },
  },
  {
    pair: ['warfarin', 'voltaren'],
    severity: 'high',
    reason: {
      ar: 'فولتارين مع الوارفارين تنبيه مرتفع في بيانات العرض بسبب النزف.',
      en: 'Voltaren with warfarin is a high sample alert because of bleeding.',
    },
  },
  {
    pair: ['warfarin', 'naproxen'],
    severity: 'high',
    reason: {
      ar: 'النابروكسين مع الوارفارين يزيد خطر النزف في هذه العينة.',
      en: 'Naproxen with warfarin raises the bleeding flag in this sample.',
    },
  },
  {
    pair: ['warfarin', 'flagyl'],
    severity: 'high',
    reason: {
      ar: 'الميترونيدازول قد يرفع أثر الوارفارين. العينة تطلب مراجعة عاجلة لا إيقافًا من عندك.',
      en: 'Metronidazole may increase the effect of warfarin. The sample asks for a prompt review, not for you to stop it yourself.',
    },
  },
  {
    pair: ['warfarin', 'ciprobay'],
    severity: 'high',
    reason: {
      ar: 'سيبروفلوكساسين مع الوارفارين قد يغيّر السيولة بشكل ملحوظ في السيناريو التوضيحي.',
      en: 'Ciprofloxacin with warfarin may change clotting noticeably in this illustrative scenario.',
    },
  },
  {
    pair: ['warfarin', 'klacid'],
    severity: 'high',
    reason: {
      ar: 'كلاريثروميسين مع الوارفارين تنبيه مرتفع داخل بيانات العرض.',
      en: 'Clarithromycin with warfarin is a high alert inside the demo data.',
    },
  },
  {
    pair: ['xarelto', 'ibuprofen'],
    severity: 'high',
    reason: {
      ar: 'مسكن الالتهاب مع ريفاروكسابان يرفع خطر النزف. لا تجمعهما من هذه النتيجة.',
      en: 'An anti-inflammatory painkiller with rivaroxaban raises bleeding risk. Do not combine them from this result.',
    },
  },
  {
    pair: ['xarelto', 'aspirin'],
    severity: 'high',
    reason: {
      ar: 'الأسبرين مع زاريلتو قد يكون خطرًا إذا لم يكن بوصفة واضحة. راجع الصيدلي قبل الجمع.',
      en: 'Aspirin with Xarelto can be unsafe unless a clear prescription says otherwise. Ask a pharmacist before combining them.',
    },
  },
  {
    pair: ['eliquis', 'ibuprofen'],
    severity: 'high',
    reason: {
      ar: 'الأيبوبروفين مع أبيكسابان يظهر كاجتماع يزيد النزف.',
      en: 'Ibuprofen with apixaban is shown as a combination that increases bleeding.',
    },
  },
  {
    pair: ['plavix', 'ibuprofen'],
    severity: 'high',
    reason: {
      ar: 'كلوبيدوجريل مع الأيبوبروفين يزيد خطر نزيف المعدة في العينة.',
      en: 'Clopidogrel with ibuprofen increases the sample flag for stomach bleeding.',
    },
  },
  {
    pair: ['plavix', 'aspirin'],
    severity: 'moderate',
    reason: {
      ar: 'الجمع قد يكون مقصودًا بعد قسطرة. لا توقفه. إذا لم تعرفه فراجع الصيدلي.',
      en: 'The combination may be intentional after a stent. Do not stop it. If you do not recognise it, ask a pharmacist.',
    },
  },
  {
    pair: ['clexane', 'ibuprofen'],
    severity: 'high',
    reason: {
      ar: 'الحقن المميع مع مسكن الالتهاب يرفع النزف. اسأل قبل أي مسكن.',
      en: 'The anticoagulant injection with an anti-inflammatory painkiller raises bleeding. Ask before any painkiller.',
    },
  },
  {
    pair: ['klacid', 'atorvastatin'],
    severity: 'high',
    reason: {
      ar: 'كلاريثروميسين يرفع تركيز أتورفاستاتين وقد يؤذي العضلات. لا تبدأ المضاد من الموقع.',
      en: 'Clarithromycin raises atorvastatin levels and can injure muscle. Do not start the antibiotic from this site.',
    },
  },
  {
    pair: ['klacid', 'zocor'],
    severity: 'high',
    reason: {
      ar: 'كلاريثروميسين مع سيمفاستاتين من التداخلات المعروفة في العينة. ألم العضلات يُراجع فورًا.',
      en: 'Clarithromycin with simvastatin is a known interaction in the sample. Muscle pain should be reviewed at once.',
    },
  },
  {
    pair: ['diflucan', 'atorvastatin'],
    severity: 'moderate',
    reason: {
      ar: 'فلوكونازول قد يرفع أثر دواء الكوليسترول. راجع الصيدلي إذا اجتمعا.',
      en: 'Fluconazole may increase the effect of the cholesterol medicine. Ask a pharmacist if they are together.',
    },
  },
  {
    pair: ['aldactone', 'tritace'],
    severity: 'moderate',
    reason: {
      ar: 'سبيرونولاكتون مع راميبريل قد يرفع البوتاسيوم. الجمع أحيانًا مقصود، والمتابعة بالتحليل.',
      en: 'Spironolactone with ramipril may raise potassium. The pair is sometimes intentional, and a blood test follows it.',
    },
  },
  {
    pair: ['ibuprofen', 'cozaar'],
    severity: 'moderate',
    reason: {
      ar: 'الاستخدام المنتظم للأيبوبروفين قد يضعف سيطرة اللوسارتان على الضغط ويؤثر على الكلى.',
      en: 'Regular ibuprofen may weaken losartan’s control of blood pressure and affect the kidneys.',
    },
  },
  {
    pair: ['ibuprofen', 'zestril'],
    severity: 'moderate',
    reason: {
      ar: 'مسكن الالتهاب مع ليزينوبريل ملاحظة كلوية وضغطية في بيانات العرض.',
      en: 'An anti-inflammatory painkiller with lisinopril is a kidney and blood-pressure note in the demo data.',
    },
  },
  {
    pair: ['prednisolone', 'ibuprofen'],
    severity: 'moderate',
    reason: {
      ar: 'الكورتيزون مع مسكن الالتهاب يزيد حرقة المعدة والنزف.',
      en: 'A steroid with an anti-inflammatory painkiller adds heartburn and bleeding risk.',
    },
  },
  {
    pair: ['viagra', 'isordil'],
    severity: 'high',
    reason: {
      ar: 'السيلدينافيل مع النترات قد يهبط الضغط بشدة. لا يجتمعان. ألم الصدر أو الإغماء يعني الطوارئ.',
      en: 'Sildenafil with a nitrate can drop blood pressure sharply. They must not be taken together. Chest pain or fainting means emergency care.',
    },
  },
  {
    pair: ['salbutamol', 'bisoprolol'],
    severity: 'moderate',
    reason: {
      ar: 'البيسوبرولول قد يعاكس مفعول بخاخ السالبوتامول عند بعض مرضى الربو في السيناريو التوضيحي.',
      en: 'Bisoprolol may oppose the effect of a salbutamol inhaler for some people with asthma in this illustrative scenario.',
    },
  },
]

const noneReason = {
  ar: 'لا يوجد تعارض مسجّل بين هذين الدواءين في مجموعة البيانات التجريبية. هذا لا يعني أن الجمع آمن.',
  en: 'No interaction between these two medicines is recorded in the demo dataset. That does not mean the combination is safe.',
}

const advice: Record<Severity, { ar: string; en: string }> = {
  high: {
    ar: 'لا تعتمد على هذه النتيجة. اطلب مراجعة عاجلة من الصيدلي أو الطبيب، وتوجّه إلى الطوارئ إذا ظهر نزيف أو ضيق تنفس.',
    en: 'Do not rely on this result. Ask a pharmacist or doctor promptly, and go to emergency care if bleeding or breathlessness appears.',
  },
  moderate: {
    ar: 'لا تغيّر علاجك بناءً على هذا العرض. راجع الصيدلي قبل الجمع بين الدواءين.',
    en: 'Do not change your treatment because of this demo. Ask a pharmacist before combining the two medicines.',
  },
  low: {
    ar: 'التنبيه منخفض داخل بيانات العرض فقط. راجعه مع الصيدلي إذا كان الدواء جديدًا عليك.',
    en: 'The alert is low and exists only inside the demo data. Review it with a pharmacist if the medicine is new to you.',
  },
  none: {
    ar: 'راجع الصيدلي قبل الجمع بينهما. غياب التنبيه هنا ليس شهادة أمان.',
    en: 'Ask a pharmacist before combining them. The absence of an alert here is not a safety certificate.',
  },
}

export interface InteractionResult {
  a: string
  b: string
  severity: Severity
  reason: { ar: string; en: string }
  recommendation: { ar: string; en: string }
}

function samePair(left: string, right: string, pair: [string, string]) {
  return (left === pair[0] && right === pair[1]) || (left === pair[1] && right === pair[0])
}

export function checkInteractions(ids: string[]): InteractionResult[] {
  const unique = [...new Set(ids)]
  const results: InteractionResult[] = []
  for (let i = 0; i < unique.length; i += 1) {
    for (let j = i + 1; j < unique.length; j += 1) {
      const a = unique[i]
      const b = unique[j]
      if (!a || !b) continue
      const found = catalog.find((item) => samePair(a, b, item.pair))
      if (found) {
        results.push({
          a,
          b,
          severity: found.severity,
          reason: found.reason,
          recommendation: advice[found.severity],
        })
      } else {
        results.push({
          a,
          b,
          severity: 'none',
          reason: noneReason,
          recommendation: advice.none,
        })
      }
    }
  }
  const rank: Record<Severity, number> = { high: 0, moderate: 1, low: 2, none: 3 }
  return results.sort((left, right) => rank[left.severity] - rank[right.severity])
}
