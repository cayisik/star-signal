# VectorCraft — saf Rust ile sıfırdan yazılmış, Illustrator arayüzünü taklit eden açık kaynak vektör çizim uygulaması

**Repo:** https://github.com/storytold/vectorcraft · **Dil:** Rust · **Lisans:** Apache-2.0 (README: MIT veya Apache-2.0)

## Ne işe yarar?
VectorCraft, Adobe Illustrator'ın düzenini, araçlarını, panellerini ve kısayollarını örnek alan bir vektör grafik editörü. ArtCraft ekibi tarafından klon kod kullanmadan saf Rust ile yazılıyor; macOS, Windows, Linux, FreeBSD ve tarayıcıda (WebAssembly) çalışıyor. Kalem/seçim araçları, Pathfinder, gradyanlar, Appearance paneli, gelişmiş tipografi, 3D Revolve, perspektif ızgarası, ölçülendirme araçları ve SVG/PDF/`.ai` alışverişi sunuyor. Öne çıkan farkı "ajan-uyumlu" olması: her menü, araç ve panel JSON kontrol kanalı ve MCP sunucusu üzerinden bir yapay zeka ajanının çizim yapmasına açık; ayrıca headless CLI ile toplu dışa aktarma var.

## Kullanım alanları
- Poster, sosyal medya görseli, simge, logo, bilimsel figür ve şema çizmek (ücretsiz Illustrator benzeri akış arayanlar için)
- Illustratordan gelen alışkanlıkları bırakmadan Linux/Windows/macOS'ta çalışan yerel vektör editörü istemek
- Yapay zeka ajanlarının (Claude Code vb.) MCP üzerinden canlı uygulamada çizim yapıp dışa aktarması
- Komut satırından (`vectorcraft-cli run --export`) taslakları toplu SVG/PDF/PNG'ye çevirmek
- Kod gibi sürüm kontrolüne girebilen okunur JSON `.vectorcraft` dosyalarıyla üretim hattı kurmak
- `.ai` (PDF uyumlu ve v7 katmanlı), Affinity (`.af`), PSD/PSB, DXF, EPS gibi dosyaları içe aktarıp SVG/PDF'ye dönüştürmek

## Avantajlar
- **Hızlı ve hafif:** Multithreaded SIMD render; proje sahibinin ölçümüyle 20.000 şekil tam retina çözünürlükte ~27 ms'de çiziliyor, arayüz 120 fps'te kalıyor. Bağımsız bir incelemede 4K'da 1.000 nesne 60 fps'te döndü, bellek ~152 MB
- **Sadık Illustrator alışkanlığı:** V/A/P/M/L gibi tuşlar ve Cmd+G, Cmd+7, Cmd+8 gibi komutlar Illustrator ile aynı; Inkscape'e göre geçiş maliyeti düşük
- **Sağlam geometri:** Tam (exact) eğri boolean'ları, sınırsız geri alma, round-trip testleri; "bu işlemi yapamıyor" diyalogları tasarımdan çıkarılmış
- **Geniş format desteği ve açık lisans:** SVG birinci sınıf, PDF/PDF-X, `.ai`, EPS, DXF, EMF/WMF, PNG/JPEG/WebP, PSD yazma, Affinity okuma; MIT/Apache-2.0
- **Ajan entegrasyonu:** MCP sunucusu ve JSON kontrol kanalı; bağımsız blog yazarları bir ajanın doğal dille figür çizip düzeltebildiğini raporladı
- **Çok hızlı gelişim:** 30 Eylül 2026'da açıldı; yaklaşık 3 ayda 12 bin yıldız, haftalık hatta daha sık sürüm

