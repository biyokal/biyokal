import { ChangeEvent, FormEvent, ReactNode, useState } from 'react';
import { ArrowUpRight, CalendarDays, CheckCircle2, Mail, MapPin } from 'lucide-react';
import {
  ApplicationData,
  ApplicationErrors,
  ApplicationField,
  COMMITTEES,
  COMMITTEE_FIELDS,
  EMPTY_APPLICATION,
  GRADE_LEVELS,
  MIN_MOTIVATION_WORDS,
  GOOGLE_FORM_ENTRY_IDS,
  GOOGLE_FORM_RESPONSE_URL,
  SUMMIT_INFO,
  SubmitStatus,
  countWords,
  duplicateCommitteeErrors,
  validateApplication,
} from '../data/scienceSummit';
import { getLocalizedData } from '../data/translations';
import { useLanguage } from '../i18n/LanguageContext';

interface FieldProps {
  id: ApplicationField;
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}

function Field({ id, label, required, error, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-semibold text-[#EAF0EA] mb-2">
        {label}
        {required && <span className="text-[#e58c99]" aria-hidden="true"> *</span>}
      </label>
      {children}
      <FieldError id={id} error={error} />
    </div>
  );
}

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={`${id}-error`} role="alert" className="mt-2 text-sm text-[#f0a7b1]">
      {error}
    </p>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="py-9 first:pt-0 border-b border-[#C7D6C9]/14 space-y-6">
      <h2 className="type-h3 text-[#EAF0EA]">{title}</h2>
      {children}
    </section>
  );
}

