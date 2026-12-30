# youtube-dl-gui (Open Video Downloader) — yt-dlp için Rust/Tauri tabanlı çapraz platform masaüstü arayüzü

**Repo:** https://github.com/jely2002/youtube-dl-gui · **Dil:** Rust (+ TypeScript/Vue) · **Lisans:** AGPL-3.0

## Ne işe yarar?
yt-dlp'nin komut satırı gücünü, komut satırına dokunmadan kullanmanı sağlayan bir masaüstü uygulaması. Windows, macOS (Intel ve Apple Silicon) ve Linux için hazır kurulum dosyaları var. Video veya yalnızca ses indirme, altyazı ve metadata kaydetme, çözünürlük/kare hızı/format seçimi, oynatma listesi indirme, dosya adı şablonları, akıllı kuyruk yönetimi ve çerezle kimlik doğrulama sunuyor. Uygulama ve yt-dlp otomatik güncelleniyor. v3'te Electron'dan Rust + Tauri + Vue 3 mimarisine geçilmiş.

**Kurulum notu.** [package.json](https://github.com/jely2002/youtube-dl-gui/blob/c402ee39c0eabab68934c48f8b787ff37a1577b0/package.json) içinde tanımlanan çalışma koşullarına bakın. Bağımlılık bildiriminde `@heroicons/vue`, `@sentry/vue`, `@tauri-apps/api`, `@tauri-apps/plugin-autostart` ve `@tauri-apps/plugin-clipboard-manager` yer alıyor. Paketin tanımladığı betikler arasında `dev`, `build`, `build:app` ve `build:isolation` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

## Kullanım alanları
- Kendi arşivin için video/ses indirmek (eğitim, konferans kaydı, izinli içerik).
- Oynatma listesi veya kanal arşivleme.
- Altyazı + metadata ile birlikte indirme (transkript çalışmaları için).
- Tarayıcı çerezleriyle erişim gerektiren kendi hesaplarındaki içerikleri indirmek.
- Komut satırı kullanmayan ekip üyelerine indirme yeteneği vermek.
- Toplu indirme kuyruğunu yönetmek (bant genişliği/CPU dengesi).

## Avantajlar
- **Gerçek bir GUI:** yt-dlp'nin gücünü, `--format` ve `-f` yazmadan kullanma imkânı; yeni başlayan için giriş eşiği çok düşük.
- **Çapraz platform ve native paketler:** `.exe`, `.dmg` (x64 + aarch64), AppImage, `.deb`, `.rpm`; ayrıca Homebrew cask ve WinGet.
- **yt-dlp otomatik güncelleme:** platformlar sık değiştiği için bu kritik; uygulama kendini ve indiricisini güncelliyor.
- **Hafif mimari:** Rust + Tauri, Electron'a göre belirgin şekilde düşük bellek ve küçük paket boyutu.
- **İşlevsel derinlik:** oynatma listesi, altyazı, metadata, çerez/basic auth/video şifresi, çıktı şablonları, bildirimler ve kısayollar.
- **Uzun geçmiş:** 2020'den beri, 38 sürüm; AGPL-3.0 ile açık kaynak.

## Dezavantajlar
- **Bakım yavaşlamış:** `main` dalındaki son commit **1 Ağustos 2026**, son sürüm **app-v3.2.1 (5 Temmuz 2026)**. Dependabot PR'ları birikmiş, merge edilmemiş — 3 aylık gerçek geliştirme trafiği yok.
- **96 açık issue ve güncel kırılmalar:** "app outdated", "invalid cookie file entry", "HTTP 403", "ffmpeg very slow", ses dili seçimi gibi kullanıcı sorunları yanıt bekliyor. yt-dlp ekosisteminde bakım gecikmesi doğrudan "artık çalışmıyor" demektir.
- **AGPL-3.0:** güçlü copyleft; ağ üzerinden hizmet olarak sunan türev ürünlerde kaynak açma yükümlülüğü doğar. Ticari/kapalı ürüne gömmek pratikte mümkün değil.
- **Yasal risk kullanıcıda:** telif korumalı içerik indirmek, platform hizmet şartlarını ihlal etmek ve bazı ülkelerde yasal yaptırım riski taşımak kullanıcının sorumluluğunda. README de sorumluluk kabul etmiyor.
- **Arayüz, CLI'nin tamamını kapsamıyor:** bazı format seçimi, filtreleme ve siteye özel ayıklar yalnızca yt-dlp CLI'da.
- **Harici ffmpeg bağımlılığı:** birleştirme/dönüştürme için gerekli; yavaşlık şikâyetlerinin bir kısmı buradan geliyor.
- **Derleme zinciri ağır:** Rust + Node + Tauri; repodan kendin derlemek isteyen için ~240 MB ve 419 dosya.
- **Az bakımcı:** 20 katkıcı, ama son dönemdeki commit'ler ağırlıklı olarak otomatik bağımlılık güncellemeleri.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **9.919** · Fork: **708** · Açık issue/PR: **112** · Son commit: **2026-08-01** · Son sürüm: **app-v3.2.1** (2026-07-05) · Son push: 2026-10-31 · Arşiv: hayır
- Değerlendirme (2026-12-22): **bakımda** — Son commit 2026-08-01, son push 2026-10-31, son sürüm 5 Temmuz 2026 (app-v3.2.1); geliştirme durmuş, yalnız seyrek push var.

## Best practices
- **Senaryo:** Site artık indirmiyor → **Nasıl kullanılır:** Önce uygulama içinden yt-dlp'yi güncelle, olmazsa yt-dlp'yi CLI'dan manuel güncelle (aynı ikiliyi kullanır); hata devam ederse ilgili issue'yu kontrol et.
- **Senaryo:** Çerez hatası ("invalid cookie file entry") → **Nasıl kullanılır:** Çerezleri Netscape biçiminde dışa aktar (tarayıcı eklentisi), dosya başlığının `# Netscape HTTP Cookie File` ile başladığını doğrula; JSON çerez dosyası çalışmaz.
- **Senaryo:** HTTP 403 → **Nasıl kullanılır:** Tarayıcı çerezini ekle, VPN/proxy durumunu kontrol et; aşırı istek atan kuyruk ayarını düşür.
- **Senaryo:** Yavaş birleştirme → **Nasıl kullanılır:** Sistemdeki ffmpeg'i güncelle, gerekiyorsa donanım hızlandırmalı kodlayıcı kullan; aynı anda çalışan indirme sayısını sınırla.
- **Senaryo:** Hukuki güvenlik → **Nasıl kullanılır:** Yalnızca kendi içeriğini, kamuya açık/izinli materyali veya kurumsal olarak lisansı alınmış içeriği indir; arşiv politikasını yazılı hale getir.

**Uygulama örneği.** Kendi videonuzda iki altyazı dili deneyin. İndirme sonrasında oynatıcıda dil seçimini ve zamanlamayı sınayın. Arayüz sürümüyle arka plandaki indirici sürümünü ayrı kaydedin.

İlgili kaynak — [SECURITY.md](https://github.com/jely2002/youtube-dl-gui/blob/c402ee39c0eabab68934c48f8b787ff37a1577b0/SECURITY.md).

## Alternatifler
- **yt-dlp (CLI)** — resmî ve en güncel araç; bakım hızı GUI'lerden yüksek. GUI'nin arkasındaki motor zaten bu.
- **Stacher** — benzer amaçlı, aktif geliştirilen başka bir yt-dlp GUI'si.
- **Parabolic** — GNOME/GTK tabanlı, modern ve aktif bir arayüz.
- **JDownloader 2** — çok kaynaklı indirme yöneticisi; Java tabanlı, daha geniş kapsam.
- **4K Video Downloader / Downie (macOS)** — ticari, destekli ve güncel; ücretli.
- **cobalt.tools** — tarayıcıdan çalışan açık kaynak indirme servisi; kurulum yok, self-host edilebilir.

## Karar özeti
- ✅ **Kullan:** Komut satırına dokunmadan yt-dlp gücü isteyen biriysen ve mevcut sürümün çalıştığı sitelerde işini görüyorsan; AGPL-3.0 senin için sorun değilse.
- ❌ **Kullanma:** Sürekli güncel kalması gereken kritik bir iş akışıysa (3 aydır geliştirme yok); ticari kapalı ürüne gömmeyi düşünüyorsan (AGPL); yalnızca en yeni site desteğine ihtiyacın varsa (doğrudan yt-dlp CLI kullan).
