# wingmode — Windows masaüstünü ses ve görüntüyle uçuran, kalıcı işlerde sizin basışınızı bekleyen açık kaynak masaüstü ajanı (OpenAI Skydive'a alternatif)

**Repo:** https://github.com/fursonek/wingmode · **Dil:** Rust · **Lisans:** MIT veya Apache-2.0

## Ne işe yarar?
Wingmode, Windows 10/11'de sesle (Ctrl+Space) ya da yazarak verdiğiniz görevi ekranı okuyarak fare/klavyeyle yapan açık kaynak bir masaüstü ajanıdır (computer use — ekranı görüp tıklayan yapay zekâ). OpenAI Skydive'ın açık alternatifi olarak konumlanır: kendi API anahtarınızla (Claude, OpenAI, Gemini, OpenRouter) ya da Ollama/LM Studio gibi yerel bir modelle çalışır, hesap ve telemetri yoktur. Gönderme, ödeme, kalıcı silme, komut çalıştırma ve parola alanlarına yazma gibi kalıcı adımlarda modelin isteği yetmez; kartta gösterilen işi yalnızca sizin gerçek bir tuş/fare basışınız onaylayabilir.

## Kullanım alanları
- Sesle gündelik işler: "Notepad'i aç, pancake alışveriş listesi yaz", koyu modu açma, kaydırma/tıklama gibi modelsiz hızlı komutlar
- Uygulamalar arası işler: masaüstündeki ekran görüntülerini tarihe göre yeniden adlandırma, dosyayı e-postaya sürükleyip doldurma (gönderme size kalır)
- Taslak işleri: "Bu sayfayı oku, cevap tasla ama gönderme" — üretilen metni adacıkta (Island) okuyup kopyalama
- Yerel modelle gizli işler: Ollama/LM Studio + **Local only** ayarı; istek ve ekran görüntüsü bilgisayardan çıkmaz, parola yöneticileri ve listenizdeki uygulamalar karartılır
- Diğer ajanlara ekran eli/gözü: `wingmode mcp setup claude-code` (veya codex/cursor/vscode) ile MCP sunucusu; ters yönde MCP istemcisi olarak kendi aracınıza dış araçlar ekleme
- Terminalden sınırlı görev: `wingmode fly "tidy this sheet" --live --only Excel --budget 0.05` — tek uygulama + bütçe tavanıyla

## Avantajlar
- Güvenlik kuralı modelde değil kodda: gönder/öde/sil/komut/parola adımları yalnızca soru ekrandayken yapılan gerçek basışla onaylanır; kart Wingmode'un kendi cümlesiyle neye evet dediğinizi yazar — bir sayfa, video sesi ya da başka bir program onay üretemez (SECURITY.md bunu açıkça taahhüt eder)
- Gizlilik varsayılanı: konuşma PC'de tanınır (Parakeet, 25 dil), telemetri yok, anahtarlar dosyada değil Windows Credential Manager'da; parola yöneticileri + kendi "asla dokunma" listeniz ekran görüntüsünden önce karartılır, parola/PIN alanları modele hiç gitmez
- Model bağımsızlığı ve maliyet şeffaflığı: dört bulut sağlayıcı ya da OpenAI-uyumlu herhangi bir yerel sunucu; görev maliyeti adacıkta görünür, bütçe aşılınca durur; döngüye girme/adım limiti de kendini durdurur
- Hız ve hafiflik: Rust, tarayıcı motoru yok, kurulum ~17 MB (ses modeli ayrıca ~466 MB); kontrole dayalı adımda modele önce pencere kontrolleri gider, ekran görüntüsü yalnız gerekince; modelsiz basit komutlar ~0,06 sn
- Kontrol ve denetim: varsayılan Preview hiçbir şeye dokunmadan ilk adımı gösterir, **Live**'a siz geçersiniz; Esc'ye iki kez basmak her yerde kontrolü geri alır; her eylem ve onayı bilgisayarda günlükler (`wingmode log show`, `wingmode doctor --privacy`)
- MIT/Apache-2.0 çift lisans, MCP sunucu + istemci ve aynı ayarları paylaşan CLI

