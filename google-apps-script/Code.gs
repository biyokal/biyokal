// Kadıköy Anadolu Lisesi Bilim Zirvesi başvurularını E-Tabloya yazar ve e-posta gönderir.
const SPREADSHEET_ID = '1lB9stVQOPuoSJ98h9o3qeJIiooII8mTarkXO5-2I7Xg';
const SHEET_NAME = 'Basvurular';
const NOTIFY_EMAIL = 'biyoKAL1955@gmail.com';
const MIN_WORDS = 100;

const GRADES = ['Hazırlık', '9.Sınıf', '10.Sınıf', '11.Sınıf'];
// src/data/scienceSummit.ts içindeki liste ile birebir aynı kalmalı.
const COMMITTEES = [
  'Duygusal Haritalama ve Zihin Okuma(Tıp)',
  'Optogenetiğin Tedavilerde Kullanılması(Tıp)',
  'Güncel Dolaşım Sistemi Hastalıkları ve Kalp Krizi Sonrası Fibrosizin Önlenmesi(Tıp)',
  'Aşı ve Aşının İnsan Vücudundaki Etkileri(Tıp)',
  'Büyük Dil Modelleri ve İnsan Beynindeki Bilişsel Yük Devri(Bilişim)',
  'Genomik Verilerin Gizliliği ve Biyometrik Güvenlik(Bilişim)',
  'Bilgisayar Destekli İlaç Tasarımı ve Laboratuvar Gerçekliği(Bilişim)',
  'Programlanmış Mikroorganizmalar:Tasarım, Simülasyon ve Sorumlu Yönetim(Bilişim)',
];

// [alan, sütun başlığı, zorunlu mu, en fazla karakter]
const FIELDS = [
  ['fullName', 'Adı Soyadı', true, 120],
  ['school', 'Okulu', true, 160],
  ['grade', 'Sınıf Düzeyi', true, 20],
  ['email', 'E-posta', true, 160],
  ['phone', 'Telefon', true, 20],
  ['committee1', '1. Komite', true, 200],
  ['committee2', '2. Komite', true, 200],
  ['committee3', '3. Komite', true, 200],
  ['motivation', 'Motivasyon', true, 6000],
  ['expectations', 'Beklenti ve Katkı', true, 4000],
  ['diet', 'Beslenme / Alerji', false, 500],
  ['extra', 'Eklemek İstedikleri', false, 2000],
];

function doGet() {
  return json_({ ok: true, message: 'Bilim Zirvesi başvuru servisi çalışıyor.' });
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.website) return json_({ ok: true }); // bot

    const clean = {};
    FIELDS.forEach(function (f) {
      clean[f[0]] = String(data[f[0]] || '').trim();
    });

    const error = validate_(clean);
    if (error) return json_({ ok: false, error: error });

    const lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      const book = SpreadsheetApp.openById(SPREADSHEET_ID);
      const sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME);
      if (sheet.getLastRow() === 0) {
        sheet.appendRow(['Tarih'].concat(FIELDS.map(function (f) { return f[1]; })));
        sheet.setFrozenRows(1);
      }
      // Baştaki kesme işareti formül çalışmasını engeller ve telefonun sıfırını korur.
      sheet.appendRow([new Date()].concat(FIELDS.map(function (f) {
        return clean[f[0]] ? "'" + clean[f[0]] : '';
      })));
      SpreadsheetApp.flush();
    } finally {
      lock.releaseLock();
    }

    // E-posta hatası kaydedilmiş başvuruyu geçersiz saymaz.
    try {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        replyTo: clean.email,
        subject: 'Yeni Bilim Zirvesi başvurusu: ' + clean.fullName,
        body: FIELDS.map(function (f) { return f[1] + ': ' + (clean[f[0]] || '-'); }).join('\n\n'),
      });
    } catch (mailError) {
      console.error(mailError);
    }
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'Başvuru kaydedilemedi.' });
  }
}

function validate_(d) {
  for (let i = 0; i < FIELDS.length; i++) {
    const key = FIELDS[i][0];
    if (FIELDS[i][2] && !d[key]) return FIELDS[i][1] + ' zorunlu.';
    if (d[key].length > FIELDS[i][3]) return FIELDS[i][1] + ' çok uzun.';
  }
  if (GRADES.indexOf(d.grade) < 0) return 'Geçersiz sınıf düzeyi.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email)) return 'Geçersiz e-posta.';
  if (!/^(90|0)?5\d{9}$/.test(d.phone.replace(/\D/g, ''))) return 'Geçersiz telefon.';
  const picks = [d.committee1, d.committee2, d.committee3];
  if (picks.some(function (p) { return COMMITTEES.indexOf(p) < 0; })) return 'Geçersiz komite.';
  if (picks[0] === picks[1] || picks[0] === picks[2] || picks[1] === picks[2]) {
    return 'Komite tercihleri farklı olmalı.';
  }
  const words = d.motivation.split(/\s+/).filter(function (w) { return /[\p{L}\p{N}]/u.test(w); });
  if (words.length < MIN_WORDS) return 'Motivasyon en az ' + MIN_WORDS + ' kelime olmalı.';
  return null;
}

function json_(body) {
  return ContentService.createTextOutput(JSON.stringify(body))
    .setMimeType(ContentService.MimeType.JSON);
}
