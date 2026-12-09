import type { Localized } from './medications.ts'

export type PlaceKind = 'hospital' | 'center'

export interface Place {
  id: string
  kind: PlaceKind
  name: Localized
  district: Localized
  mapsQuery: string
}

export interface DemoDoctor {
  id: string
  name: Localized
}

function hospital(id: string, ar: string, en: string, districtAr: string, districtEn: string, mapsQuery: string): Place {
  return {
    id,
    kind: 'hospital',
    name: { ar, en },
    district: { ar: districtAr, en: districtEn },
    mapsQuery,
  }
}

function center(id: string, ar: string, en: string): Place {
  return {
    id: `phc-${id}`,
    kind: 'center',
    name: { ar: `مركز صحي ${ar}`, en: `${en} Primary Health Center` },
    district: { ar, en },
    mapsQuery: `مركز صحي ${ar} الرياض`,
  }
}

const hospitals: Place[] = [
  hospital('ksmc', 'مدينة الملك سعود الطبية', 'King Saud Medical City', 'الشميسي', 'Al Shumaisi', 'King Saud Medical City Riyadh'),
  hospital('kfmc', 'مدينة الملك فهد الطبية', 'King Fahad Medical City', 'السليمانية', 'Al Sulimaniyah', 'King Fahad Medical City Riyadh'),
  hospital('kfshrc', 'مستشفى الملك فيصل التخصصي ومركز الأبحاث', 'King Faisal Specialist Hospital and Research Centre', 'السليمانية', 'Al Sulimaniyah', 'King Faisal Specialist Hospital Riyadh'),
  hospital('kkuh', 'مستشفى الملك خالد الجامعي', 'King Khalid University Hospital', 'جامعة الملك سعود', 'King Saud University', 'King Khalid University Hospital Riyadh'),
  hospital('kamc', 'مدينة الملك عبدالعزيز الطبية', 'King Abdulaziz Medical City', 'الحرس الوطني', 'National Guard', 'King Abdulaziz Medical City Riyadh'),
  hospital('psmmc', 'مدينة الأمير سلطان الطبية العسكرية', 'Prince Sultan Military Medical City', 'السليمانية', 'Al Sulimaniyah', 'Prince Sultan Military Medical City Riyadh'),
  hospital('sfh', 'مستشفى قوى الأمن', 'Security Forces Hospital', 'الملز', 'Al Malaz', 'Security Forces Hospital Riyadh'),
  hospital('kaauh', 'مستشفى الملك عبدالله بن عبدالعزيز الجامعي', 'King Abdullah bin Abdulaziz University Hospital', 'المطار', 'Airport Road', 'King Abdullah bin Abdulaziz University Hospital Riyadh'),
  hospital('iman', 'مستشفى الإيمان العام', 'Al Iman General Hospital', 'المنصورية', 'Al Mansurah', 'Al Iman General Hospital Riyadh'),
  hospital('ksh', 'مستشفى الملك سلمان', 'King Salman Hospital', 'الرياض', 'Riyadh', 'King Salman Hospital Riyadh'),
  hospital('pmah', 'مستشفى الأمير محمد بن عبدالعزيز', 'Prince Mohammed bin Abdulaziz Hospital', 'الرياض', 'Riyadh', 'Prince Mohammed bin Abdulaziz Hospital Riyadh'),
  hospital('yamamah', 'مستشفى اليمامة', 'Al Yamamah Hospital', 'جنوب الرياض', 'South Riyadh', 'Al Yamamah Hospital Riyadh'),
  hospital('mch', 'مستشفى الولادة والأطفال بالشميسي', 'Maternity and Children Hospital', 'الشميسي', 'Al Shumaisi', 'Maternity and Children Hospital Al Shumaisi Riyadh'),
  hospital('kkesh', 'مستشفى الملك خالد التخصصي للعيون', 'King Khalid Eye Specialist Hospital', 'أم الحمام', 'Umm Al Hamam', 'King Khalid Eye Specialist Hospital Riyadh'),
  hospital('eradah', 'مجمع إرادة والصحة النفسية', 'Eradah and Mental Health Complex', 'الرياض', 'Riyadh', 'Eradah Mental Health Complex Riyadh'),
  hospital('diriyah-h', 'مستشفى الدرعية', 'Diriyah Hospital', 'الدرعية', 'Diriyah', 'Diriyah Hospital Riyadh'),
  hospital('iaf', 'مستشفى الإمام عبدالرحمن الفيصل', 'Imam Abdulrahman Alfaisal Hospital', 'جنوب الرياض', 'South Riyadh', 'Imam Abdulrahman Alfaisal Hospital Riyadh'),
  hospital('habib-olaya', 'مستشفى الدكتور سليمان الحبيب العليا', 'Dr. Sulaiman Al Habib Hospital, Olaya', 'العليا', 'Olaya', 'Dr Sulaiman Al Habib Hospital Olaya Riyadh'),
  hospital('habib-rayan', 'مستشفى الدكتور سليمان الحبيب الريان', 'Dr. Sulaiman Al Habib Hospital, Al Rayan', 'الريان', 'Al Rayan', 'Dr Sulaiman Al Habib Hospital Al Rayan Riyadh'),
  hospital('habib-swedi', 'مستشفى الدكتور سليمان الحبيب السويدي', 'Dr. Sulaiman Al Habib Hospital, Al Suwaidi', 'السويدي', 'Al Suwaidi', 'Dr Sulaiman Al Habib Hospital Al Suwaidi Riyadh'),
  hospital('habib-tak', 'مستشفى الدكتور سليمان الحبيب التخصصي', 'Dr. Sulaiman Al Habib Hospital, Al Takhassusi', 'التخصصي', 'Al Takhassusi', 'Dr Sulaiman Al Habib Hospital Al Takhassusi Riyadh'),
  hospital('dallah-nakheel', 'مستشفى دله النخيل', 'Dallah Hospital, Al Nakheel', 'النخيل', 'Al Nakheel', 'Dallah Hospital Al Nakheel Riyadh'),
  hospital('dallah-namar', 'مستشفى دله نمار', 'Dallah Hospital, Namar', 'نمار', 'Namar', 'Dallah Hospital Namar Riyadh'),
  hospital('kingdom', 'مستشفى المملكة', 'Kingdom Hospital', 'العليا', 'Olaya', 'Kingdom Hospital Riyadh'),
  hospital('sgh', 'المستشفى السعودي الألماني', 'Saudi German Hospital', 'الرياض', 'Riyadh', 'Saudi German Hospital Riyadh'),
  hospital('hammadi-swedi', 'مستشفى الحمادي السويدي', 'Al Hammadi Hospital, Al Suwaidi', 'السويدي', 'Al Suwaidi', 'Al Hammadi Hospital Al Suwaidi Riyadh'),
  hospital('hammadi-nuzha', 'مستشفى الحمادي النزهة', 'Al Hammadi Hospital, Al Nuzha', 'النزهة', 'Al Nuzha', 'Al Hammadi Hospital Al Nuzha Riyadh'),
  hospital('mouwasat', 'مستشفى المواساة', 'Mouwasat Hospital', 'الرياض', 'Riyadh', 'Mouwasat Hospital Riyadh'),
  hospital('smc', 'المستشفى التخصصي', 'Specialized Medical Center Hospital', 'السفارات', 'Al Safarat', 'Specialized Medical Center Hospital Riyadh'),
  hospital('riyadh-care', 'مستشفى الرياض كير', 'Riyadh Care Hospital', 'الرياض', 'Riyadh', 'Riyadh Care Hospital'),
  hospital('osrah', 'مستشفى الأسرة العالمي', 'Al Osrah International Hospital', 'الرياض', 'Riyadh', 'Al Osrah International Hospital Riyadh'),
  hospital('aster', 'مستشفى أستر سند', 'Aster Sanad Hospital', 'الرياض', 'Riyadh', 'Aster Sanad Hospital Riyadh'),
  hospital('mishari', 'مستشفى الدكتور عبدالرحمن المشاري', 'Dr. Abdulrahman Al Mishari Hospital', 'الرياض', 'Riyadh', 'Dr Abdulrahman Al Mishari Hospital Riyadh'),
  hospital('jazeera', 'مستشفى الجزيرة', 'Al Jazeera Hospital', 'الرياض', 'Riyadh', 'Al Jazeera Hospital Riyadh'),
  hospital('obeid', 'مستشفى العبيد التخصصي', 'Al Obeid Specialized Hospital', 'الرياض', 'Riyadh', 'Al Obeid Specialized Hospital Riyadh'),
  hospital('ahli', 'المستشفى الأهلي', 'Al Ahli Hospital', 'الرياض', 'Riyadh', 'Al Ahli Hospital Riyadh'),
]

