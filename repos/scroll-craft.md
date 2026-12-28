# scroll-craft — AI ajanlarına özgün, scroll odaklı web sayfaları tasarlatan skill

**Repo:** https://github.com/nateherkai/scroll-craft · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
scroll-craft, Codex, Claude Code ve benzeri kodlama ajanlarına uzun, etkileşimli ve kaydırma ile ilerleyen web sayfaları üretmek için tasarım süreci, referanslar, motor ve doğrulama araçları sağlar. Sekiz farklı sayfa kurgusu, her proje için özgün bir etkileşim ve önceki sayfalardan ayrışma kontrolü öngörür. Bir web framework’ü değil; ajanı yönlendiren ve oluşturduğu sayfayı yerel araçlarla kontrol eden tasarım/uygulama becerisidir.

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

## Best practices
- **Yeni marka sitesi:** Ürün gerçeklerini, hedef kitleyi ve marka kılavuzunu ver; örnek sitelerin metin/varlıklarını kopyalamadan tasarım ilkelerini uygula.
- **Kurulum:** İlk üretimden önce `doctor.mjs` ve `workspace.mjs --ensure` çalıştır; ffmpeg ve Playwright’ın doğru bulunduğunu doğrula.
- **Özgünlük:** Fingerprint kaydını tut; her yeni tasarımı en az dört boyutta önceki projelerden farklı planla.
- **Mobil yayın:** Telefon düzenini ve gerçek scroll akışını cihazda test et; reduced-motion ve klavye erişimini ayrıca kontrol et.
- **Maliyet kontrolü:** Görsel üretiminden önce asset planını onayla; KIE API kullanımını sınırla veya kendi görsellerini kullan.

## Alternatifler
- **GSAP resmi skills** — genel GSAP API’si ve animasyon desenleri için; tam sayfa tasarım metodolojisi gerekmiyorsa.
- **Framer Motion** — React içindeki daha küçük arayüz animasyonları için.
- **Webflow/Framer** — kodlama ajanı yerine görsel editör istiyorsan.
- **Remotion** — web sayfası yerine programatik video üretmek için.

## Karar özeti
- ✅ **Kullan:** Ajanla görsel olarak iddialı ve sayfaya özgü scroll deneyimleri üretmek, tasarım/kurulum sürecine zaman ayırmak istiyorsan.
- ❌ **Kullanma:** Basit ve düşük hareketli landing page’i hızlıca yapmak veya kanıtlanmış çapraz platform iş akışı arıyorsan.