export function ApplicationPage() {
  const { lang } = useLanguage();
  const data = getLocalizedData(lang);
  const t = data.ui.basvuru;

  const [values, setValues] = useState<ApplicationData>(EMPTY_APPLICATION);
  const [errors, setErrors] = useState<ApplicationErrors>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');

  const words = countWords(values.motivation);
  const enough = words >= MIN_MOTIVATION_WORDS;
  const duplicates = duplicateCommitteeErrors(values);

  const onChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const name = e.target.name as ApplicationField;
    const value = e.target.value;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
    if (status !== 'submitting') setStatus('idle');
  };

  const bind = (id: ApplicationField, required = true) => ({
    id,
    name: id,
    value: values[id],
    onChange,
    required,
    'aria-invalid': errors[id] ? true : undefined,
    'aria-describedby': errors[id] ? `${id}-error` : undefined,
    className: 'form-field',
  });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'submitting') return;

    const found = validateApplication(values);
    setErrors(found);
    const first = Object.keys(EMPTY_APPLICATION).find((k) => found[k as ApplicationField]);
    if (first) {
      const el = document.getElementById(first === 'grade' ? 'grade-0' : first);
      el?.focus({ preventScroll: true });
      el?.scrollIntoView({ block: 'center' });
      return;
    }

    setStatus('submitting');
    try {
      // Google Forms'un kendi formResponse uç noktasına gerçek bir HTML formu
      // gönderiyoruz. Böylece fetch/no-cors kaynaklı opaque response ve CORS
      // davranışlarına bağlı kalmadan tarayıcı standart form POST'u yapar.
      // Yanıtı cross-origin olduğu için okuyamayız; kayıt Google Forms yanıt
      // tablosundan doğrulanmalıdır.
      const targetName = `google-form-submit-${Date.now()}`;
      const iframe = document.createElement('iframe');
      iframe.name = targetName;
      iframe.title = 'Google Forms gönderim hedefi';
      iframe.tabIndex = -1;
      iframe.setAttribute('aria-hidden', 'true');
      iframe.style.position = 'absolute';
      iframe.style.width = '1px';
      iframe.style.height = '1px';
      iframe.style.opacity = '0';
      iframe.style.pointerEvents = 'none';

      const postForm = document.createElement('form');
      postForm.method = 'POST';
      postForm.action = GOOGLE_FORM_RESPONSE_URL;
      postForm.enctype = 'application/x-www-form-urlencoded';
      postForm.acceptCharset = 'UTF-8';
      postForm.target = targetName;
      postForm.style.display = 'none';

      (Object.entries(GOOGLE_FORM_ENTRY_IDS) as [
        keyof typeof GOOGLE_FORM_ENTRY_IDS,
        string,
      ][]).forEach(([field, entryId]) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = entryId;
        input.value = values[field].trim();
        postForm.appendChild(input);
      });

      document.body.append(iframe, postForm);
      postForm.submit();
      postForm.remove();

      // Form alanlarını otomatik temizlemiyoruz: Google'ın kaydı reddetmesi
      // ihtimaline karşı kullanıcı verileri kaybolmasın.
      window.setTimeout(() => iframe.remove(), 60_000);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const facts = [
    { icon: CalendarDays, text: SUMMIT_INFO.dates },
    { icon: MapPin, text: SUMMIT_INFO.venue },
  ];

  return (
    <div className="page-enter bg-[#0F2A1D] pt-28 sm:pt-32 lg:pt-36 pb-20 md:pb-28">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <header className="max-w-4xl pb-14 border-b border-[#C7D6C9]/14">
          <p className="type-label text-[#8FA893] mb-4 inline-flex items-center gap-2.5">
            <span className="w-6 h-px bg-[#9E2A3C]" />
            {t.eyebrow}
          </p>
          <h1 lang="tr" className="type-hero text-[#EAF0EA]">{SUMMIT_INFO.formTitle}</h1>
          {t.formLanguageNote && (
            <p className="type-body-lg text-[#B2C3B5] mt-6">{t.formLanguageNote}</p>
          )}
        </header>

        <div lang="tr" className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-10 md:mt-14 items-start">
          <aside className="lg:col-span-4 lg:sticky lg:top-28 rounded-[24px] border border-[#C7D6C9]/15 bg-[#163828] p-8">
            <p className="font-serif-editorial text-4xl text-[#EAF0EA]">{SUMMIT_INFO.organizer}</p>
            <ul className="mt-6 space-y-3 text-[#C7D6C9]">
              {facts.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3">
                  <Icon className="w-4 h-4 text-[#e58c99]" aria-hidden="true" />
                  {text}
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-6 border-t border-[#C7D6C9]/14 text-sm text-[#B2C3B5]">
              <p>Daha fazla bilgi için aşağıdaki mail adresinden ulaşabilirsiniz.</p>
              <a
                href={`mailto:${SUMMIT_INFO.email}`}
                data-cursor="link"
                className="mt-2 inline-flex items-center gap-2 text-[#EAF0EA] underline underline-offset-4 break-all"
              >
                <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                {SUMMIT_INFO.email}
              </a>
            </div>
          </aside>

          <form
            noValidate
            onSubmit={onSubmit}
            className="lg:col-span-8 rounded-[24px] border border-[#C7D6C9]/15 bg-[#163828]/55 p-6 sm:p-10"
          >
            <p className="text-sm text-[#B2C3B5] mb-8">
              <span className="text-[#e58c99]">*</span> Zorunlu soruyu belirtir
            </p>

            <fieldset disabled={status === 'submitting'} className="min-w-0">
              <Section title="Katılımcı bilgileri">
                <Field id="fullName" label="Katılımcının adı-soyadı" required error={errors.fullName}>
                  <input type="text" autoComplete="name" maxLength={120} {...bind('fullName')} />
                </Field>
                <Field id="school" label="Katılımcının okuduğu okul" required error={errors.school}>
                  <input type="text" maxLength={160} {...bind('school')} />
                </Field>

                <fieldset aria-describedby={errors.grade ? 'grade-error' : undefined}>
                  <legend className="text-sm font-semibold text-[#EAF0EA] mb-2">
                    Katılımcının sınıf düzeyi <span className="text-[#e58c99]" aria-hidden="true">*</span>
                  </legend>
                  <div className="flex flex-wrap gap-2.5">
                    {GRADE_LEVELS.map((grade, i) => (
                      <label
                        key={grade}
                        htmlFor={`grade-${i}`}
                        data-cursor="link"
                        className="form-radio inline-flex items-center gap-2 rounded-full border border-[#C7D6C9]/35 px-4 py-2.5 text-sm"
                      >
                        <input
                          type="radio"
                          id={`grade-${i}`}
                          name="grade"
                          value={grade}
                          checked={values.grade === grade}
                          onChange={onChange}
                          required
                          className="accent-[#C7D6C9]"
                        />
                        {grade}
                      </label>
                    ))}
                  </div>
                  <FieldError id="grade" error={errors.grade} />
                </fieldset>

                <div className="grid sm:grid-cols-2 gap-6">
                  <Field id="email" label="Katılımcının mail adresi" required error={errors.email}>
                    <input type="email" autoComplete="email" maxLength={160} {...bind('email')} />
                  </Field>
                  <Field id="phone" label="Katılımcının telefon numarası (0555...)" required error={errors.phone}>
                    <input type="tel" autoComplete="tel" inputMode="tel" maxLength={20} {...bind('phone')} />
                  </Field>
                </div>
              </Section>

              <Section title="Komite tercihleri">
                {COMMITTEE_FIELDS.map((field, i) => {
                  const error = duplicates[field] ?? errors[field];
                  return (
                    <Field key={field} id={field} label={`${i + 1}.Komite Tercihi`} required error={error}>
                      <select
                        {...bind(field)}
                        aria-invalid={error ? true : undefined}
                        aria-describedby={error ? `${field}-error` : undefined}
                      >
                        <option value="">Komite seçin</option>
                        {COMMITTEES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                      {/* Uzun komite adları kapalı listede kesilmesin diye tamamı gösterilir. */}
                      {values[field] && (
                        <p className="mt-2 text-sm text-[#B2C3B5]">{values[field]}</p>
                      )}
                    </Field>
                  );
                })}
              </Section>

              <Section title="Sizi tanıyalım">
                <Field
                  id="motivation"
                  label="1. Komiteyi tercih etme motivasyonunuz nedir? (en az 100 kelime ile anlatınız.)"
                  required
                  error={errors.motivation}
                >
                  <textarea rows={9} maxLength={6000} {...bind('motivation')} />
                  <div className="mt-2 h-1 rounded-full bg-[#0A1D14] overflow-hidden" aria-hidden="true">
                    <div
                      className="h-full bg-[#C7D6C9] origin-left transition-transform duration-500"
                      style={{
                        transform: `scaleX(${Math.min(words / MIN_MOTIVATION_WORDS, 1)})`,
                        transitionTimingFunction: 'var(--ease-spring)',
                      }}
                    />
                  </div>
                  <p className="mt-2 text-sm text-[#B2C3B5] tabular-nums">
                    {words} / {MIN_MOTIVATION_WORDS} kelime{enough ? ', alt sınır tamam' : ''}
                  </p>
                  <span role="status" className="sr-only">
                    {enough ? '100 kelime alt sınırına ulaştınız.' : ''}
                  </span>
                </Field>
                <Field
                  id="expectations"
                  label="Etkinlikten beklentileriniz nelerdir? Nasıl bir katkı sağlayacağınızı düşünüyorsunuz?"
                  required
                  error={errors.expectations}
                >
                  <textarea rows={5} maxLength={4000} {...bind('expectations')} />
                </Field>
                <Field id="diet" label="Beslenme tercihiniz veya alerjiniz var mı?">
                  <input type="text" maxLength={500} {...bind('diet', false)} />
                </Field>
                <Field id="extra" label="Eklemek istediğiniz bir şey var mı?">
                  <textarea rows={3} maxLength={2000} {...bind('extra', false)} />
                </Field>
              </Section>

              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Bu alanı boş bırakın</label>
                <input tabIndex={-1} autoComplete="off" {...bind('website', false)} />
              </div>

              <button
                type="submit"
                data-cursor="link"
                className="btn-fill-sweep mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold bg-[#5A1621] text-[#EAF0EA] border border-[#C7D6C9]/25 disabled:opacity-60"
                style={{ ['--sweep-bg' as string]: 'var(--color-cherry-soft)' }}
              >
                {status === 'submitting' ? 'Gönderiliyor…' : 'Başvuruyu gönder'}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </fieldset>

            {Object.values(errors).some(Boolean) && (
              <p role="alert" className="mt-4 text-sm text-[#f0a7b1]">
                Başvuru gönderilmedi. İşaretli alanları düzeltin.
              </p>
            )}
            <div role="status">
              {status === 'success' && (
                <p className="mt-6 flex gap-3 rounded-[16px] border border-[#8FA893] bg-[#0A1D14] p-5">
                  <CheckCircle2 className="w-5 h-5 shrink-0 text-[#C7D6C9]" aria-hidden="true" />
                  Gönderim isteği Google Forms’a iletildi. Kaydınızın oluştuğunu doğrulamak için başvuru ekibiyle iletişime geçebilirsiniz: {SUMMIT_INFO.email}.
                </p>
              )}
            </div>
            {status === 'error' && (
              <p role="alert" className="mt-6 rounded-[16px] border border-[#9E2A3C] bg-[#0A1D14] p-5">
                Başvuru gönderilemedi. Yazdıklarınız duruyor; internet bağlantınızı kontrol edip tekrar deneyin.
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
