# DigUp — Dosyalarını içeriklerine göre arayan, tamamen cihaz üstü çok kipli semantik arama (Mac / Windows / Linux)

**Repo:** https://github.com/ARahim3/DigUp · **Dil:** Swift (+ Rust, Tauri, JavaScript) · **Lisans:** MIT

## Ne işe yarar?
Bilgisayarındaki fotoğraf, PDF, belge, ses, video ve kodu **ne gösterdiklerine/ne söylediklerine göre** arıyor. Google DeepMind'ın EmbeddingGemma 2 modelini (740M parametre, 768 boyutlu ortak uzay, 100+ dil) cihaz üstünde llama.cpp ile çalıştırıp her dosyayı vektöre çeviriyor; tek bir SQLite dosyasında vektör + anahtar kelime indeksi tutuyor. "Bir videoda zebra geçtiği an", "podcast'te uyku konuşulan dakika", "kira sözleşmesindeki evcil hayvan maddesi" gibi doğal dil sorguları sonucu doğru sayfaya/dakikaya/kareye açıyor. Ajan özelliği yok; amaç Spotlight/Windows Search'ün bulamadığı "içerik" araması.

## Kullanım alanları
- Fotoğraf/screenshot arşivinde "plajda köpek olan fotoğraf" gibi içerik araması.
- PDF ve taranmış belgelerde anlam bazlı madde bulma (hukuk, sözleşme, rapor).
- Podcast/ses kayıtlarında konuşulan konuyu dakikasıyla bulma; videoda sahneyi açma.
- Çok dilli çalışma: İngilizce sorguyla Bengalce/Arapça not bulma (ve tersi).
- Kod araması: "code: retry a failed call with backoff" ile fonksiyonu adı ne olursa olsun bulup editörde satırında açma.
- Gizlilik önemliyse bulut/telemetri olmadan yerel arama; offline çalışma.

## Avantajlar
- **Gerçek çok kipli arama:** aynı indekste görüntü, PDF sayfası, ofis belgesi, ses penceresi (30 sn), video karesi ve kod; tek sorguyla hepsini sıralıyor.
- **Cihaz üstü ve özel:** dosyalar yüklenmiyor, hesap/telemetri yok; yalnızca model indirme ve günlük güncelleme kontrolü için ağa çıkıyor (kapatılabilir).
- **Platform entegrasyonu:** sonucu doğrudan sayfa/dakika/satırda açıyor (QuickTime/IINA/Preview, VLC/mpv, Zed/VS Code/Cursor/JetBrains…); menü çubuğu/tepsi, global kısayol (⇧⌘Space / Ctrl+Shift+Space).
- **Hibrit arama:** vektör benzerliği + tam kelime indeksi; fatura numarası, hata kodu gibi şeyler birebir eşleşiyor.
- **Makul mühendislik:** model ayrı süreçte çalışıp iş bitince kapanıyor; Mac'te Metal, Windows/Linux'ta Vulkan/CPU; artımlı indeksleme ve indeks sürüm/vektör uyum testi var.
- **Açık ve dürüst dokümantasyon:** MIT, 4 CI iş akışı, evals, testler; README sınırları (865 MB model, ilk geçiş süresi, platform farkları) saklamıyor; 20,7 bin indirme, 6,2 bin yıldız.
- **Kurulum kolay:** macOS DMG + Homebrew cask, Windows kurulum paketi, Linux .deb/AppImage; otomatik güncelleme.

