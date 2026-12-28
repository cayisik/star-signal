# firing-order — terminalden sürülen, her motor sesini örnek (sample) kullanmadan C++ ile canlı simüle eden tek dosyalık motor ses laboratuvarı

**Repo:** https://github.com/Meenic/firing-order · **Dil:** C++ · **Lisans:** MIT

## Ne işe yarar?
Firing Order, terminalde (en az 80×24) gerçek motoru sürüyormuş gibi gazlayabildiğiniz bir oyuncak/simülatordur; her ses önceden kaydedilmiş örnekler yerine C++'ta saniyede 96.000 kez canlı simüle edilir — silindir hacmi, basınç, sıcaklık, supap zamanlaması, yanma, egzoz basınç dalgaları ve şanzıman/debriyaj yükü modellenir. V8 burultusu ateşleme düzeninden, boxer gümbürtüsü eşit olmayan egzoz boylarından kendiliğinden çıkar. Aynı tek kaynak dosya kendi oyununuzda kütüphane olarak da gömülebilir ve WAV dosyası üretebilir.

## Kullanım alanları
- Terminalde motor gazlama: pedallar, vites, debriyaj, launch control, otomatik vites/otomatik sürüş, mikrofon konumu değiştirme
- Motor kataloğu turu: V8/V10/V12, turbo altı, ralli beş silindir, TDI, superbike, rotary, dizel kamyon, radyal uçak ve savaş uçağı V12
- Ses dosyası üretimi: `./firing-order --render 6 v10.wav 30`, kabin mikrofonuyla aynı motor, tüm motorları toplu render (`--render-all`)
- Oyununuzda motor sesi motoru: `FIRING_ORDER_NO_APP` ile tek dosyayı include edip ses kartı thread'inde (`hold`/`render`, kilitsiz ve tahsissiz) örnek doldurma
- Kendi motorunu ekleme: `makeEngines()` içinden bir kaydı kopyalayıp ateşleme düzeni, hacim, boru boyları ve devir sınırını değiştirme
- Windows'ta gamepad ile sürüş: XInput üzerinden Xbox/DualShock eşlemeleri, analog gaz/fren/debriyaj

## Avantajlar
- Örnek yok, fizik var: 96.000 simülasyon/sn; burultu, gümbürtü ve tekleme gibi karakterler ateşleme düzeni ve egzoz geometrisinden türediği için yeni motorlar da tutarlı duyulur
- Tek dosya, sıfır üçüncü taraf kütüphane: CMake ya da tek satır derleme komutu (Linux g++, macOS clang++ AudioToolbox, Windows cl) yeterli; optimizasyon uyarısı ve `--test` kendini sınama dahil
- Gömülebilir API açıkça belgelenmiş: audio thread kuralları, kilit yok/tahsis yok uyarısı, `warmStart`, `click` (vites sesi), `setFiring` (tekleme) pratik örnek kodla verilmiş
- Platform kapsama pratik: hazır sürümler Windows/macOS/Linux için, her biri küçük ve bağımlılıksız; Linux'ta ALSA (libasound2) notu ve terminal klavye uyarısı açık
- Topluluk ve sürüm disiplini: 14 katkıcı, 88 fork, 482 yıldız; 23 Aralık'ta açılıp 26 Aralık'ta v1.4.0 çıkmış, yol haritası (ROADMAP.md) ve CONTRIBUTING.md repoda
- Dürüst sınır beyanı: "fiziksel olarak basitleştirilmiş; hedef mühendislik doğruluğu değil inandırıcı ses" README'de açıkça yazıyor

