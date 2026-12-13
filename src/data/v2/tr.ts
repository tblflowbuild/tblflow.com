import type { V2Copy } from './types';

const copy: V2Copy = {
  badge: 'Yeni sunum',
  banner: { text: 'TblFlow’un yeni sunumunu görüntülüyorsunuz.', link: 'Mevcut sayfayı gör' },
  meta: {
    title: 'TblFlow — veriler, süreçler ve araçlar tek bir yerde',
    description:
      'TblFlow’un yeni sunumu: elektronik tablo tarzında bir veritabanı, süreçlerinizin haritası ve bağlı araçlarınız. Yapay zekâ önerir, siz onaylarsınız.',
  },
  hero: {
    title: 'Verileriniz, süreçleriniz ve araçlarınız tek bir yerde. Yapay zekâ önerir, siz onaylarsınız.',
    subtitle:
      'TblFlow, birikmiş tabloları, birbirinden kopuk araçları ve tekrar veri girişini tek bir çalışma alanıyla değiştirir: kontrol sizde kalır, yapay zekâ tekrarlayan işi hazırlar.',
    cta: 'Ücretsiz deneyin',
    ctaSecondary: 'Ekiple konuşun',
  },
  pillars: [
    {
      title: 'Düzenli veriler',
      body: 'Elektronik tablo kadar basit tablolar, altında gerçek veritabanları: tablolar arası bağlantılar, formlar, takvimler, panolar.',
    },
    {
      title: 'Görünür süreçler',
      body: 'Kimin neyi hangi araçla yaptığının ve aynı bilginin nerede yeniden girildiğinin haritası; belgelerinizden oluşturulur ve sizin tarafınızdan düzeltilir.',
    },
    {
      title: 'Bağlı araçlar',
      body: 'Mevcut araçlarınız bağlı kalır: başladığınız gün hiçbir şey durmaz. Verilerinize yapay zekâ asistanınızdan da erişebilirsiniz.',
    },
  ],
  casesTitle: 'İlk günden otomasyona dört durum',
  cases: [
    {
      label: 'Anlamak',
      title: 'Şirketin nasıl çalıştığını nihayet görmek',
      body: 'Prosedürlerinizi yükleyin ve araçlarınızı bağlayın: TblFlow okur, dizinler ve süreç haritanızı çizer.',
      points: ['Dahili belgelerinizde arama', 'Haritada tekrarlanan veri girişleri tespit edilir', 'Siz düzeltir, hacim ve maliyet eklersiniz'],
    },
    {
      label: 'Kurmak',
      title: 'İhtiyaçtan hazır bir iş veritabanı',
      body: 'İhtiyacı anlatın ya da bir şablonla başlayın (satış takibi, işe alım, projeler): tablolar, bağlantılar ve görünümler oluşturulur.',
      points: ['Örnek verili başlangıç şablonları', 'CSV ve Excel dosyalarınızı içe aktarma', 'İş kurallarınız entegre'],
    },
    {
      label: 'Otomatikleştirmek',
      title: 'Ajan hazırlar, siz karar verirsiniz',
      body: 'Basit kurallı görevler otomasyona, okumayı veya yazmayı gerektirenler ajana gider.',
      points: ['Onayınız olmadan hassas işlem yapılmaz', 'Ajanın ne yaptığının ve nedeninin kaydı', 'Zamanlanmış çalıştırmalar bitince bildirim'],
    },
    {
      label: 'Bağlamak',
      title: 'Araçlarınız ve yapay zekâ asistanınız aynı veriler üzerinde',
      body: 'Günlük araçlarınız için bağlayıcılar ve tablolarınızı sorgulamak ve güncellemek için Claude’dan güvenli erişim.',
      points: ['Bağlayıcılar okuma modunda, yazma korumalı', 'Jetonla erişim, istediğiniz zaman iptal edilebilir', 'Verileriniz çalışma alanınızda kalır'],
    },
  ],
  controlTitle: 'Kontrol altında yapay zekâ',
  control: [
    { title: 'İnsan onayı', body: 'Ajan önerir; işlem yalnızca sizin onayınızdan sonra, ne yapılacağının tüm ayrıntısıyla gerçekleşir.' },
    { title: 'İzlenebilirlik', body: 'Her çalıştırma kaydedilir: kim ne istedi, hangi veriler okundu.' },
    { title: 'Yetkilere saygı', body: 'Ajan yalnızca onu başlatan kişinin görme hakkı olanı görür.' },
  ],
  roadmap: {
    title: 'Yakında',
    note: 'Tarihsiz yol haritası: bu işlevler henüz herkese sunulmuyor.',
    items: ['Entegre ekip mesajlaşması', 'Ekip yönetimi (ajandalar, hedefler, sprintler)', 'Toplantılar: tutanaklar ve çıkarılan eylemler', 'Elektronik faturalama'],
  },
  techTitle: 'Teknik ekipler için',
  tech: 'Her tablo gerçek bir PostgreSQL tablosudur ve salt okunur SQL ile sorgulanabilir. Bir MCP sunucusu ve bir API, kendi araçlarınızı ve asistanlarınızı bağlamanıza olanak tanır.',
  replay: "Yeniden oynat",
  mcp: {
    connector: "TblFlow bağlı (MCP)",
    table: "Tablo · Faturalar",
    prompt: "Bu ay hangi faturaların vadesi geçti?",
    answer: "Vadesi geçmiş {{n}} fatura, toplam {{total}}. Prosedürünüze göre hatırlatmaları hazırlayayım mı? Onayınız olmadan hiçbir şey gönderilmez.",
  },
  result: {
    label: "Sonuç",
    title: "Kazanılan zaman haritada görünür",
    body: "Bir otomasyona veya ajana devredilen her adım, kapsanan payı ve tahmini kazancı kendi hacim ve oranlarınıza göre artırır.",
  },
  views: {
    labels: ["Galeri", "Takvim", "Gantt"],
    p: "Aynı veriler ızgara, kanban, form, galeri, takvim veya Gantt olarak görüntülenir.",
    alt: "Bir fatura tablosu, ardından aynı tablo kanban, form, galeri, vade takvimi ve Gantt şeması olarak.",
  },
};

export default copy;
