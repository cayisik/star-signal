# notchling — Mac ekranının üstünde kodlama oturumlarını izleyen masaüstü asistanı

**Repo:** https://github.com/Souravdey777/notchling · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Notchling, Mac ekranının üstündeki çentikte yaşayan Bob adlı küçük bir asistandır. Claude Code, Codex, Cursor ve benzeri kodlama oturumlarını izler; biri yanıt beklediğinde haber verir. Sesle konuşabilir, imlecin olduğu yere dikte yazabilir veya Mac'inde basit işleri yapabilir. Claude, Gemini ya da yerel model kullanır.

İzleme ile bilgisayar kullanımı iki ayrı iştir. Kodlama ajanı kartında Claude Code'un durumunu kancayla, diğer ajanları ise çalışan süreçten öğrenir. "Hands" bölümü ise Mac'te fare ve klavye kullanır. Yalnız kartları görmek istiyorsan bu geniş izni vermeden başlayabilirsin.

Sesle konuşma yerelde yazıya döner. Sonraki yanıt için Claude, Gemini, Ollama veya LM Studio seçilir. Yerel modeli kullansan bile `~/.bob/app.log` ve oturum bilgisi bilgisayarda kalır; başkasına uygulamayı gösterirken özel proje adını gizlemen gerekir.

## Kullanım alanları
- Bir ajanın senden yanıt beklediğini fark etmek.
- E-postaya sesle taslak yazmak.
- Açık PR ve başarısız test uyarısını görmek.
- Müzik, odak sayacı ve toplantıyı üst köşeden izlemek.
- Uzakta çalışan bir Claude oturumunun soru sorduğunu fark etmek.
- PR bitince kod incelemesine geçmek için kartı bekletmek.
- Küçük metni konuşup doğru uygulamaya yazdırmak.

## Avantajlar
- **Tek bakışta durum:** biten işler sen görene kadar kartta kalıyor.
- **Basit işler modelsiz:** kilitleme, karanlık kip ve müzik gibi komutlar API harcamıyor.
- **Ses yerelde yazıya dönüyor;** metin temizliği de yerel modele verilebiliyor.
- **Riskli işte onay ister;** lisans MIT.
- **Dikkat isteyen kart öne çıkıyor:** birkaç proje birlikteyken bitmiş işten çok soru bekleyeni üstte göstermek, terminal pencerelerini tek tek açmayı azaltıyor.
- **Onayın süresi var:** iki dakika içinde yanıt gelmezse iptal sayılıyor. Kullanıcı yerinden ayrıldığında uzun süre bekleyen açık izin kalmıyor.
- **Geçici dosyalar gösterilmiş:** günlük yolu ve paket yapımı README'de yer aldığı için sorun yaşadığında nereden bakacağını biliyorsun.
- **Yerel dikteye geçiş açık:** Ollama veya LM Studio kullanıldığında sohbet ve metin temizleme de Mac'te kalabiliyor.
- **Görev kartı özelleşiyor:** proje rengi, PR ve hata durumu aynı görünümde olsa da kullanıcı kartı kapatıp dikkat dağınıklığını sınırlayabiliyor.