## Dezavantajlar
- **Beta ve tek bakımcı:** Windows/Linux hâlâ `v0.7.0-beta.3` (Mac 0.6.2); 73 açık issue, 18 açık PR; son commit **26 Ekim 2026** — 10 gündür sessiz. 17 günde 204 commit atılmış, sonra durulmuş.
- **Mac'te Apple Silicon + macOS 14 zorunlu:** Intel Mac desteği yok; eski Mac'lerde çalışmaz.
- **Windows/Linux eksikleri:** screenshot içindeki yazı okuma (OCR) yok, eski .doc/RAW/SVG yalnızca Mac'te; Windows kurulumu imzasız (SmartScreen "bilinmeyen uygulama" uyarısı).
- **Ağır kaynak kullanımı:** 865 MB model indirmesi; indeks ayrıca yer kaplıyor (llama.cpp kod indeksi ~130 MB); CPU-only makinede fotoğraf başına ~5 sn, büyük arşivde ilk geçiş saatler sürebilir; pil/CPU tüketimi.
- **Kalite dile ve platforma göre değişiyor:** model her dilde eşit güçlü değil; CJK dillerinde kelime bölme yok; Windows'ta İngilizce dışı sorgularda yanlış eşleşme/yanlış video zamanı bildirildi (#186). README de yalnızca İngilizce, Bengalce ve Arapça ile test edildiğini söylüyor.
- **İndeks şifrelemesi belirtilmiyor:** tek SQLite dosyası yerelde; disk şifreleme (FileVault/BitLocker) yoksa kişisel veriler okunabilir kalır. Kurumsal uyumda bu sorulmalı.
- **Gizlilik yine de %100 değil:** model Hugging Face'ten iniyor, güncelleme kontrolü günlük; ağ trafiği ve tedarik zinciri (imzasız Windows paketi, otomatik güncelleme) ayrıca değerlendirilmeli.
- **Kapsam dışı:** bulut senkronizasyonu, mobil, ekip/paylaşım, sunucu modu yok; tek makine, tek kullanıcı. Resmî olmayan sitelerden indirme uyarısı da marka taklidi riskine işaret ediyor.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **6.620** · Fork: **528** · Açık issue/PR: **102** · Son push: 2026-10-26 · Son sürüm: **v0.6.2** (2026-10-21)
- Son commit: **26 Ekim 2026** · Yıldız: **6.247** · Fork: 494 · İzleyici: 22 · Açık issue: **73** (91 sayısı PR'lar dahil) · Açık PR: **18** (birleşmiş: 10)
- Son sürüm: **v0.7.0-beta.3 (22 Ekim 2026, Windows/Linux)**, Mac **v0.6.2 (21 Ekim)**; toplam 6 sürüm · 204 commit · 13 katkıcı · ~16 MB repo · 20.769 indirme
- İlk commit: 9 Ekim 2026 · Değerlendirme: **aktif ama erken beta** — hızlı başladı, 10 gündür commit yok; tek bakımcı ve beta etiketiyle üretim için riskli.

## Best practices
- **Senaryo:** Denemek → **Nasıl kullanılır:** Önce küçük bir klasör seç (ör. Downloads'ın bir alt klasörü), kurulumun verdiği süre tahminini not et; ilk geçiş bitmeden tüm diski eklemeyin.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Disk şifrelemesini (FileVault/BitLocker) aç; `.ssh`, anahtar, parola ve build/log klasörlerini hariç tut; kod aramasını yalnızca gereken repolarda etkinleştir.
- **Senaryo:** Pil/performans → **Nasıl kullanılır:** Sürekli değişen klasörleri (log, veritabanı, build çıktısı) indeksten çıkar; ilk geçişi fişe takılıyken yap; Mac'te Metal, Windows/Linux'ta Vulkan'ın seçildiğini ayarlardan doğrula.
- **Senaryo:** Arama kalitesi → **Nasıl kullanılır:** Anlam sorgusu + tam kelimeyi birlikte kullan ("fatura 2026-114" gibi); sonuç açılmıyorsa dosya türünü ve platform farkını kontrol et (OCR yalnızca Mac'te).
- **Senaryo:** Güncelleme/güvenlik → **Nasıl kullanılır:** Yalnızca GitHub Releases veya digup.arahim.dev'den indir; Windows'ta imzasız kurulumu kabul etmeden önce hash/kaynak doğrula; otomatik güncellemeyi kontrollü kullan.
- **Senaryo:** Kaldırma/temizlik → **Nasıl kullanılır:** macOS'ta uygulamayı sil + `~/Library/Application Support/DigUp`; Linux'ta `sudo apt remove dig-up` + `~/.local/share/digup`; indeks ve model bu klasörlerde.

## Alternatifler
- **Spotlight / Windows Search** — dosya adı, metin ve metadata; kurulu ve hızlı, içerik/anlam araması yok.
- **Everything (Windows)** — yalnızca dosya adı; anlık ama semantik değil.
- **Recoll / DocFetcher** — tam metin içerik araması; görüntü/ses/video anlamı yok.
- **DEVONthink (Mac)** — belge yönetimi + arama; ücretli, Mac-only.
- **Immich / PhotoPrism** — fotoğraf arşivinde yüz/nesne/konum araması; self-hosted, video/ses/belge kapsamı dar.
- **Copilot+ Recall (Windows)** — ekran anılarını arar; donanım şartı ve ciddi gizlilik tartışması.
- **Rewind / Screenpipe** — ekran ve toplantı kaydı hatırlama; dosya indeksi değil.
- **Khoj / özel AI arama** — belgeler üzerinde LLM destekli arama; kurulum ve model maliyeti daha yüksek.

## Karar özeti
- ✅ **Kullan:** Apple Silicon Mac'in varsa ve fotoğraf/PDF/ses/video arşivinde içerik araması istiyorsan; buluta dosya çıkmaması kritikse; çok dilli arşivin varsa; açık kaynak ve beta toleransın varsa; kod aramasını da tek araçta istiyorsan.
- ❌ **Kullanma:** Intel Mac'teysen; Windows'ta İngilizce dışı ağırlıklı çalışıyorsan (#186); büyük arşivi CPU-only makinede indeksleyeceksen; indeksin şifreli olması gerekiyorsa; kurumsal uyum/imzalı paket şartsa; kararlı sürüm ve düzenli bakım bekliyorsan (10 gündür commit yok, tek bakımcı).