const districts: [string, string, string][] = [
  ['olaya', 'العليا', 'Olaya'],
  ['malaz', 'الملز', 'Al Malaz'],
  ['sulimaniyah', 'السليمانية', 'Al Sulimaniyah'],
  ['woroud', 'الورود', 'Al Woroud'],
  ['naseem', 'النسيم', 'Al Naseem'],
  ['rawdah', 'الروضة', 'Al Rawdah'],
  ['rabwah', 'الربوة', 'Al Rabwah'],
  ['shifa', 'الشفا', 'Al Shifa'],
  ['aziziyah', 'العزيزية', 'Al Aziziyah'],
  ['batha', 'البطحاء', 'Al Batha'],
  ['manfouhah', 'منفوحة', 'Manfouhah'],
  ['uraija', 'العريجاء', 'Al Uraija'],
  ['suwaidi', 'السويدي', 'Al Suwaidi'],
  ['namar', 'نمار', 'Namar'],
  ['laban', 'ظهرة لبن', 'Dhahrat Laban'],
  ['tuwaiq', 'طويق', 'Tuwaiq'],
  ['yarmouk', 'اليرموك', 'Al Yarmouk'],
  ['ishbiliyah', 'إشبيلية', 'Ishbiliyah'],
  ['qurtubah', 'قرطبة', 'Qurtubah'],
  ['hamra', 'الحمراء', 'Al Hamra'],
  ['sahafah', 'الصحافة', 'Al Sahafah'],
  ['hittin', 'حطين', 'Hittin'],
  ['malqa', 'الملقا', 'Al Malqa'],
  ['yasmin', 'الياسمين', 'Al Yasmin'],
  ['narjis', 'النرجس', 'Al Narjis'],
  ['arid', 'العارض', 'Al Arid'],
  ['qairawan', 'القيروان', 'Al Qairawan'],
  ['munsiyah', 'المونسية', 'Al Munsiyah'],
  ['rimal', 'الرمال', 'Al Rimal'],
  ['sulay', 'السلي', 'Al Sulay'],
  ['shumaisi', 'الشميسي', 'Al Shumaisi'],
  ['deerah', 'الديرة', 'Al Deerah'],
  ['oud', 'العود', 'Al Oud'],
  ['mursalat', 'المرسلات', 'Al Mursalat'],
  ['badiah', 'البديعة', 'Al Badiah'],
  ['awali', 'العوالي', 'Al Awali'],
  ['baida', 'الدار البيضاء', 'Al Dar Al Baida'],
  ['mansourah', 'المنصورة', 'Al Mansourah'],
  ['salam', 'السلام', 'Al Salam'],
  ['rawabi', 'الروابي', 'Al Rawabi'],
  ['nahdah', 'النهضة', 'Al Nahdah'],
  ['khaleej', 'الخليج', 'Al Khaleej'],
  ['ghirnatah', 'غرناطة', 'Ghirnatah'],
  ['muruj', 'المروج', 'Al Muruj'],
  ['muhammadiyah', 'المحمدية', 'Al Muhammadiyah'],
  ['wadi', 'الوادي', 'Al Wadi'],
  ['rabie', 'الربيع', 'Al Rabie'],
  ['maseef', 'المصيف', 'Al Maseef'],
  ['taawun', 'التعاون', 'Al Taawun'],
  ['safarat', 'السفارات', 'Al Safarat'],
  ['diriyah', 'الدرعية', 'Diriyah'],
  ['irqah', 'عرقة', 'Irqah'],
  ['khalidiyah', 'الخالدية', 'Al Khalidiyah'],
  ['faisaliyah', 'الفيصلية', 'Al Faisaliyah'],
  ['murabba', 'المربع', 'Al Murabba'],
  ['janadriyah', 'الجنادرية', 'Al Janadriyah'],
  ['muaizilah', 'المعيزيلة', 'Al Muaizilah'],
  ['shubra', 'شبرا', 'Shubra'],
  ['zahra', 'الزهراء', 'Al Zahra'],
  ['nuzha', 'النزهة', 'Al Nuzha'],
  ['nada', 'الندى', 'Al Nada'],
  ['ghadeer', 'الغدير', 'Al Ghadeer'],
  ['nakheel', 'النخيل', 'Al Nakheel'],
  ['hazm', 'الحزم', 'Al Hazm'],
  ['dirab', 'ديراب', 'Dirab'],
  ['nuzha-east', 'النسيم الشرقي', 'East Naseem'],
  ['uraija-west', 'العريجاء الغربي', 'West Uraija'],
  ['suwaidi-west', 'السويدي الغربي', 'West Suwaidi'],
  ['king-fahd', 'الملك فهد', 'King Fahd'],
  ['khaleej-west', 'الخليج الغربي', 'West Khaleej'],
]