## Dezavantajlar
- **Henüz alfa:** README'nin kendi değerlendirmesi (30 Kasım 2026): menü/araç/varlıkların ~%96'sı var, özellik derinliği ~%79, "gerçek işe hazırlık" ~%65. Bu puanlar bağımsız değil, projenin kendi ölçümü
- **`.ai` alışverişi güvenilir değil:** Gerçek `.ai` dosyalarında katman yapısı, gizli alt katmanlar, gruplar ve fill-rule gibi özellikler kaybolabiliyor; gerçek dünya dosyalarında `XR` (even-odd) hatası gibi import bug'ları açık. Müşteriyle `.ai` round-trip yapacaklar için riskli
- **Eksikler:** 3D ve Materials'ın kalanı (Substance materyalleri, gölge/gelişmiş render), eski Illustrator JSX script'leri çalışmıyor; etkileşim sadakati (her aracın modifier/küçük davranışları) henüz tamamlanmadı; 30 Kasım 2026 README'sine göre 57 raster efektin tamamı var ama CMYK konusunda kaynaklar çelişiyor (bir inceleme yok diyor, bir kullanıcı renk seçicide CMYK gördüğünü yazıyor) — baskı öncesi kendin doğrula
- **Yüksek issue yükü:** 1.466 açık issue; çoğunluğu parity/bug etiketli, bir kısmı otomatik "ticket-craft" botundan geliyor. Küçük ve yeni bir ekipte bu hacim, her raporun hızlı kapanacağı anlamına gelmiyor
- **MCP kurulumu pürüzlü:** Bir Japon incelemesinde ajanlar MCP'yi çağırmak yerine kendi SVG'sini yazdı ya da tool çağrısında ayrıştırma hatası aldı; MCP yalnızca masaüstü/CLI'da, tarayıcı sürümünde yok
- **Platform pürüzleri:** Linux Wayland'da sürükle-bırak, pano ve tablet kalem basıncı sorunları sürüyor (XWayland iş görüyor); proje kendini "in active development" olarak işaretliyor, üretim istikrarı beklenmemeli

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **12.693** · Fork: **5.900** · Açık issue/PR: **1.417** · Son commit: **2026-12-22** · Son sürüm: **v0.27.0** (2026-12-21) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve push 2026-12-22, son sürüm v0.27.0 2026-12-21 çıktı; yıldız 5 günde 12.672 → 12.693'e yavaşça arttı, açık issue/PR 1.466 → 1.417'ye geriledi.

## Best practices
- **Illustratordan geçiş denemesi:** Önce yeni belgede çalış; mevcut `.ai` projelerini içe aktarıp katmanların ve efektlerin korunduğunu **kaydetmeden önce** kontrol et. Paylaşımı SVG/PDF üzerinden yap, `.ai`'yi yalnızca taraflar aynı sürümdeyse dene.
- **Ajanla çizim:** `cargo install --path apps/vectorcraft-cli --locked` ile CLI'yi kur, masaüstü uygulamayı `--control 7979` ile aç, MCP'yi `vectorcraft-cli mcp` olarak mutlak yolla kaydet. Ajanın doğrudan SVG yazması yerine tool şemasını (docs/mcp.md) bağlama vermesini doğrula ve sonucu uygulamada gözle.
- **Toplu dışa aktarma:** `vectorcraft-cli run --in dosya.vectorcraft --export out.pdf` veya `--export out.svg` ile render'ı CI/otomasyona koy; benchmark için `bench` alt komutunu kullan. `.vectorcraft` JSON olduğundan git diff'te okunur, şema değişimlerini sürümle birlikte izle.
- **Riskli işleri ayır:** Baskıya gidecek CMYK iş, karmaşık `.ai` girişi ve eski script bağımlılığı hâlâ Illustrator/Affinity'de kalsın; VectorCraft'ı SVG/PDF işleri, ekran görselleri, figürler ve ajan denemeleri için kullan.
- **Platform seçimi:** Windows/macOS'ta sorunsuz çalışır; Linux'ta tablet olmadan ve Wayland'da sürükle-bırak gerekiyorsa Preferences › Linux Display Server'ı X11 (XWayland) yap; Flatpak pano sorunu yaşarsan 0.25+ sürüm kullan.

## Alternatifler
- **Inkscape** — olgun, yıllardır oturmuş, SVG ikonik standart; Illustrator alışkanlığı yerine yeni akış öğrenmeye razı ve uzun soluklu proje istiyorsan
- **Affinity Designer** — baskıya hazır çıktı, CMYK ve profesyonel iş yükü için (Türkiye'de lisans fiyatına dikkat; 2025'ten beri ücretsiz sürüm seçenekleri var)
- **Adobe Illustrator** — müşteriyle `.ai` alışverişi, JSX script'leri, 3D/Materials ve Firefly zorunluysa; $22.99/ay
- **Penpot / Figma** — ekran arayüzü ve ekip işbirliği odaklıysa
- **Graphite** — düğüm tabanlı (prosedürel) yeni nesil vektör yaklaşımı ilgini çekiyorsa (hâlâ aday sürümde)

## Karar özeti
- ✅ **Kullan:** Ücretsiz, Illustrator'a alışkın olduğun arayüzde SVG/PDF tabanlı poster, ikon, şema, figür üretmek istiyorsan; Linux'ta yerel çalışan Illustrator benzeri bir editör arıyorsan; bir ajanın MCP ile canlı vektör editörünü sürmesini denemek veya CLI'dan toplu dışa aktarma yapmak istiyorsan.
- ❌ **Kullanma:** Müşterilerle `.ai` dosyası round-trip edeceksen, baskı öncesi CMYK/renk yönetimi kritikse, JSX script'lerine veya tam 3D/Materials desteğine bağlıysan; sıfır sürprizli, oturmuş bir yazılım ve düşük issue yükü arıyorsan; sadece tarayıcıda MCP destekli ajan çizimi bekliyorsan.
