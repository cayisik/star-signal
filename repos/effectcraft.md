# EffectCraft — saf Rust ile yazılmış açık kaynak motion graphics ve compositing stüdyosu (After Effects alternatifi)

**Repo:** https://github.com/storytold/effectcraft · **Dil:** Rust · **Lisans:** Apache-2.0 (README: MIT veya Apache-2.0 çift lisans)

## Ne işe yarar?
EffectCraft, Adobe After Effects'in katman/keyframe mantığını taklit eden ücretsiz bir motion graphics ve compositing uygulamasıdır: kompozisyonlar, şekil/metin/video katmanları, keyframe'ler, grafik editörü, ifadeler (expressions), 308 efekt, 3D kamera/ışık ve render kuyruğu içerir. Tamamı Rust ile yazılmıştır; FFmpeg kullanmaz, macOS/Windows/Linux'ta ve tarayıcıda çalışır. Projeleri okunabilir JSON (`.ecproj`) olarak kaydeder; CLI, JSON kontrol kanalı ve MCP sunucusuyla ajanlardan senaryolanabilir. Proje kendi README'sinde açıkça **alpha** olduğunu ve müşteri işi için henüz önerilmediğini söyler.

## Kullanım alanları
- After Effects öğrenmek veya abonelik ödemeden kişisel motion graphics yapmak (başlık, lower third, logo animasyonu, intro)
- Linux'ta katman tabanlı motion design: After Effects Linux'ta çalışmadığından Blender/Resolve'un node/3D yaklaşımına alternatif
- Lottie (`.json`/`.lottie`) içe-dışa aktarma: web ve uygulama animasyonlarını doğrudan üretmek
- Ajan destekli otomasyon: MCP sunucusu (`effectcraft-cli mcp`), CLI veya kontrol kanalıyla kompozisyon kurmak, keyframe yazmak, kare render etmek
- Basit 2.5D/3D sahneler: kamera, ışık, gölge, glTF model ve 3D katmanlarla parallax kompozisyonlar
- Render hattı: H.264, ProRes (alfa ile), HEVC, AV1, WebM, EXR/PNG dizisi, GIF ve ses çıktısı

## Avantajlar
- Ücretsiz ve MIT/Apache-2.0 çift lisanslı; ticari kullanıma da açık, telemetri yok
- After Effects'e çok yakın arayüz ve kısayollar (F9 Easy Ease, U/AA/PP, Graph Editor, Character/Paragraph panelleri) — AE eğitimleri büyük ölçüde uyarlanabilir
- Lottie içe/dışa aktarma yerleşik; `.ecproj` düz JSON olduğu için Git'te diff'lenebilir
- FFmpeg'siz saf Rust codec'ler (H.264, ProRes, HEVC, VP9, AV1, Opus) → dağıtım ve lisans bağımlılığı sade
- Ajanlar için birinci sınıf: MCP sunucusu, CLI, kontrol kanalı ve repoda hazır OpenCode skill'i
- Çok hızlı gelişim: ilk commit 1 Ekim 2026, inceleme sırasında 10 binden fazla yıldız, günlük/nightly sürümler