export const places: Place[] = [...hospitals, ...districts.map(([id, ar, en]) => center(id, ar, en))]

const pool: DemoDoctor[] = [
  { id: 'fahad-otaibi', name: { ar: 'د. فهد العتيبي', en: 'Dr. Fahad Al-Otaibi' } },
  { id: 'noura-sudairi', name: { ar: 'د. نورة السديري', en: 'Dr. Noura Al-Sudairi' } },
  { id: 'sultan-dosari', name: { ar: 'د. سلطان الدوسري', en: 'Dr. Sultan Al-Dosari' } },
  { id: 'mona-otaibi', name: { ar: 'د. منى العتيبي', en: 'Dr. Mona Al-Otaibi' } },
  { id: 'nasser-qahtani', name: { ar: 'د. ناصر القحطاني', en: 'Dr. Nasser Al-Qahtani' } },
  { id: 'haifa-dosari', name: { ar: 'د. هيفاء الدوسري', en: 'Dr. Haifa Al-Dosari' } },
  { id: 'abdulaziz-shammari', name: { ar: 'د. عبدالعزيز الشمري', en: 'Dr. Abdulaziz Al-Shammari' } },
  { id: 'reem-qahtani', name: { ar: 'د. ريم القحطاني', en: 'Dr. Reem Al-Qahtani' } },
  { id: 'majed-harbi', name: { ar: 'د. ماجد الحربي', en: 'Dr. Majed Al-Harbi' } },
  { id: 'lama-shammari', name: { ar: 'د. لمى الشمري', en: 'Dr. Lama Al-Shammari' } },
  { id: 'turki-subai', name: { ar: 'د. تركي السبيعي', en: 'Dr. Turki Al-Subaie' } },
  { id: 'jawaher-harbi', name: { ar: 'د. جواهر الحربي', en: 'Dr. Jawaher Al-Harbi' } },
  { id: 'badr-mutairi', name: { ar: 'د. بدر المطيري', en: 'Dr. Badr Al-Mutairi' } },
  { id: 'sara-mutairi', name: { ar: 'د. سارة المطيري', en: 'Dr. Sara Al-Mutairi' } },
  { id: 'saad-ghamdi', name: { ar: 'د. سعد الغامدي', en: 'Dr. Saad Al-Ghamdi' } },
  { id: 'dana-subai', name: { ar: 'د. دانة السبيعي', en: 'Dr. Dana Al-Subaie' } },
  { id: 'waleed-zahrani', name: { ar: 'د. وليد الزهراني', en: 'Dr. Waleed Al-Zahrani' } },
  { id: 'faisal-anzi', name: { ar: 'د. فيصل العنزي', en: 'Dr. Faisal Al-Anzi' } },
]

export function findPlace(id: string | null) {
  if (!id) return null
  return places.find((place) => place.id === id) ?? null
}

export function doctorsFor(placeId: string) {
  let state = [...placeId].reduce((sum, char) => Math.imul(sum ^ char.charCodeAt(0), 16777619), 2166136261) >>> 0
  const chosen: DemoDoctor[] = []
  const used = new Set<number>()
  while (chosen.length < 3) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    const index = state % pool.length
    if (used.has(index)) continue
    used.add(index)
    const doctor = pool[index]
    if (doctor) chosen.push(doctor)
  }
  return chosen
}

export function findDoctor(placeId: string | null, doctorId: string | null) {
  if (!placeId || !doctorId) return null
  return doctorsFor(placeId).find((doctor) => doctor.id === doctorId) ?? null
}

export function mapsUrl(place: Place) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapsQuery)}`
}
