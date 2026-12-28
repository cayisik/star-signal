# Glint — macOS çentiğinde (notch) AI kota durumu ve arka plan ajan aktivitesi gösteren yerel uygulama

**Repo:** https://github.com/Aetherixdevtr/Glint · **Dil:** Swift (AppKit) · **Lisans:** MIT

## Ne işe yarar?
Glint, Mac ekranının üst ortasındaki çentiğe (notch, kameranın olduğu siyah alan) yerleşen küçük bir gösterge uygulaması. ChatGPT/Codex, Claude, Antigravity ve Grok için kalan kota yüzdesini ve bir sonraki sıfırlanma zamanını gösterir; tıklayınca iki kota penceresini (ör. 5 saatlik ve haftalık) birlikte açar. Ayrıca arka planda çalışan kodlama ajanlarının durumunu çentik kenarındaki ışık efektleriyle belli eder: çalışan görevde hızlı hareket, onay bekleyen işte turuncu, son görev başarı/başarısızlığında yeşil/kırmızı yanıp sönme. Hesap, sunucu ve telemetri yok; her şey Mac'inizde kalıyor, arayüz Türkçe.

## Kullanım alanları
- Claude Code ile Codex arasında geçiş yaparken "hangi kotam hâlâ dolu?" sorusuna çentiğe bakarak cevap vermek
- 5 saatlik ve haftalık limitlerin ne zaman sıfırlanacağını terminallere dönmeden izlemek
- Arka plandaki ajanın onay beklediğini, pencereler arasında kaybolmadan çentik ışığından fark etmek
- Kota dolmak üzereyken veya yenilenince macOS bildirimi almak
- Çentiği olmayan Mac'lerde veya harici monitörde ekran üstünde sanal çentik göstergesi kullanmak
- On görsel efekt (aurora vb.) ve isteğe bağlı Liquid Glass geniş panel ile kişisel çentik görünümü

## Avantajlar
- **Türkçe arayüz ve yerel ekip:** Türkçe README, karanlık/kısa Türkçe ayar adımları; Türkiye'deki geliştiriciler için yerli alternatif az.
- **Gizlilik tasarımı temiz:** Hesap/backend/telemetri yok, App Sandbox dışında çalışıyor ama ekran kaydı ve Erişilebilirlik izni istemiyor; izinler sağlayıcı başına ayrı ayrı veriliyor, geri alınca bellek temizleniyor.
- **Kota + ajan aktivitesi tek yerde:** Çoğu rakip yalnız kota gösterirken Glint, ajanların çalışma/onay/bitti durumunu da çentik ışığıyla taşıyor; onay bekleyen iş turuncuyla öne çıkıyor.
- **Kurulum sürtünmesi düşük (DMG):** DMG sürükle-bırak ile kuruluyor; Xcode/Homebrew/Apple Developer hesabı gerekmiyor. Kaynaktan derleme de ücretli geliştirici hesabı istemiyor (yerel imza).
- **Sağlam test tabanı:** `GlintCore` altında 19 test dosyası (`swift test -c release`); kota grupları, zamanlama, gizlilik ve çentik yerleşimi ayrı ayrı test ediliyor.
- **Dürüst veri modeli:** Yüzde "kalanı" gösteriyor, farklı hesaplardaki yüzdeleri toplamıyor; taze okuma yoksa tire (-) basıyor, uydurmuyor.

