# scroll-craft — AI ajanlarına özgün, scroll odaklı web sayfaları tasarlatan skill

**Repo:** https://github.com/nateherkai/scroll-craft · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
scroll-craft, Codex, Claude Code ve benzeri kodlama ajanlarına uzun, etkileşimli ve kaydırma ile ilerleyen web sayfaları üretmek için tasarım süreci, referanslar, motor ve doğrulama araçları sağlar. Sekiz farklı sayfa kurgusu, her proje için özgün bir etkileşim ve önceki sayfalardan ayrışma kontrolü öngörür. Bir web framework’ü değil; ajanı yönlendiren ve oluşturduğu sayfayı yerel araçlarla kontrol eden tasarım/uygulama becerisidir.

**Depo yapısı.** [İncelenen sürümde](https://github.com/nateherkai/scroll-craft/tree/75d81f74e83692add18cd7a8a8e078b8a887a579) GitHub tarafından listelenen 34 dosyanın 5 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `plugins/` (25), `media/` (3) ve `.claude-plugin/` (1). `plugins/` altında en sık görülen uzantıların dağılımı 13 `.md`, 6 `.mjs` ve 2 `.html`.

## Kullanım alanları
- Ürün ve marka landing page’leri
- Görsel anlatıma dayalı scrollytelling sayfaları
- Portfolyo ve kampanya sayfaları
- Scroll ile ilerleyen video/animasyon deneyimleri
- Birden çok site üreten ekiplerde tekrar eden tasarım kalıplarını azaltmak

## Avantajlar
- Tasarım, özgünlük ve tipografi için somut standartlar ve örnekler içeriyor
- Sekiz farklı sayfa kurgusu birbirine benzemeyen yapılar üretmeye teşvik ediyor
- Headless tarayıcı denetimleri ölü scroll alanı, kontrast, okunurluk ve video oynatma sorunlarını bulabiliyor
- Claude Code plugin’i ve Codex/diğer ajanlar için skill kurulumu var
- MIT lisanslı; referans, script, şablon ve motor dosyaları birlikte geliyor

## Dezavantajlar
- Bilerek görüşlü ve kısıtlayıcı; standart landing page veya basit site için gereğinden karmaşık olabilir
- Node.js 18+, tam ffmpeg, Playwright ve Chrome gerekiyor; kurulum ve doğrulama araç zinciri hafif değil
- Üretilen medya/asset maliyeti ücretsiz değil: görsel üretimi için isteğe bağlı KIE API anahtarı kullanılabiliyor; kendi görsellerinle çalışmak ücretsiz
- **Sınırlı platform doğrulaması:** README, betiklerin Windows/macOS/Linux yollarını aradığını ama yalnızca Windows üzerinde build/test yapıldığını belirtiyor
- Scroll’a dayalı hareketli sayfalar performans, erişilebilirlik ve mobil deneyim için ayrıca insan testinden geçirilmeli; otomatik kontroller bunları bütünüyle çözmez
- Repo 22 Ağustos 2026’da açılmış; son commit 30 Eylül 2026. Uzun dönem bakım desteği henüz net değil

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **6.620** · Fork: **933** · Açık issue/PR: **35** · Son commit: **2026-09-30** · Son sürüm: **yok** · Son push: 2026-09-30 · Arşiv: hayır
- Değerlendirme (2026-12-22): **bakımda** — Son commit ve push 2026-09-30; 6.620 yıldız ve 933 forka rağmen o tarihten beri yeni commit ya da sürüm yok, 35 açık issue/PR duruyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 16 kayıt](https://github.com/nateherkai/scroll-craft/commits/75d81f74e83692add18cd7a8a8e078b8a887a579/) 2026-08-22 ile 2026-09-30 arasındaki 5 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

- [2026-09-30 · 75d81f7](https://github.com/nateherkai/scroll-craft/commit/75d81f74e83692add18cd7a8a8e078b8a887a579) — 11 dosyada 158 satır eklenmiş, 30 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `plugins/nateherk-design/skills/scroll-craft/engine/scrollcraft.js` ve `plugins/nateherk-design/skills/scroll-craft/scripts/serve.mjs`.

- [2026-09-04 · 0b81622](https://github.com/nateherkai/scroll-craft/commit/0b816225945e45380397d6a0487efa3c98916858) — 1 dosyada 7 satır eklenmiş, 0 satır silinmiş. Değişen dosyalar — `README.md`.

- [2026-09-04 · b2a1a6f](https://github.com/nateherkai/scroll-craft/commit/b2a1a6fb9504feb3167e6ccb3afbcbb50ee405e3) — 1 dosyada 41 satır eklenmiş, 4 satır silinmiş. Değişen dosyalar — `README.md`.

## Best practices

**Arayüzü farklı koşullarda sınama**

Scroll Craft ile kurulan uzun sayfada ilk sabit bölümün nerede başlayıp bittiğini işaretleyin. Önce sistemin varsayılan yazı ve ekran ölçeğiyle küçük bir örnek kaydedin. Ardından yalnızca bir ayarı değiştirin. Yakınlaştırma, pencere genişliği ve giriş yöntemi aynı anda değişirse hatanın hangi koşulda ortaya çıktığını anlamak güçleşir. Bir ikinci ekrana geçerken işletim sisteminin kendiliğinden değiştirdiği ölçek değerlerini de not alın. Ekran görüntüsünü paylaşırken fiziksel piksel sayısıyla uygulamanın kullandığı mantıksal genişliği ayırın.

Bir sayfada kaydırmanın yüzde ellisine gelindiğinde hangi içerik görünmeli, önce bunu tanımlayın. Sonra ekranı döndürün ve görsellerin yüklenmesini bekleyin. Belge yüksekliği değiştiğinde eski ilerleme değeri farklı sahneyi seçebilir. Geri kaydırırken metinlerin iki kez belirmesi veya sabit alanın normal akışa dönememesi bu geçişin yeniden hesaplanmadığını düşündürür. Kontrolü hem dokunmatik hareketle hem klavyedeki sayfa ilerletme tuşuyla yapın.

- **Yeni marka sitesi:** Ürün gerçeklerini, hedef kitleyi ve marka kılavuzunu ver; örnek sitelerin metin/varlıklarını kopyalamadan tasarım ilkelerini uygula.
- **Kurulum:** İlk üretimden önce `doctor.mjs` ve `workspace.mjs --ensure` çalıştır; ffmpeg ve Playwright’ın doğru bulunduğunu doğrula.
- **Özgünlük:** Fingerprint kaydını tut; her yeni tasarımı en az dört boyutta önceki projelerden farklı planla.
- **Mobil yayın:** Telefon düzenini ve gerçek scroll akışını cihazda test et; reduced-motion ve klavye erişimini ayrıca kontrol et.
- **Maliyet kontrolü:** Görsel üretiminden önce asset planını onayla; KIE API kullanımını sınırla veya kendi görsellerini kullan.

**Uygulama örneği.** Bir ürün sayfasında ziyaretçinin fiyatı görmek için kaç ekran kaydırdığını sayın. Hareket azaltma açıkken aynı fiyatın ve satın alma bağlantısının görünür kaldığını doğrulayın. Sonra doğrudan sayfanın ortasına bağlanan bir adresi açın. Başlangıç animasyonu çalışmadığında içerik görünmez kalıyorsa ilerleme hesabı ilk kareye fazla bağımlıdır.

İlgili kaynak — [EXAMPLES.md](https://github.com/nateherkai/scroll-craft/blob/75d81f74e83692add18cd7a8a8e078b8a887a579/EXAMPLES.md).

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/nateherkai/scroll-craft/blob/75d81f74e83692add18cd7a8a8e078b8a887a579/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık.

## Alternatifler

- **[ai-design-skills](https://star-signal.winternai.workers.dev/repos/ai-design-skills/)** — AI kodlama ajanlarına Tailwind tabanlı, tek markalı landing page ve Figma tasarım kuralları öğreten hazır skill koleksiyonu.
- **[juliobsz-skills](https://star-signal.winternai.workers.dev/repos/juliobsz-skills/)** — Tek satırlık brief'ten ödül seviyesinde web sitesi üreten bir agent skill'i.
- **[scroll-world](https://star-signal.winternai.workers.dev/repos/scroll-world/)** — markayı scroll ile içine dalınan, kesintisiz AI üretimi 3D dünya açılış sayfasına çeviren ajan becerisi.

## Karar özeti
- ✅ **Kullan:** Ajanla görsel olarak iddialı ve sayfaya özgü scroll deneyimleri üretmek, tasarım/kurulum sürecine zaman ayırmak istiyorsan.
- ❌ **Kullanma:** Basit ve düşük hareketli landing page’i hızlıca yapmak veya kanıtlanmış çapraz platform iş akışı arıyorsan.
