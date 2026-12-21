# vodka — GTA VI'nın Xbox Series sürümünü Windows PC'de D3D12 üzerinden çalıştıran resmî olmayan uyumluluk katmanı

**Repo:** https://github.com/skuza-oss/vodka · **Dil:** HLSL (Rust + TypeScript ağırlıklı) · **Lisans:** GPL-3.0

## Ne işe yarar?
VODKA, `larp` (LarpCity) projesinin çatalı olan bağımsız bir Windows x64 uyumluluk katmanıdır: kullanıcının kendi sağladığı Xbox Series oyun kopyasını (topluluk açıklamalarına göre GTA VI; README oyunun adını anmaz) Direct3D 12 üzerinden PC'de çalıştırır. Repo ve sürüm ZIP'leri oyun dosyası, SDK veya asset içermez; shader çevirisi ve el yazımı HLSL değiştirmeleriyle (25 binden fazla doğrulanmış program) kare hızını, VRAM kararlılığını ve PC kurulumunu kolaylaştırmayı hedefler. Yanında Tauri tabanlı tek pencereli bir başlatıcı gelir: Series S / Series X / PS5 Pro profilleri, DLSS/FSR/XeSS, kare üretimi, HDR, ultrawide, klavye-fare, mod klasörü, DLSS 5 Neural Rendering (deneysel), Linux için deneysel Proton/Wine yolu.

## Kullanım alanları
- Xbox Series sürümüne sahip olan PC oyuncusunun oyunu 1080p/1440p/4K'da DLSS/FSR ve kare üretimiyle oynaması
- Series S / Series X / PS5 Pro kalite profilleri arasında karşılaştırma yapmak, F9/F10 ile FPS, kare süresi ve hitching ölçmek
- Ultrawide (21:9/32:9) monitörde HUD ölçekli oyun, HDR kalibrasyonu, klavye-fare ve kol düzeni özelleştirmesi
- Offline shader ön-ısıtma (`prepare-shaders`) ve kalıcı shader cache ile güncelleme sonrası bekleme süresini kısaltmak
- Mod (.dll/.asi) ve VISE/Luau eklentileriyle topluluk düzeltmelerini denemek (yalnız güvenilir kaynaklardan)
- Uyumluluk katmanı geliştiricileri için HLSL shader çevirisi, D3D12 descriptor/VRAM yönetimi ve PSO derleme tekniklerine açık kaynak referans

## Avantajlar
- Çok aktif gelişim: 15 günde 515 commit, 47 sürüm; fork 2 gün önce v0.8.0'da PS5 Pro profili, RDNA 4 çökme düzeltmeleri, VRAM tahmini, 120 FPS sınırı ve 13 dil getirdi
- Zengin başlatıcı: otomatik runtime kurulumu (D3D12 Agility SDK, DLSS, FSR, Streamline, SDL3), sistem sağlığı önerileri, sürüm geri alma, kayıt yedeği/aktarımı, oyun içi ayar menüsü
- Performans iddiaları ölçülebilir rapordan geliyor: geliştiricinin RTX 3070 testinde LarpCity'ye göre şehirde +%19,7, CPU frame prep -%38; kare süresi/VRAM metrikleri şeffaf yayınlanıyor
- GPL-3.0 ve upstream kredileri (LarpCity, VIctory, VI-Ultrawide, MFG-Unlocker vb.) düzgün; kaynaktan derleme ve test scriptleri (`check.ps1`, `build-release.ps1`) mevcut
- SHA-256 doğrulamalı indirmeler, WebView2 gerektirmeyen CLI, portable kurulum ve mirror desteği

## Dezavantajlar
- Proje 15 günlük ve çok hızlı kırılıyor: 15 günde 47 sürüm, 48 saatte birden fazla RC; güncellemeler shader cache yeniden derlemesi ve ilk açılışta uzun bekleme getirebiliyor
- Hukuki/ToS riski: oyunun Xbox Series kopyasının nasıl edinildiği kullanıcıya bağlı; konsol yapısını PC'de çalıştırmak lisans şartlarıyla çelişebilir, repo bu konuda yalnızca "dosya içermiyor" diyor
- Büyük issue/PR yükü: 2.086 açık issue + 1.258 açık PR; en çok konuşulan sorunlar sürüşte doku geç yüklenmesi/donma (#1896), "device removed / device hung" çökmeleri (#715, #165, #2716), Linux/Proton ve AMD kararsızlığı (#1050)
- Donanım kapısı yüksek: RTX veya RDNA 2+ Radeon, 8 GB+ VRAM, SM 6.6 / D3D12 Tier 3 / DXR, Windows 10/11 x64 + AVX2; AMD Radeon ("deneysel") ve Linux hâlâ çökebiliyor, öneri "FSR ve kare üretimini kapat"
- Tek bakımcı (skuzadev) etrafında toplanmış 12 katkıcı; benchmark'lar ağırlıklı geliştiricinin kendi RTX 3070 ölçümü (1080p'de 30-42 FPS bandı), bağımsız test yok, düşük donanımda "60 FPS" beklentisi yanıltıcı
- Kapalı kodlu runtime indirir ve `.dll` mod yükler; modlar dosyalara erişip kod çalıştırır, "PC recommendations" yönetici onayı ve yeniden başlatma ister — güvenlik yüzeyi geniş

