# botstack — tek komutla kendi Vercel hesabına web, Slack, Telegram ve iMessage'da çalışan kalıcı yapay zekâ botları kuran iskelet

**Repo:** https://github.com/ComposioHQ/botstack · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Botstack, kendi yapay zekâ botunuzu çalıştıran açık kaynak bir uygulamadır: giriş yapan her kişi kendi botunu oluşturur; bot web, Slack, Telegram ve iMessage üzerinden sohbet eder, Composio aracılığıyla binlerce uygulamayı kullanır ve konuşmalar arasında hatırlar (memory — bağlamı akılda tutma). `npx create-botstack` komutu birkaç soru sorup özel GitHub deposu ve Postgres/Redis'li Vercel projesi oluşturur, dağıtır; aynı klasörde tekrar çalıştırınca devam eder ya da kanal ekler. create-t3-app'ten türetilmiştir.

**Kurulum notu.** [package.json](https://github.com/ComposioHQ/botstack/blob/266f90910c7ebfc5b3aed2bf8eb16ba3d71c7a4b/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `node >=26.15.0`. Bağımlılık bildiriminde `@ai-sdk/react`, `@bettermemory/core`, `@composio/core`, `@composio/vercel` ve `@hookform/resolvers` yer alıyor. Paketin tanımladığı betikler arasında `build`, `check`, `dev` ve `format` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

## Kullanım alanları
- Kişisel/ekip asistanı: giriş yapan herkese kendi botunu açtığı, konuşma hafızalı çok kanallı asistan
- Slack/Telegram iş botu: ekip kanallarından görev başlatma, Composio ile takvim/postayla ödevleri yerine getiren bot
- iMessage erişimi: telefon numarasını ekleyen kişilerin kendi botuyla mesajlaşması
- Araçlı ajan kurulumu: Composio'nun binlerce entegrasyonunu (uygulama bağlantıları) botun araç kutusu yapma
- Hızlı prototip: Vercel'e tek komutla dağıtılan, Postgres/Redis hazır bir T3 iskeleti üzerine bot geliştirme

## Avantajlar
- Tek komutla dağıtım: `npx create-botstack` isim/model/kanal sorularıyla özel depo + Vercel projesi (Postgres ve Redis dahil) kurup yayına alır
- Çok kanallı ve hafızalı: web yerleşik; Slack Composio botuyla kurulum gerektirmez, Telegram/iMessage Photon üzerinden; botlar konuşmalar arası hatırlar
- Geniş araç erişimi: Composio ile binlerce uygulamayı kullanabilen botlar — her entegrasyonu tek tek kodlamaya gerek yok
- Kendi altyapın: bot kendi Vercel hesabında koşar, aynı klasörde tekrar çalıştırma devam/kanal ekleme verir; MIT lisans
- Geliştirici dostu başlangıç: `pnpm install`, `.env`, `./start-database.sh`, `pnpm db:migrate`, `pnpm dev` ile yerel geliştirme akışı belgeli

## Dezavantajlar
- Çok yeni ve tek kişilik iskelet: 22 Aralık 2026'da açıldı, 1 katkıcı, sürüm yok, 5 açık issue; bakım riski tek kişiye ve Composio ekibinin ilgisine bağlı
- Üçlü satıcı bağımlılığı: Vercel hesabı, Composio API anahtarı ve Telegram/iMessage için Photon hesabı şart; maliyetler (Vercel, model, Composio/Photon) size ait ve sürpriz faturaya açık
- Sürüm gereksinimi şimdiden uçta: Node.js 26.15+ ve GitHub CLI gerekir — Node'un en yeni dalı, kurumsal LTS (uzun süreli destek) ortamlarıyla çakışabilir
- Güvenlik yüzeyi geniş: herkese bot açan, binlerce araca erişen ve kişisel numarayla iMessage'a giren kalıcı bir ajan — anahtar sızıntısı ve yetki aşımı riski yüksek, olgun denetim araçları yok
- Kanal kısıtları: Slack Composio'nun botuna, Telegram/iMessage Photon'a bağımlı; Photon/Composio kapanırsa ya da fiyat değiştirirse kanal kesilir

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **323** · Fork: **56** · Açık issue: **5** · Son commit: [2026-12-23](https://github.com/ComposioHQ/botstack/commit/266f90910c7ebfc5b3aed2bf8eb16ba3d71c7a4b) · Son sürüm: yok · Son push: 2026-12-23 · Arşiv: hayır · [GitHub](https://github.com/ComposioHQ/botstack)
- Değerlendirme (2026-12-27): **bakımda** — 22 Aralık'ta açıldı ve 23 Aralık'ta son commit/push yapıldı; sürümsüz ve tek katkıcılı, Composio'nun ilgisine bağlı hızlı başlangıç reposu.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Önce Node 26.15+ ve `gh` kurulu mu kontrol edin; `npx create-botstack` ile özel repo + Vercel (Postgres/Redis) projesini oluşturup ilk botu web kanalında deneyin, sonra Slack kanalı eklemek için aynı klasörde tekrar çalıştırın
- **Senaryo:** Anahtar güvenliği → **Nasıl kullanılır:** Composio ve model anahtarlarını yalnızca `.env`'e koyun, özel GitHub deposunun herkese açık olmadığından emin olun; halka açık bota binlerce araç yetkisini ilk günden vermeyin
- **Senaryo:** Maliyet sınırı → **Nasıl kullanılır:** Vercel ve model kullanım uyarılarını kurun; Photon/Composio faturalarını izleyin — kalıcı bot 7/24 çalışır, boşta bile ücretlendirme ve sınır aşımı riski vardır
- **Senaryo:** Kanal ekleme → **Nasıl kullanılır:** Telegram için önce Telegram'da bot oluşturun, iMessage için her kişiyi kendi numarasıyla ekleyin; kanal sorununu Composio/Photon tarafında mı bot tarafında mı ayırt ederek issue açın

**Uygulama örneği.** Yalnız test kanalında aynı mesajın iki kez iletildiği durumu inceleyin. Yeniden başlatma sonrasında konuşma bağlamının korunduğunu ve tek yanıt üretildiğini denetleyin. Ortak kullanıcı adlarını farklı kanallarda kimlik kanıtı olarak kullanmayın.

İlgili kaynak — [cli/package.json](https://github.com/ComposioHQ/botstack/blob/266f90910c7ebfc5b3aed2bf8eb16ba3d71c7a4b/cli/package.json).

## Alternatifler
- **n8n** — bot sohbeti yerine görsel iş akışı otomasyonu yeterliyse; kendi sunucunda koşar, kanal botu deneyimi daha az hazır
- **Botpress** — kodsuz/barındırılan sohbet botu platformu istiyorsan; kendi Vercel altyapın ve Composio araç erişimi yerine satıcının platformuna taşınırsın
- **create-t3-app + Vercel AI SDK ile kendin kur** — botstack'in iskeletini kendin denetlemek istersen; daha çok iş ama satıcı kilidi ve Photon/Composio bağımlılığı olmadan
- **OpenClaw ve benzeri açık ajan çatalları** — tek sunucuda çok kanallı kendi ajanını uzun süredir koşturan topluluk iskeleti gerekiyorsa; güvenlik ve bakım modelini ayrıca incele

## Karar özeti
- ✅ **Kullan:** Kendi Vercel hesabında, Composio araçlarıyla web/Slack/Telegram/iMessage'da koşan ve konuşmalar arası hatırlayan çok kanallı bir botu tek komutla ayağa kaldırmak istiyorsan ve Node 26.15+ kullanabiliyorsan.
- ❌ **Kullanma:** Sürüm almış olgun bir ürün bekliyorsan; Vercel/Composio/Photon hesap ve ücretlerini istemiyorsan; herkese bot açan kalıcı ajanın güvenlik riskini alamıyorsan; ya da LTS Node dondurulmuş kurumsal ortamda çalışıyorsan.