## Dezavantajlar
- İmzalı değil: macOS'ta `xattr -c firing-order` gerekir, Windows SmartScreen "More info → Run anyway" ister — gatekeeper/sertifika güveni yok
- Terminal sürtünmesi: en az 80×24 terminal, Linux/macOS'ta tuş bırakmayı bildiren terminal şart (kitty/Ghostty/foot sınıfı); tuşları aynı anda basamayan terminallerde launch control çalışmaz
- Çok yeni, tempo tek noktada: 23 Aralık'ta açıldı, 1.4.0 ara sürüm; Claude Opus 5.6 ile yazıldığı beyan ediliyor, işitmeyen modelin ölçümle ayarlama yaptığı söyleniyor — ses zevki nesnel değil
- Optimizasyonsuz derleme yavaş kalabilir: canlı ses için `-O2` şart, README de uyarıyor; gömülü kullanımda audio thread kurallarına uymazsan takılma/çıtırtı riski
- Açık issue'lar sürüyor: 3 açık issue var, yol haritası (ROADMAP) uygulanmayı bekleyen vaatler içeriyor olabilir; Windows gamepad dışı platformlarda gamepad desteği belgelenmemiş
- Tek dosya tavanı: kolaylık aynı zamanda sınır; büyük motor detayları ve yeni platform ses arka uçları (backend) tek dosyada şişirme riski taşır

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **482** · Fork: **88** · Açık issue: **3** · Son commit: [2026-12-27](https://github.com/Meenic/firing-order/commit/2c9e30d9bfacd1dd0361341036bdf7c3bc95d440) · Son sürüm: [v1.4.0](https://github.com/Meenic/firing-order/releases/tag/v1.4.0) (2026-12-26) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/Meenic/firing-order)
- Değerlendirme (2026-12-27): **aktif** — 23 Aralık'ta açıldı, 26 Aralık’ta v1.4.0 ve 27 Aralık’ta yeni commit var; 14 katkıcı ve 88 fork ile beş repo içindeki en kalabalık topluluk bu.

## Best practices
- **Senaryo:** İlk çalıştırma ve ses kontrolü → **Nasıl kullanılır:** Sürümü aç, en az 80×24 terminalde `./firing-order` koş, `G` (otomatik vites) + `W` ile sür; macOS'ta önce `xattr -c firing-order`, Windows'ta SmartScreen uyarısını bilinçli geç
- **Senaryo:** Kendi motorunu ekliyorsun → **Nasıl kullanılır:** `makeEngines()` kaydını kopyala, ateşleme düzeni/hacim/pipe boyları/kırmızı çizgiyi değiştir; seslilik otomatik ayarlanır, sonra `--list` ve `--test` ile doğrula
- **Senaryo:** WAV üretmek istiyorsun → **Nasıl kullanılır:** `--render <no> out.wav <sn>` ile tek motor, kabin için ikinci parametreyi `2` yap; tüm katalog için `--render-all sounds 30` koştur
- **Senaryo:** Oyuna gömmek istiyorsun → **Nasıl kullanılır:** `FIRING_ORDER_NO_APP` ile include et, motoru ses thread'i dışında kur, `warmStart` çağır; arabandan `rpm/gas` atomik değişkenleri yaz, her callback'te `hold` + `studio.render` çağır (kilit/tahsis yok)
- **Senaryo:** Terminalde tüm pedallar çalışmıyor → **Nasıl kullanılır:** Linux/macOS'ta key-release bildiren terminale geç (kitty/Ghostty/foot ya da WezTerm `enable_kitty_keyboard=true`); değilse launch control'ün neden devre dışı kaldığını anla

## Alternatifler
- **Gerçek motor örnek paketleri/ses modları** — oyun videona hazır, kaydedilmiş gerçekçi motor sesi istiyorsan; canlı simülasyonun parametre kontrolü yok
- **BeamNG.drive / Assetto Corsa türü araç simülasyonları** — tam araç fiziği ve pistiyle sürüş istiyorsan; tek dosyalık gömülebilir motor sesi yok
- **Kendi DSP sentezin (örn. Faust tabanlı)** — motor sesini tamamen kendi hattına uydurmak istiyorsan; firing order/egzoz fiziğini sıfırdan kurma maliyetini sen ödersin
- **Ynsta/örnek tabanlı motor ses motorları** — WAV döngüleriyle hızlı prototip istiyorsan; tekleyerek yanma gibi canlı davranışlar yok

## Karar özeti
- ✅ **Kullan:** Terminalde gazlayıp gerçek sürüş hissi alacak, WAV üretecek ya da tek dosyalık C++ motor sesini oyununa gömeceksen; yeni motorları parametreyle deneyeceksen.
- ❌ **Kullanma:** İmzalı, kurumsal destekli bir ürün bekliyorsan; ses zevkini nesnel testlerle kanıtlanmış sayıyorsan; ya da küçük terminal/gamepad sürtünmesini göze alamıyorsan.
