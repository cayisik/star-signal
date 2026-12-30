# new-term-radar — yeni AI terimlerini arama araçlarından önce yakalamayı hedefleyen radar

**Repo:** https://github.com/zhuyansen/new-term-radar · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Günlük olarak yeni AI model, ürün, araç ve repo adlarını X, Hugging Face, GitHub ve seçilen sitemap’lerde arar. Ücretsiz sinyallerin yanında AIsa üzerinden ücretli veri/model çağrıları kullanarak terimlerin arkasındaki genel anahtar kelimeleri ve tahmini arama ilgisini değerlendiren bir rapor üretir. CLI, üç Agent Skill ve MCP sunucusu olarak kullanılabilir; anahtar kelime hacmi ve ilgi verileri tahmindir, doğrulanmış pazar ölçümü değildir.

**Kurulum notu.** [requirements.txt](https://github.com/zhuyansen/new-term-radar/blob/370ef41d97e49361c36765960f7b4bc3e4a8b902/requirements.txt) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `Python >=3.10`. Bağımlılık bildiriminde `markdown` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/zhuyansen/new-term-radar/tree/370ef41d97e49361c36765960f7b4bc3e4a8b902) GitHub tarafından listelenen 77 dosyanın 11 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `radar/` (43), `docs/` (9) ve `tests/` (4). `radar/` altında en sık görülen uzantıların dağılımı 42 `.py` ve 1 `.json`. Test adlandırmasına uyan 3 kaynak dosyası arasında [tests/conftest.py](https://github.com/zhuyansen/new-term-radar/blob/370ef41d97e49361c36765960f7b4bc3e4a8b902/tests/conftest.py) ve [tests/test_radar.py](https://github.com/zhuyansen/new-term-radar/blob/370ef41d97e49361c36765960f7b4bc3e4a8b902/tests/test_radar.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 3 iş akışı tanımı var. [.github/workflows/test.yml](https://github.com/zhuyansen/new-term-radar/blob/370ef41d97e49361c36765960f7b4bc3e4a8b902/.github/workflows/test.yml) ve [.github/workflows/radar.yml](https://github.com/zhuyansen/new-term-radar/blob/370ef41d97e49361c36765960f7b4bc3e4a8b902/.github/workflows/radar.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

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

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/zhuyansen/new-term-radar/commits/370ef41d97e49361c36765960f7b4bc3e4a8b902/) 2026-10-24 ile 2026-12-14 arasındaki 13 ayrı güne dağılıyor. Bunların 4 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-14 · 370ef41](https://github.com/zhuyansen/new-term-radar/commit/370ef41d97e49361c36765960f7b4bc3e4a8b902) — 2 dosyada 9 satır eklenmiş, 7 satır silinmiş. Değişen dosyalar — `radar/glasser.py` ve `tests/test_glasser.py`.

- [2026-12-14 · 01ef11a](https://github.com/zhuyansen/new-term-radar/commit/01ef11a2c2c2fd1e0eb590f35ab3b87a5a24bd5e) — 2 dosyada 99 satır eklenmiş, 0 satır silinmiş. Değişen dosyalar — `radar/glasser.py` ve `tests/test_glasser.py`.

- [2026-11-26 · 0352e33](https://github.com/zhuyansen/new-term-radar/commit/0352e33ea97a09d7f985ea7ac3fea3a70a5cd12d) — 11 dosyada 116 satır eklenmiş, 61 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `tests/test_glasser.py` ve `radar/glasser.py`.

## Best practices
- **İlk deneme:** Önce ücretsiz Hugging Face/GitHub/sitemap sinyallerini çalıştır; ücretli kaynakları açmadan maliyet ve API ayarlarını incele.
- **Günlük radar:** Aynı ayarlarla raporları düzenli sakla; ilk çalıştırmanın geçmiş snapshot’ı olmadığını hesaba kat ve sinyalleri zaman içinde kıyasla.
- **İçerik kararı:** `prioritize` benzeri önerileri yayın kararı sayma; arama sonuçlarını ve gerçek hedef kitleni ayrıca doğrula.
- **Otomasyon:** GitHub Actions/MCP anahtarlarını secret olarak sakla; dış içerikleri talimat değil veri olarak ele al ve rapor çıktısını gözden geçir.
- **Yeni siteler sinyali:** Bilinen DataForSEO filtresi hatasının giderilip giderilmediğini kontrol et; hata sürüyorsa bu kaynağı devre dışı bırak.

**Uygulama örneği.** Yeni bir ürün adının duyuru günündeki tekrarlarını bağımsız taleplerden ayırın. Aynı basın metninin farklı sitelerde görünmesi talebi olduğundan büyük gösterebilir. Bir kaynağın veri vermediği günü sıfır arama olarak kaydetmeyin. İkinci haftada satın alma ya da kurulum soruları sürüyorsa terim için ayrı bir araştırma açın.

İlgili kaynak — [config.example.json](https://github.com/zhuyansen/new-term-radar/blob/370ef41d97e49361c36765960f7b4bc3e4a8b902/config.example.json).

## Alternatifler
- **Google Trends / Search Console** — kendi siten veya terimlerin birinci taraf arama verisini kontrol etmek için.
- **Glimpse, Exploding Topics** — daha hazır trend keşif arayüzü ve kürasyon arıyorsan.
- **claude-code-aso-skill** — App Store/Google Play metadata taslaklarına odaklanıyorsan; bu repo yeni AI terimlerini keşfetmeye odaklı.

## Karar özeti
- ✅ **Kullan:** AI içerik/ürün keşfinde erken sinyalleri bir araya getiren deneysel bir radar istiyorsan; sağlayıcı maliyetlerini ve doğruluğu kendin izle.
- ❌ **Kullanma:** Kesin arama hacmi, garantili erken uyarı veya dış API maliyeti/bağımlılığı olmayan bir çözüm bekliyorsan.