## Repo sağlığı
- **Canlı (2026-12-21):** Yıldız: **16.583** · Fork: **1.964** · Açık issue: **2.086** (+ 1.258 açık PR) · Son commit: **2026-12-19** · Son sürüm: **v0.8.1** (2026-12-19; ön sürüm v0.9.0-rc.4 aynı gün) · 47 sürüm, 515 commit, ~12 katkıcı
- Değerlendirme: **aktif** — 6 Aralık 2026'da açıldı, 15 günde ~16,6K yıldız; neredeyse günlük commit/sürüm, arşivli değil, ancak issue/PR birikimi ve kırıcı değişim temposu yüksek.

## Best practices
- **Önce doğrula, sonra kur:** Yalnız resmî GitHub Releases (veya `git.gtahub.st/skuza/vodka` mirror'ı) kullan; `vodka-win64.zip` ya da `VODKA-Setup.exe` SHA-256'sını `SHA256SUMS.txt` ile karşılaştır. Oyun klasörünü ZIP'in dışına aç, ayarlar/save/cache yollarını **Settings → Launcher → Folders**'dan ver.
- **Güvenli başlangıç ayarı:** RTX 3070 sınıfı 8 GB kartta Series S profili + 1080p + DLSS Quality, kare üretimi kapalı ve F9/F10 overlay açık başla; VRAM hedefi aşılmıyorsa FG'yi 2x'e çıkar. AMD'de FSR ve FG kapalı başlayıp `LARP_AMD_GLASS_PREPASS=0` dene.
- **Çökme avı:** Tekrarlayan "device removed/hung"da **Settings → Advanced → GPU crash diagnostics**'i yalnız geçici aç, `LARP_D3D12_DRED=hw` ayarla, launcher log'unda `host GPU failure`, `page fault at` ve `hitch: frame interval` satırlarını ara; System → Health → PC recommendations (page file, HAGS, sürücü, overlay'ler) önerilerini uygula.
- **Güncelleme disiplini:** Shader cache dizinini silme; v0.8.x'te NVIDIA shader'larının %99,25'i yeniden kullanılabiliyor. Kararlılık için `v0.8.1`'de kal, RC'leri ayrı test klasöründe dene; sorun çıkarsa **Settings → Launcher → Version → Other versions** ile v0.4.15+ bir sürüme dön ve özel ayar/shader'ları yedekle.
- **İlk açılış beklemesini yönet:** `.\vodka.exe prepare-shaders 'F:\Games\Xbox Series Title' --pipelines` ile shader'ları önceden çevir; portable kullanımda `vodka-launcher.exe` yanına boş `vodka-portable.txt` koyup `vodka.exe config` ile aktif `LARP_DATA_DIR`/`LARP_CACHE_DIR` yollarını doğrula.
- **Mod hijyeni:** `.dll`/`.asi` modları yalnız güvenilir kaynaktan `mods` klasörüne kopyala, oyun kapalıyken aç/kapat; sorun ayıklarken `LARP_NO_MODS=1` ile modları devre dışı bırak. Linux'ta deneysel yolu (Proton/umu veya Wine) ayrı prefix'te tut.

## Alternatifler
- **LarpCity (`larpcity/larp`)** — upstream proje; VODKA'nın performans/kullanıcı deneyimi özelliklerine ihtiyacın yoksa veya AMD'de daha olgun bir yol arıyorsan
- **CNF-larp-GTA-6 (`roystonfernz21`)** — VODKA'nın kaynak tabanı; konsol benzeri sade davranış ve topluluk düzeltmeleri yeterliyse
- **Community Enhanced larp (`gamingwithhomie/larp`)** — ekran efektleri, kayıt kurtarma ve kararlılık yamalarını isteyen kullanıcılar için
- **`vodka-rdna` / `justr4mzi/vodka-amd`** — AMD Radeon kartlarda deneysel düzeltmeleri öne almak için (yine deneysel)
- **Darner (TrustNo1)** — VODKA'nın klavye-fare/nişan ve benchmark temeli; sadece girdi/performans odağı yeterliyse
- **Resmî PC sürümünü beklemek** — hukuki ve kararlılık riski sıfır olsun isteniyorsa tek gerçek alternatif

## Karar özeti
- ✅ **Kullan:** Oyunun Xbox Series kopyasına sahipsen, RTX (tercihen 3070+/8 GB+) bir Windows PC'n varsa ve D3D12/SM6.6 bilgisi olan meraklı biriysen; en yeni performans, ultrawide/HDR ve hazır başlatıcı deneyimini denemek istiyorsan; sorunları log/overlay ile takip edip geri dönmeye razıysan.
- ❌ **Kullanma:** Oyunun konsol kopyasını yasal olarak sağlayamıyorsan veya lisans şartları konusunda tereddütlüysen; AMD Radeon/Linux'ta kararlı bir deneyim arıyorsan (deneysel); tek bakımcı ve 2 binden fazla açık issue varken uzun ömürlü/istikrarlı oyun kurulumu istiyorsan; haftalık kırıcı güncelleme ve shader yeniden derleme kabul etmiyorsan.