## Dezavantajlar
- **Çok yeni ve tek kişilik:** 15 Aralık 2026'da açılmış, 4 commit, 1 katkıcı, 2 yıldız, 0 fork. v0.1.0 "ilk genel sürüm"; otobüs faktörü 1, bakım sürekliliği henüz kanıtlanmamış.
- **Notarize edilmedi:** Community DMG ad hoc imzalı; ilk açılışta Gatekeeper (macOS'un "tanımlanamayan geliştirici" uyarısı) çıkıyor, "Yine de Aç" adımı gerekiyor. Apple Developer ID imzası ve notarization yok.
- **Kota verisi masaüstü önbelleklerine bağımlı:** Claude Desktop önbelleği, Codex yardımcısı, Antigravity yerel servisi gibi kaynaklar eksik/eski olabilir; Glint bunu zorlayamıyor, okuma bazen tire kalıyor. Sağlayıcı tarafında sürüm değişirse kırılabilir.
- **Kaynaktan derleme Xcode 26+ istiyor:** Build için çok yeni Xcode şart; eski Xcode kurulu Mac'lerde DMG yolu tek seçenek.
- **Otomasyon yok:** CI yok (0 workflow), otomatik güncelleme (Sparkle) yok; güncelleme DMG'yi yeniden indirip kurmakla oluyor.
- **Kapsam rakiplerden dar:** 4 sağlayıcı grubu; çoklu hesap desteği yok (kişisel Max + iş Team aynı anda izlenemiyor), OpenCode/Cursor/Gemini gibi sağlayıcılar yok.
- **İsim çakışması:** GitHub'da aynı adlı başka "Glint" repoları var (Mac hafıza uygulaması, Dynamic Island, menü çubuğu AI asistanı); arama sonucu karışıyor.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **4** · Fork: **1** · Açık issue/PR: **0** · Son commit: **2026-12-19** · Son sürüm: **v0.2.2** (2026-12-18) · Son push: 2026-12-19 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — 2026-12-15'te açılan repo 4 günde v0.2.2'ye (2026-12-18) ulaştı ve son commit 2026-12-19; genç ve tek geliştirici projesi, olgunluk düşük.

## Best practices
- **Senaryo:** Claude + Codex kotalarını tek bakışta görmek → **Nasıl kullanılır:** Çentiğe sağ tıklayıp "Glint Ayarları" → "Servisler"de istediğiniz sağlayıcıları ayrı ayrı etkinleştirin, her birinin izin adımını gözden geçirin; sağlayıcı uygulamasını sonradan kurduysanız "Yeniden tara"ya basın. Kompakt görünüm en düşük kalan yüzdeyi gösterir; iki pencereyi görmek için çentiğe tıklayın, kapatmak için Esc.
- **Senaryo:** Arka plan ajanının onayda takıldığını kaçırmamak → **Nasıl kullanılır:** "Görevler" → "Bağla" ile ajanı bağlayın, önerilen ayar değişikliklerini inceleyip onaylayın, ajan oturumunu yeniden başlatın. Turuncu ışık = onay bekliyor demektir; bekleyen onaylar ilerlemeden her zaman önceliklidir.
- **Senaryo:** Kota sürprizine karşı erken uyarı → **Nasıl kullanılır:** "Bildirimler"de kota bildirimlerini açıp macOS izinlerini verin; Glint uygun kaynakları yaklaşık 5 dakikada bir kontrol eder. Yenileme bildiriminin çalışması için taze veri şart (yalnızca saatin dolması yetmez).
- **Senaryo:** İlk açılış uyarısı → **Nasıl kullanılır:** Ad hoc imzalı DMG macOS tarafından bloklanırsa Sistem Ayarları → Gizlilik ve Güvenlik → "Yine de Aç" yolunu kullanın; indirme bütünlüğü için README'deki `shasum -a 256 -c` kontrolünü çalıştırın.
- **Senaryo:** Kaynaktan güncellemek → **Nasıl kullanılır:** Xcode 26+ ile `./script/build_and_run.sh --install` çalıştırın; önce eski kopyayı kaldırın (kurulum mevcut kopya varsa durur), "Görevler → Bağlantıyı kaldır" ile ajan kancalarını temizleyip yeniden bağlayın.

## Alternatifler
- **NotchAgent** (MIT, Mac App Store + DMG) — Yalnız Claude Code + Codex; yanma hızı (burn) tahmini, saatlik ritim grafiği ve model bazlı sağlık göstergesi var. Türkçe arayüz ve ajan onay ışığı yok.
- **notch-limits** (SwiftUI) — Birden çok Claude/Codex hesabını aynı anda izleme (kişisel Max + iş Team), tempo tahmini ("bu hızla 16:20'de dolar") ve "en iyi hesap şimdi" etiketi. Glint'in çoklu hesap eksisini kapatır.
- **QuotaBar** — 21 sağlayıcı, notarize edilmiş DMG, menü çubuğu/çentik/ekran kenarı/masaüstü kartları; en geniş kapsam. Daha ağır, Glint'in sade yerel odağı yok.
- **notchmeter** — 8 asistan (Claude, Codex, Cursor, Gemini, Antigravity, Copilot, Kimi, OpenCode), maliyet kartı ve "ne yapmalısın" tavsiyeleri (model değiştir, bekle vb.).
- **codex-island** — Claude/Codex/Grok/Antigravity/Copilot arasından en fazla 2 sağlayıcı; grafik stilleri ve yıllık kullanım geçmişi. İki sağlayıcı sınırı Glint'in 4'üne göre dar.

## Karar özeti
- ✅ **Kullan:** Türkçe arayüz, yerel gizlilik ve çentikte ajan onay ışığı istiyorsan; Claude/Codex/Antigravity/Grok dörtlüsü yeterliyorsa ve ilk uyarı adımını göze alıyorsan denemeye değer.
- ❌ **Kullanma:** Notarize edilmiş stabil sürüm, çoklu hesap izleme, 8+ sağlayıcı desteği veya otomatik güncelleme bekliyorsan; kota verisindeki önbellek tazeliğine güvenemeyeceksen bekle.