## Dezavantajlar
- Çok yeni ve tek kişilik: 19 Aralık 2026'da açıldı, v0.2.0 (25 Aralık); tek katkıcı, 59 yıldız — bakım riski tamamen bir kişiye bağlı, yalnızca son sürüm yama alır (SECURITY.md)
- Yalnızca Windows: 64-bit Windows 10/11 gerekir; çekirdek Linux'ta derlenir/test edilir ama ekranı görüp tıklayan kısımlar Windows'a yazılı, macOS/Linux "planlanıyor" aşamasında
- İmzalı değil, otomatik güncelleme yok: ilk açılışta SmartScreen mavisini "More info → Run anyway" ile aşarsınız; her sürümün SHA256 özeti yayımlanıyor ama sertifika güveni yok
- Başarı oranı kanıtsız: OSWorld gibi kamusal bir kıyaslama skoru ve bağımsız inceleme yok; tüm ekranı canlı video izleyen Skydive'ın aksine hareketli şeyi ancak yeniden bakınca görür — README bunu açıkça söyler
- Bilinen açık sorunlar: Parakeet ses modeli indirme hatası (HTTP 416, yukarı akış arşivi 25 Aralık'ta değişmiş, #3/#4) açık issue'larda duruyor; ses ayrıca ~466 MB indirme ister
- Güvenlik sınırı tek adımda: kural her adımı tek tek yargılar; "Devam et" yazan bir silme düğmesi ya da arka arkaya zararsız görünen adımların toplamı zararlı olabilir — SECURITY.md bunu gizlemez, hassas işte "her eylemde sor" ayarı gerekir; bulut modelde ekran görüntüsü seçtiğiniz sağlayıcıya gider, bildirimler karartma listesini baypas edebilir
- Zayıf zeminler: oyunlar, uzak masaüstü ve yönetici (admin) uygulamalarında Windows basışa izin vermez; modelsiz basit komutlar İngilizce/Lehçe odaklı

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **59** · Fork: **8** · Açık issue: **6** · Son commit: [2026-12-25](https://github.com/fursonek/wingmode/commit/51cad11578a1e890b2c25b1bb39ef0e854e10331) · Son sürüm: [v0.2.0](https://github.com/fursonek/wingmode/releases/tag/v0.2.0) (2026-12-25) · Son push: 2026-12-25 · Arşiv: hayır · [GitHub](https://github.com/fursonek/wingmode)
- Değerlendirme (2026-12-27): **aktif ama çok genç** — 19 Aralık'ta açıldı, 25 Aralık'ta v0.2.0 yayımlandı; tek katkıcı ve 59 yıldızla tempo tek kişiye bağlı.

## Best practices
- **Senaryo:** İlk deneme, güven kazanma → **Nasıl kullanılır:** Varsayılan Preview'da bırakın; tek adımlık geri alınabilir bir görev verin ("Notepad aç, liste yaz"), planı izleyin — **Live**'a ancak sonrası (gönderme/silme) size kalacak şekilde geçin
- **Senaryo:** E-posta/gönderme işleri → **Nasıl kullanılır:** "Tasla ama gönderme" kalıbını kullanın; Wingmode dosyayı sürükleyip doldursun, Send'e siz basın; onay kartında Wingmode'un cümlesiyle yazan tam adımı okumadan onaylamayın
- **Senaryo:** Hassas ekranlarda gizlilik → **Nasıl kullanılır:** Ollama/LM Studio ile yerel model seçin, **Local only**'yi açın, parola yöneticisini ve hassas uygulamaları never-touch listesine ekleyin; `wingmode doctor --privacy` çıktısıyla neyin nereye gittiğini doğrulayın
- **Senaryo:** Maliyet ve kapsam sınırı → **Nasıl kullanılır:** Terminalden `--only <uygulama>` ve `--budget` ile tek uygulama + tavan koyun; uzun işlerde adacıktaki görev maliyetini izleyin, adım limiti/döngü koruması kendini durdurur ama bütçeyi siz belirlersiniz
- **Senaryo:** Başka ajana ekran işi delege etme → **Nasıl kullanılır:** `wingmode mcp setup claude-code` ile MCP sunucusunu bağlayın; aynı onay kapısı geçerli kalır, ön izlemeyle başlayıp `wingmode log show --last` ile kim neyi onayladı kontrol edin

## Alternatifler
- **OpenAI Skydive** — resmi, imzalı ve tüm ekranı canlı video izleyen deneyim istiyorsan; karşılığında ChatGPT Pro/Business Premium ücreti ve yalnızca OpenAI modelleri (macOS/Windows)
- **Freefall** — Mac ağırlıklı çalışıyorsan; her adımda ekran görüntüsü + erişilebilirlik metni gönderir, Windows'ta terminal önizlemesiyle tek uygulama odaklı
- **Opensky** — macOS/Linux/Windows üçünü birden ve imzalı kurulum (0.9.10) istiyorsan; karşılığında Electron ~179 MB ve kaydetilmiş iş akışı tekrarı Wingmode'da yok
- **DeskDive** — en küçük indirme (~6 MB) ve terminalden ajan motoru yeterliyse; Wingmode'un onay kartları/parola karartma listesi gibi katmanları belgelenmiş değil

## Karar özeti
- ✅ **Kullan:** Windows'ta kendi bulut anahtarın ya da yerel modelinle sesle ekran işi yaptırmak istiyorsan ve gönder/öde/sil onayının modelin değil gerçek basışının olmasını şart koşuyorsan; Preview'da başlayıp Live'a kontrollü geçeceksen.
- ❌ **Kullanma:** macOS/Linux'ta çalışman şartsa; imzalı, olgun ve OSWorld skorlu bir ürün bekliyorsan; tek geliştiricili v0.2.x'i kritik makinede koşturacaksan; işin oyunlar/uzak masaüstü/admin uygulamalarındaysa; ya da ses modeli indirme hatası (#3/#4) düzelmeden sese güveneceksen.
