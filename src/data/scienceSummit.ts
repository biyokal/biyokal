/** Bilim Zirvesi başvuru formu: sabitler, seçenekler ve doğrulama. */

export const GOOGLE_FORM_VIEW_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSckbizmuNFDsbZN18QFp9mWB1q3Z-ZmXe1s5aNYQ5PUk3YC_Q/viewform';

export const GOOGLE_FORM_RESPONSE_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSckbizmuNFDsbZN18QFp9mWB1q3Z-ZmXe1s5aNYQ5PUk3YC_Q/formResponse';

/** Google Forms alan kimlikleri; ApplicationData alanlarıyla birebir eşleşir. */
export const GOOGLE_FORM_ENTRY_IDS = {
  fullName: 'entry.25353870',
  school: 'entry.241563686',
  grade: 'entry.395490923',
  email: 'entry.87592351',
  phone: 'entry.1005731075',
  committee1: 'entry.780837564',
  committee2: 'entry.995226729',
  committee3: 'entry.324370136',
  motivation: 'entry.945675744',
  expectations: 'entry.1613502351',
  diet: 'entry.974748848',
  extra: 'entry.1340068389',
} as const;

export const SUMMIT_INFO = {
  formTitle: 'Kadıköy Anadolu Lisesi Bilim Zirvesi Başvuru Formu',
  dates: '17-18 Nisan 2027',
  venue: 'Kadıköy Anadolu Lisesi',
  organizer: 'BiyoKAL',
  email: 'biyoKAL1955@gmail.com',
};

export const GRADE_LEVELS = ['Hazırlık', '9.Sınıf', '10.Sınıf', '11.Sınıf'] as const;

/** Google Forms'taki seçeneklerle harfi harfine aynı kalmalı, yoksa Google gönderimi reddeder. */
export const COMMITTEES = [
  'Duygusal Haritalama ve Zihin Okuma(Tıp)',
  'Optogenetiğin Tedavilerde Kullanılması(Tıp)',
  'Kalp Krizi Sonrası Fibrosizin Önlenmesi ve Değerlendirilmesi(Tıp)',
  'Aşı ve Aşının İnsan Vücudundaki Etkileri(Tıp)',
  'Büyük Dil Modelleri ve İnsan Beynindeki Bilişsel Yük Devri(Bilişim)',
  'Genomik Verilerin Gizliliği ve Biyometrik Güvenlik(Bilişim)',
  'Bilgisayar Destekli İlaç Tasarımı ve Laboratuvar Gerçekliği(Bilişim)',
  'Programlanmış Mikroorganizmalar:Tasarım, Simülasyon ve Sorumlu Yönetim(Bilişim)',
] as const;

export const MIN_MOTIVATION_WORDS = 100;

export const EMPTY_APPLICATION = {
  fullName: '',
  school: '',
  grade: '',
  email: '',
  phone: '',
  committee1: '',
  committee2: '',
  committee3: '',
  motivation: '',
  expectations: '',
  diet: '',
  extra: '',
  website: '', // bot tuzağı: gerçek kullanıcı boş bırakır
};

export type ApplicationData = typeof EMPTY_APPLICATION;
export type ApplicationField = keyof ApplicationData;
export type ApplicationErrors = Partial<Record<ApplicationField, string>>;
export type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export const COMMITTEE_FIELDS = ['committee1', 'committee2', 'committee3'] as const;

/** Harf veya rakam içeren her parça bir kelime sayılır. */
export function countWords(text: string): number {
  return text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;
}

export function duplicateCommitteeErrors(v: ApplicationData): ApplicationErrors {
  const errors: ApplicationErrors = {};
  COMMITTEE_FIELDS.forEach((field, i) => {
    const earlier = COMMITTEE_FIELDS.slice(0, i).findIndex((f) => v[f] && v[f] === v[field]);
    if (earlier >= 0) {
      errors[field] = `Bu komiteyi ${earlier + 1}. tercihinizde seçtiniz. Lütfen farklı bir komite seçin.`;
    }
  });
  return errors;
}

export function validateApplication(v: ApplicationData): ApplicationErrors {
  const errors: ApplicationErrors = {};
  const required: ApplicationField[] = [
    'fullName', 'school', 'grade', 'email', 'phone',
    ...COMMITTEE_FIELDS, 'motivation', 'expectations',
  ];
  required.forEach((f) => {
    if (!v[f].trim()) errors[f] = 'Bu alan zorunlu.';
  });

  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) {
    errors.email = 'Geçerli bir e-posta adresi yazın (ör. ad@ornek.com).';
  }
  const digits = v.phone.replace(/\D/g, '');
  if (!errors.phone && !/^(90|0)?5\d{9}$/.test(digits)) {
    errors.phone = 'Cep telefonunuzu 0555 123 45 67 biçiminde yazın.';
  }
  const words = countWords(v.motivation);
  if (!errors.motivation && words < MIN_MOTIVATION_WORDS) {
    errors.motivation = `En az ${MIN_MOTIVATION_WORDS} kelime gerekli. ${MIN_MOTIVATION_WORDS - words} kelime daha yazın.`;
  }
  return { ...errors, ...duplicateCommitteeErrors(v) };
}