## Dezavantajlar
- **Alpha ve kararsız:** README kendisi "müşteri işi için önerilmez" diyor; proje kendi tahminiyle özelliklerin ~%91'i var ama profesyonel üretime hazırlık yalnızca ~%45 (stabilite %45, performans %35)
- **Yüksek issue yükü:** 1.090 açık issue + 587 açık PR (toplam 1.677); çökme raporları var (kromatik aberasyon ayarı, oynatma sırasında zaman çizelgesi sürükleme, M2'de export'ta GPU kaybı, Intel Arc'ta bellek tükenmesi)
- **After Effects ekosistemi yok:** Trapcode/Element 3D gibi AE eklentileri çalışmaz; kendi WebAssembly eklenti sistemi var ama topluluk eklentisi neredeyse yok; hazır animasyon preset'leri AE'nin 620+ preset'ine kıyasla çok az
- **Dosya uyumu sınırlı ve dokümantasyon kayıyor:** `.aep` içe/dışa aktarma 0.21.1/0.22.0'da kısmi olarak geldi, ancak README ve gaps.md hâlâ "`.aep` açılamaz" diyor; dönüştürülemeyen efektler rapora yazılıyor
- **Performans ve donanım:** donanım video encode/decode yok; HEVC/AV1 dosyaları olgun codec'lere göre daha büyük; ağır 3D sahnelerde render 20 sn/kareyi aşabiliyor, canlı önizleme sahnenin bir kısmını düşürebiliyor (bağımsız inceleme)
- **Test kapsamı dar:** ağırlıklı olarak macOS'ta test edilmiş; Linux/Windows'ta temel etkileşim hataları bildirilmiş; ifade (expression) uyumu ölçülmüş değil, `wiggle` gibi bazı ifadeler kırılabiliyor
- **Köken ve sürdürülebilirlik soru işareti:** 13 uygulamalı ArtCraft ailesinin parçası, büyük ölçüde AI ajanlarıyla (Claude Opus 5.5) 10 günde üretildi; Hacker News'te "bir yıl sonra bakımı sürer mi belirsiz" türü eleştiriler var (topluluk görüşü, kanıt değil)

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **10.058** · Fork: **4.892** · Açık issue/PR: **1.621** · Son commit: **2026-12-22** · Son sürüm: **v0.27.0** (2026-12-20) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit 2026-12-22, son sürüm v0.27.0 2026-12-20; günlük geliştirme ve sık sürüm temposu sürüyor.

## Best practices
- **Senaryo:** AE'yi bırakmak isteyen kişisel motion graphics → **Nasıl kullanılır:** Önce getartcraft.com/apps/effectcraft veya Releases'tan kendi platformunun kurulumunu indir (macOS Apple silicon/Intel, Windows MSI, Linux AppImage/Flatpak/deb). İşi `.ecproj` JSON olarak sakla, böylece bozulursa diff'leyip geri dönebilirsin.
- **Senaryo:** Müşteriden gelen `.aep` dosyasını açmak → **Nasıl kullanılır:** File ▸ Import ▸ Adobe After Effects Project ile içe aktar, **kayıp raporunu mutlaka oku** (üçüncü taraf eklentiler ve tablo dışı efektler dönüşmez; 0.25.1+ bilinmeyen efektler yer tutucu olarak gelir). Teslim öncesi çıktıyı AE ile karşılaştır.
- **Senaryo:** Web/uygulama için animasyon → **Nasıl kullanılır:** Şekil/keyframe ağırlıklı kompozisyon kur, File ▸ Export ▸ Lottie JSON ile `.json`/`.lottie` üret; Lottie'nin ifade edemediği efektlerin (Glow, Gradient Ramp vb.) uyarı listesini kontrol et.
- **Senaryo:** Ajanla toplu render/otomasyon → **Nasıl kullanılır:** `effectcraft-cli render --comp Main --out main.mp4` veya `effectcraft-cli mcp` ile MCP sunucusunu bağla; canlı pencerede UI komutları için kontrol kanalını (`effectcraft --control 9877` + per-launch token) kullan. Repodaki `.opencode/skills/effectcraft` skill'ini OpenCode'a kopyala.
- **Senaryo:** Kendi makinenizde derleme → **Nasıl kullanılır:** Rust 1.95+ gerekir: `cargo run --release -p effectcraft -- --demo`, test için `cargo test --workspace`, tarayıcı sürümü için `cargo xtask web --serve 8765`.

## Alternatifler
- **Adobe After Effects** — müşteri teslimi, AE eklentileri ve hazır preset'ler şartsa; EffectCraft henüz bunun yerini tutmuyor
- **Blender (VSE + 3D + Compositor)** — 3D ağırlıklı, ücretsiz ve olgun bir iş akışı istiyorsan; EffectCraft ağır 3D'de yavaş kalıyor
- **DaVinci Resolve / Fusion** — renk, kurgu ve node tabanlı compositing'i tek programda toplamak istiyorsan (ücretsiz sürüm mevcut, kapalı kaynak)
- **Natron** — açık kaynak, node tabanlı klasik compositing (keying/roto) yeterliyse; katman/keyframe arayüzü yok
- **Cavalry** — ücretsiz katmanlı motion graphics aracı (kapalı kaynak, Windows/macOS); AE benzeri arayüz isteyip Linux gerekmiyorsa
- **Kdenlive / Shotcut** — sadece video kurgu ve temel başlıklar yeterliyse, motion graphics motoruna gerek yoksa

## Karar özeti
- ✅ **Kullan:** After Effects'i öğrenmek veya kişisel başlık/logo/intro işleri yapmak istiyorsan; Linux'ta katman tabanlı motion graphics arıyorsan; Lottie üretimi veya MCP/CLI ile ajan destekli video otomasyonu ilgini çekiyorsa; `.ecproj` JSON ve saf Rust codec'ler gibi şeffaf bir yapıyı önemsiyorsan.
- ❌ **Kullanma:** Müşteriye son teslim tarihli iş yetiştireceksen; `.aep` dosyalarını veya Trapcode/Element 3D gibi AE eklentilerini kullanman gerekiyorsa; donanım hızlandırmalı encode, olgun stabilite ve düşük hata oranı şartsa; uzun vadeli bakım garantisi ve olgun bir topluluk ekosistemi arıyorsan.
