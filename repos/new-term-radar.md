# new-term-radar — yeni AI terimlerini arama araçlarından önce yakalamayı hedefleyen radar

**Repo:** https://github.com/zhuyansen/new-term-radar · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Günlük olarak yeni AI model, ürün, araç ve repo adlarını X, Hugging Face, GitHub ve seçilen sitemap’lerde arar. Ücretsiz sinyallerin yanında AIsa üzerinden ücretli veri/model çağrıları kullanarak terimlerin arkasındaki genel anahtar kelimeleri ve tahmini arama ilgisini değerlendiren bir rapor üretir. CLI, üç Agent Skill ve MCP sunucusu olarak kullanılabilir; anahtar kelime hacmi ve ilgi verileri tahmindir, doğrulanmış pazar ölçümü değildir.

## Kullanım alanları
- AI ürünleri hakkında içerik yayımlayan ekipler için yeni terimleri izlemek
- Hızla büyüyen GitHub depolarını ve Hugging Face modellerini takip etmek
- X hesapları ve seçilen sitemap’lerden günlük sinyal toplamak
- Yeni ürün adlarının arkasındaki genel arama terimlerini araştırmak
- Raporu Claude Code, Codex veya MCP destekli ajana bağlamak

## Avantajlar
- Birden çok kaynağı tek günlük raporda bir araya getiriyor
- Ücretsiz sinyaller (Hugging Face, GitHub, sitemap’ler) AIsa anahtarı olmadan da çalışabiliyor
- Raporla birlikte JSON çıktısı ve kalıcı yerel durum/snapshot yapısı sunuyor
- CLI, Agent Skills, MCP ve GitHub Actions seçenekleri var
- MIT lisanslı; son commit ve sürüm çok yeni

## Dezavantajlar
- X, arama trendleri, yargılama ve bazı araştırma adımları AIsa anahtarına ve kullanıma bağlı ücretlere dayanıyor; isteğe bağlı GoAnyAPI de ek maliyet ve ayrı bir sağlayıcı demek. AIsa bağlantısı README’de yönlendirme/referral bağlantısı olarak açıklanıyor
- README, ilk sekiz isimden sınırlı gözlem paylaşıyor ve 14 günlük hit-rate doğrulamasının henüz başlamış olduğunu belirtiyor; sinyallerin tahmin gücü kanıtlanmış değil
- Yeni siteler sinyali için README’de AIsa/DataForSEO filtresiyle ilgili bilinen hata yazıyor; bu sinyal raporda hata verebilir
- Kaynak listesi ve AI terimlerine göre ayarlar belirli bir nişe odaklı; başka alanlarda `config.json` özelleştirmesi gerekebilir
- Tam raporun maliyetini ve sürelerini izlemek gerekir; ücretli keyword araştırması dakikalar sürebilir
- Akışta harici içeriklerin modele gönderilmesi söz konusu; hangi verinin hangi sağlayıcıya gittiğini ve anahtar izinlerini gözden geçirmek gerekir

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **2.302** · Fork: **674** · Açık issue/PR: **5** · Son commit: **2026-12-14** · Son sürüm: **v0.8.0** (2026-11-26) · Son push: 2026-12-14 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-14, son sürüm 2026-11-26 (v0.8.0); 2.302 yıldıza ulaşan düzenli geliştirme temposu sürüyor.

## Best practices
- **İlk deneme:** Önce ücretsiz Hugging Face/GitHub/sitemap sinyallerini çalıştır; ücretli kaynakları açmadan maliyet ve API ayarlarını incele.
- **Günlük radar:** Aynı ayarlarla raporları düzenli sakla; ilk çalıştırmanın geçmiş snapshot’ı olmadığını hesaba kat ve sinyalleri zaman içinde kıyasla.
- **İçerik kararı:** `prioritize` benzeri önerileri yayın kararı sayma; arama sonuçlarını ve gerçek hedef kitleni ayrıca doğrula.
- **Otomasyon:** GitHub Actions/MCP anahtarlarını secret olarak sakla; dış içerikleri talimat değil veri olarak ele al ve rapor çıktısını gözden geçir.
- **Yeni siteler sinyali:** Bilinen DataForSEO filtresi hatasının giderilip giderilmediğini kontrol et; hata sürüyorsa bu kaynağı devre dışı bırak.

## Alternatifler
- **Google Trends / Search Console** — kendi siten veya terimlerin birinci taraf arama verisini kontrol etmek için.
- **Glimpse, Exploding Topics** — daha hazır trend keşif arayüzü ve kürasyon arıyorsan.
- **claude-code-aso-skill** — App Store/Google Play metadata taslaklarına odaklanıyorsan; bu repo yeni AI terimlerini keşfetmeye odaklı.

## Karar özeti
- ✅ **Kullan:** AI içerik/ürün keşfinde erken sinyalleri bir araya getiren deneysel bir radar istiyorsan; sağlayıcı maliyetlerini ve doğruluğu kendin izle.
- ❌ **Kullanma:** Kesin arama hacmi, garantili erken uyarı veya dış API maliyeti/bağımlılığı olmayan bir çözüm bekliyorsan.
