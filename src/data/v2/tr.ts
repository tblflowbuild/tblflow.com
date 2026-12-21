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
    cta: 'Kart gerekmeden ücretsiz deneyin',
    ctaSecondary: 'Demoyu deneyin',
    trialNote: '14 gün ücretsiz deneme, kart gerekmez.',
    tourLabel: 'Beş adımda ürüne genel bakış',
  },
  headerCta: '14 gün deneme',
  /** Pricing-grid buttons: one label per tier, not the hero's. */
  tierCta: { free: 'Ücretsiz hesap oluştur', pro: '14 gün deneme, kart gerekmez', business: 'Team planını seç' },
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
      title: "Kabul edilen teklif, yeniden giriş olmadan siparişi oluşturur",
      body: "Tek bir kural yeter: teklif Kabul edildi durumuna geçince sipariş oluşturulur ve müşteri bilgilendirilir. Okumayı veya yazmayı gerektiren işler ajana gider.",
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
  tech: 'Her tablo gerçek bir PostgreSQL tablosudur ve salt okunur SQL ile sorgulanabilir. Bir MCP sunucusu ve bir API, kendi araçlarınızı ve asistanlarınızı bağlamanıza olanak tanır. Uygulama NestJS ve Next.js ile geliştirilmiştir.',
  techShort: 'Her tablo gerçek bir PostgreSQL tablosudur ve salt okunur SQL ile sorgulanabilir. Bir MCP sunucusu ve bir API, kendi araçlarınızı ve asistanlarınızı bağlamanıza olanak tanır.',
  viewTabs: { label: 'Bir görünüm seçin', names: ['Izgara', 'Kanban', 'Form', 'Galeri', 'Takvim', 'Gantt'] },
  replay: "Yeniden oynat",
  mcp: {
    connector: "TblFlow bağlı (MCP)",
    table: "Tablo · Siparişler",
    prompt: "Hangi siparişler onay bekliyor?",
    answer: "Onay bekleyen {{n}} sipariş, toplam {{total}}. Onaylandı olarak işaretleyeyim mi? Onayınız olmadan hiçbir şey değişmez.",
  },
  scenes: { agentTitle: "«Hatırlatma» ajanı", autoConfirm: "Siparişi müşteriye onayla" },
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
  extra: {
    reassurance: '14 günlük Essential denemesi, kart gerekmez. Süreç teşhisi ücretsizdir.',
    audience: 'Öncelikle KOBİ’ler için tasarlandı; mikro işletmeler ve orta ölçekli şirketler için de faydalıdır. Kullanım alanlarına bakın:',
    trust: {
      items: [
        'Viyana’da barındırma (Avrupa Birliği)',
        'Veri işleme sözleşmesi (DPA)',
        'Standart PostgreSQL dışa aktarımı (pg_dump)',
        'Denetim günlüğü ve ince ayarlı yetkiler',
        'Kendi sunucunuzda barındırma mümkün (Enterprise)',
      ],
      link: 'Güven sayfasını görün',
      linksLabel: 'Role göre:',
    },
    tourTitle: 'Beş adımda yaklaşım',
    modelChoice: 'Modeli siz seçersiniz: TblFlow yapay zekâsı (kredi ile) ya da tercih ettiğiniz sağlayıcıdan kendi anahtarınız.',
    keep: {
      title: 'Sizde kalanlar',
      items: [
        'Müşteri ilişkisi, müzakere ve kararlar',
        'Mevcut araçlarınız, işinize yaradığı sürece',
        'Verileriniz, standart PostgreSQL biçiminde dışa aktarılabilir',
      ],
    },
    example: 'Kurgusal örnek: bu ekrandaki tutarlar örnek amaçlıdır; sizinkiler kendi hacim ve oranlarınızla hesaplanır.',
    proof: {
      title: 'TblFlow neyin yerini alır',
      before: 'Bugün',
      after: 'TblFlow ile',
      rows: [
        { before: 'Herkesin yeniden kopyaladığı bir takip tablosu', after: 'Görünümleri ve yetkileriyle tek bir tablo' },
        { before: 'Dağınık, çoğu zaman güncel olmayan prosedürler', after: 'Dizinlenmiş belgeler ve bir süreç haritası' },
        { before: 'Hatırlatmalar ve erteleme işlemleri elle yapılıyor', after: 'Sizin onayladığınız otomasyonlar ve ajanlar' },
      ],
    },
    start: {
      title: 'Dört adımda başlayın',
      steps: [
        { title: 'Alanınızı oluşturun', body: 'Bir e-posta adresi yeterli, kart gerekmez.' },
        { title: 'Anlatın ya da içe aktarın', body: 'Birkaç cümleyle ihtiyacınızı, bir şablonu ya da CSV ve Excel dosyalarınızı kullanın.' },
        { title: 'Araçlarınızı bağlayın', body: 'Tuttuklarınızı, size uygun bir hızda bağlayın.' },
        { title: 'İlk görevi devredin', body: 'Bir otomasyon ya da ajan; hassas her işlemden önce onayınızla.' },
      ],
    },
    faq: [
      {
        question: 'Deneme bittiğinde ne olur?',
        answer: 'Abonelik yoksa alan Ücretsiz plana döner. Ücretsiz planın sınırlarını aşarsa hedefli salt okunur moda geçer: en eski veritabanı düzenlenebilir kalır ve yalnızca sahibi yazabilir.',
      },
      {
        question: 'Başlamak ne kadar sürer?',
        answer: 'Başlangıç noktanıza bağlı. Bir şablon ya da dosya içe aktarımı, ilk oturumdan itibaren kullanılabilir bir veritabanı verir; süreçleri haritalamak ise belgelerinizi toplamanızı ve önerilen haritayı düzeltmenizi gerektirir.',
      },
    ],
    closing: {
      title: 'Bunun işinizde nasıl bir sonuç verdiğini görün',
      body: 'Kendi verilerinizle deneyin ya da ihtiyacınızı bize anlatın.',
    },
  },
};

export default copy;
