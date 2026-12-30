# photocraft — Photoshop'un düzenini ve PSD dosyalarını koruyan, sıfırdan saf Rust ile yazılmış açık kaynak fotoğraf düzenleyici

**Repo:** https://github.com/storytold/photocraft · **Dil:** Rust · **Lisans:** Apache-2.0

## Ne işe yarar?
PhotoCraft, Adobe Photoshop'un "temiz oda" (clean-room) yeniden yazımı: menüler, kısayollar, paneller ve araçlar Photoshop'takine benzer; katmanlar, maskeler, 16 canlı ayar katmanı, katman stilleri, metin, vektör şekiller, fırçalar ve gerçek `.psd` dosyalarını okuma/yazma sunar. Electron değil, tamamen yerel Rust uygulaması; GPU sentezi wgpu (Metal/Vulkan/DX12/WebGPU) üzerinde, çevrimdışı çalışır, abonelik ve hesap gerekmez. macOS, Windows, Linux, FreeBSD ve kendi sunucunda barındırabileceğin WebAssembly (tarayıcı) sürümü var. Her eylem bir komut olduğu için aynı motor GUI, CLI, JSON kontrol kanalı ve MCP sunucusundan sürülebilir.

**Kurulum notu.** [Cargo.toml](https://github.com/storytold/photocraft/blob/6b06462afe9f6871aa33aaf60be83b26f4c0d745/Cargo.toml) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `Rust 1.95`. Bağımlılık bildiriminde `craft`, `craft-font-catalog`, `craft-font-manager`, `craft-tracked` ve `craft-ui-macros` yer alıyor.

## Kullanım alanları
- Photoshop düzenine alışkın kullanıcının aboneliksiz, çevrimdışı fotoğraf/grafik düzenleme denemesi (katmanlı PSD açıp düzenleyip dışa aktarma)
- `.psd` dosyalarını açma, katman/maske/ayar katmanı yapısını koruma ve geri kaydetme (projenin kendi ölçümüne göre 309 test dosyasından 307'si yeniden kaydetmede aynı görünüyor)
- Toplu görüntü işleri: CLI/MCP üzerinden eğri, bulanıklaştırma, format dönüşümü gibi işlemleri betikle çalıştırma
- Gizlilik gereken işler: akıllı seçim (Select Subject, Object Selection) bulut yerine yerelde çalışıyor
- Rust/WASM ile masaüstü editör mimarisi incelemek, ArtCraft ailesindeki diğer "Craft" uygulamalarına katkı/evrim izlemek

## Avantajlar
- Photoshop uyumu iddiasında eşi yok: ⌘J'den ⇧⌘D'ye kısayollar, 72 araç, 16 ayar katmanı, katman stilleri ve PSD gidiş-dönüşü
- Tamamen yerel ve açık kaynak: hesap/abonelik yok, API lisansı Apache-2.0 (README rozeti MIT OR Apache-2.0 diyor), her platformda yerli paketler
- Otomasyona açık: ~990 kayıtlı komut; CLI ve MCP ile ajanlar/betikler aynı motoru sürebiliyor
- Hızlı çekirdek: GPU sentez, çok çekirdekli filtreler; inceleyenler kutu bulanıklaştırma/gauss/seviyelerde referans formüllere yakın sonuçlar buldu
- Çok hızlı gelişim: 30 Eylül 2026'da açıldı, 3 aydan kısa sürede ~85K yıldız, neredeyse günlük sürüm/commit

## Dezavantajlar
- **Erken alfa, kendi beyanı:** Projenin ROADMAP'i "gerçek iş için hazır olma ~%45", özellik genişliği ~%76 diyor; günlük profesyonel işte Photoshop'un yerini tutmuyor
- **PSD sınırları:** Karmaşık dosyalar ve bazı katman stilleri (örn. bağımsız testte gölgenin PSD'ye yazılıp yazılmadığı belirsiz) sorun çıkarabilir; yazdığı PSD'ler Photoshop tarafından her zaman güvenilir kabul edilmiyor
- **Ekosistem boş:** Üretken yapay zekâ özellikleri, Camera Raw, UXP/classifier eklenti ve aksiyon uyumluluğu yok; 15 araç eksik, tipografi derinliği zayıf
- **Platform/uç sorunları:** Linux'ta dosya iletişim kutusu için xdg-desktop-portal gerekir (yoksa kaydedemezsin); Wayland sürükle-bırak açılmıyor; web sürümü otomatik kaydetme/çökme kurtarma sunmuyor, CJK yazı tipi pakete dahil değil (Çince menüler kutucuk olabilir)
- **Bakım riski:** Sadece Eylül 2026'dan beri var, ~6.223 açık issue/PR; akıllı seçim kalitesi Photoshop'un çok gerisinde raporlanıyor, çıktı piksel piksel Photoshop ile aynı değil — "komut var" ile "davranış aynı" farklı şeyler, proje de bunu kendi ölçtüğünü kabul ediyor

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **85.460** · Fork: **14.811** · Açık issue/PR: **6.505** · Son commit: **2026-12-22** · Son sürüm: **v0.24.6** (2026-12-10) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit ve push 2026-12-22, son sürüm 2026-12-10 (v0.24.6, 2026-12-10); 30 Eylül 2026'da açılan proje hâlâ "early alpha" ve 6.505 açık issue/PR taşıyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/storytold/photocraft/commits/6b06462afe9f6871aa33aaf60be83b26f4c0d745/) 2026-12-29 ile 2026-12-30 arasındaki 2 ayrı güne dağılıyor. Bunların 25 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

## Best practices
- **Senaryo:** PSD teslimini denetleme → **Nasıl kullanılır:** Orijinali yedekle, PhotoCraft'ta aç, katman/maske/ayar yapısını kontrol et, .psd olarak kaydet ve sonucu Photoshop'ta (ya da Photopea'da) geri açıp karşılaştır.
- **Senaryo:** Toplu temel düzenlemeler → **Nasıl kullanılır:** GUI yerine `photocraft-cli` ile betik çalıştır; önce tek dosyada eğri/levels çıktısını piksel karşılaştırması yap, sonra partiyi başlat.
- **Senaryo:** Photoshop alışkanlığını taşıma → **Nasıl kullanılır:** Kısayolları yeniden öğrenme; ⌘J/⇧⌘D gibi kas hafızan aynen çalışır, eksik araçları ROADMAP/parity listesinden önceden kontrol et.
- **Senaryo:** Linux'ta kurulum → **Nasıl kullanılır:** Başlamadan önce `xdg-desktop-portal` + GTK/KDE/GNOME yedeğini kur; Wayland yerine XWayland oturumunu dene, dosya açmayı menüden yap.
- **Senaryo:** Hassas görseller → **Nasıl kullanılır:** Bulut tabanlı editör yerine yerel sürümü kullan; akıllı seçim ve filtreler cihazda kalır, web sürümünde otomatik kaydetme olmadığını unutma.

**Uygulama örneği.** Katman maskesi ve düzenlenebilir metin içeren bir PSD kopyasını açıp kaydedin. İlk görüntü aynı görünse bile metnin yeniden düzenlenebildiğini ve maskenin bağımsız kaldığını kontrol edin.

İlgili kaynak — [ACCESSIBILITY.md](https://github.com/storytold/photocraft/blob/6b06462afe9f6871aa33aaf60be83b26f4c0d745/ACCESSIBILITY.md).

## Alternatifler
- **GIMP / Krita** — olgun, günlük iş için güvenilir açık kaynak düzenleme istiyorsan (özellikle resim/RAW işlerinde)
- **Photopea** — kurulum yapmadan tarayıcıda PSD ile çalışmak istiyorsan; yıllardır olgun, çevrimiçi abonelik modeli var
- **Affinity Photo** — profesyonel, tek seferlik satın alımlı Photoshop alternatifi (Linux'ta Wine üzerinden)
- **Adobe Photoshop** — Camera Raw, üretken yapay zekâ, eklenti ekosistemi ve piksel birebir uyum şartsa

## Karar özeti
- ✅ **Kullan:** Photoshop düzeninde ücretsiz/çevrimdışı bir editör denemek, PSD yapısını incelemek, CLI/MCP ile toplu temel düzenlemeler yapmak veya Rust/WASM editör mimarisine katkı vermek istiyorsan.
- ❌ **Kullanma:** Müşteri teslimleri, karmaşık PSD değişimi, Camera Raw/eklenti/üretken yapay zekâ gerektiren profesyonel akışlar veya "kur ve unut" olgunluğu arıyorsan — proje kendi ifadesiyle henüz erken alfada (≈%45 hazır).