## Dezavantajlar
- **Onayda açık boşluklar bildirilmiş:** eski "Allow" yanıtı sonraki işlemi etkileyebiliyor ve bazı açma işlemleri sorulmuyor ([#45](https://github.com/Souravdey777/notchling/issues/45)).
- **Yalnız macOS ana dalda hazır;** Windows ve Linux çalışmaları PR'da.
- **Her ajandan aynı ayrıntı gelmez:** Claude Code kancalarla, diğerleri süreç taramasıyla izleniyor.
- **Apple onaylı değil:** ilk açılışta uyarı çıkar. Geniş ekran ve erişilebilirlik izinleri ister.
- **Bulut modelinde yazı ve ekran bağlamı sağlayıcıya gidebilir;** Claude aboneliği yerine API anahtarı gerekiyor.
- **Süreç taraması kesin durum değildir:** ajan işlem adı değişince veya uzak sunucuda çalışınca kart "yok" görünebilir. Asıl terminali kontrol etmelisin.
- **Kancalar ayarı değiştirir:** Claude Code'a eklenen dosyayı görmeden kaldırırsan bozuk komut geride kalabilir. Kurulumdan önce ayarın kopyasını al.
- **İzin düğmesi yanıltıcı olabilir:** #45'teki eski onay sorunu, son görülen metinden farklı işleme izin verilmesine yol açabilir.
- **Bütün gün üstte durması yorabilir:** tek ajanda küçük bildirimin değeri azdır; çentik alanını kapatan başka uygulamalarla da çakışabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **350** · Fork: **49** · Açık issue/PR: **14** · Son commit: [2026-12-28](https://github.com/Souravdey777/notchling/commit/a06e9d722bd05a4d155b530b2b438a853e1d133b) · Son sürüm: [v0.0.5](https://github.com/Souravdey777/notchling/releases/tag/v0.0.5) (2026-12-23) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/Souravdey777/notchling)
- Değerlendirme (2026-12-30): **aktif** — 16 Aralık 2026'da açıldı, 0.0.5 yayımlandı, son değişiklik 28 Aralık. Belgeler ve kayıtlar incelendi, uygulama kurulmadı.

## Best practices
- **Senaryo:** Yalnız izleme → **Nasıl kullanılır:** Önce ajan kartlarını aç, "hands" izinlerini verme.
- **Senaryo:** Dikte → **Nasıl kullanılır:** Yerel ses ve Ollama ile boş belgede Türkçe örnek dene, sonra e-postaya geç.
- **Senaryo:** Bilgisayar kontrolü → **Nasıl kullanılır:** #45 kapanana kadar silme, gönderme veya ödeme yaptırma; onay düğmesini iki kez kontrol et.
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Gizli müşteri adları olmayan bir test projesinde Claude'a soru sordur. Kart geldiğinde aynı oturumu açıp ajan, proje ve soru bilgisini eşleştir.
- **Senaryo:** Kart sınırı → **Nasıl kullanılır:** Yalnız sorular ve başarısız testleri açık bırak. Müzik, takvim ve odak kartını sonra ekle; kullanıcının önemli uyarıyı kaçırmasını önle.
- **Senaryo:** Yerel ses → **Nasıl kullanılır:** Aynı üç Türkçe cümleyi sessiz ve gürültülü odada oku. Yazıya döken modelin özel adları bozup bozmadığını elle kontrol et.
- **Senaryo:** El hareketleri → **Nasıl kullanılır:** Test belgesinde metin seçmek gibi geri alınabilir iş ver. Pencere adı değiştiğinde yeniden onay sorduğunu görmeden gönderme işine geçme.
- **Senaryo:** Güncelleme → **Nasıl kullanılır:** #47 gibi bekleyen indirme değişikliklerini kurulumdan önce oku. Yeni sürümü eski `app.log` ile karşılaştır, sorun varsa izinleri kapatıp eski sürüme dön.
- **Senaryo:** Uzaklaştırma → **Nasıl kullanılır:** Uygulamayı Çöp'e taşımadan Claude kancalarını kaldır. Erişilebilirlik ve ekran izinlerini Sistem Ayarları'ndan ayrıca temizle.

## Alternatifler
- **herdr** — Ajanları terminal bölmelerinde yönetmek istiyorsan.
- **benson** — Asıl amacın sesle bilgisayar kontrolüyse.
- **macOS Dikte** — Yalnız konuşmayı yazıya çevireceksen.
- **agent-viewer** — Bilgisayar yönetimi olmadan kod ajanı durumunu tarayıcıda izlemek istiyorsan.
- **Slack** — Ajan sorularını tek kişinin çentiği yerine ekip kanalına taşıman gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** Mac'te birkaç kodlama ajanını görünür tutmak ve basit sesli yardım denemek istiyorsan.
- ❌ **Kullanma:** Güvenilir kritik onay, başka işletim sistemi veya kurumsal imzalı uygulama gerekiyorsa.
