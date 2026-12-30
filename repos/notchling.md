# notchling — Mac ekranının üstünde kodlama oturumlarını izleyen masaüstü asistanı

**Repo:** https://github.com/Souravdey777/notchling · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Notchling, Mac ekranının üstündeki çentikte yaşayan Bob adlı küçük bir asistandır. Claude Code, Codex, Cursor ve benzeri kodlama oturumlarını izler; biri yanıt beklediğinde haber verir. Sesle konuşabilir, imlecin olduğu yere dikte yazabilir veya Mac'inde basit işleri yapabilir. Claude, Gemini ya da yerel model kullanır.

## Kullanım alanları
- Bir ajanın senden yanıt beklediğini fark etmek.
- E-postaya sesle taslak yazmak.
- Açık PR ve başarısız test uyarısını görmek.
- Müzik, odak sayacı ve toplantıyı üst köşeden izlemek.

## Avantajlar
- **Tek bakışta durum:** biten işler sen görene kadar kartta kalıyor.
- **Basit işler modelsiz:** kilitleme, karanlık kip ve müzik gibi komutlar API harcamıyor.
- **Ses yerelde yazıya dönüyor;** metin temizliği de yerel modele verilebiliyor.
- **Riskli işte onay ister;** lisans MIT.

## Dezavantajlar
- **Onayda açık boşluklar bildirilmiş:** eski "Allow" yanıtı sonraki işlemi etkileyebiliyor ve bazı açma işlemleri sorulmuyor ([#45](https://github.com/Souravdey777/notchling/issues/45)).
- **Yalnız macOS ana dalda hazır;** Windows ve Linux çalışmaları PR'da.
- **Her ajandan aynı ayrıntı gelmez:** Claude Code kancalarla, diğerleri süreç taramasıyla izleniyor.
- **Apple onaylı değil:** ilk açılışta uyarı çıkar. Geniş ekran ve erişilebilirlik izinleri ister.
- **Bulut modelinde yazı ve ekran bağlamı sağlayıcıya gidebilir;** Claude aboneliği yerine API anahtarı gerekiyor.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **350** · Fork: **49** · Açık issue/PR: **14** · Son commit: [2026-12-28](https://github.com/Souravdey777/notchling/commit/a06e9d722bd05a4d155b530b2b438a853e1d133b) · Son sürüm: [v0.0.5](https://github.com/Souravdey777/notchling/releases/tag/v0.0.5) (2026-12-23) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/Souravdey777/notchling)
- Değerlendirme (2026-12-30): **aktif** — 16 Aralık 2026'da açıldı, 0.0.5 yayımlandı, son değişiklik 28 Aralık. Belgeler ve kayıtlar incelendi, uygulama kurulmadı.

## Best practices
- **Senaryo:** Yalnız izleme → **Nasıl kullanılır:** Önce ajan kartlarını aç, "hands" izinlerini verme.
- **Senaryo:** Dikte → **Nasıl kullanılır:** Yerel ses ve Ollama ile boş belgede Türkçe örnek dene, sonra e-postaya geç.
- **Senaryo:** Bilgisayar kontrolü → **Nasıl kullanılır:** #45 kapanana kadar silme, gönderme veya ödeme yaptırma; onay düğmesini iki kez kontrol et.

## Alternatifler
- **herdr** — Ajanları terminal bölmelerinde yönetmek istiyorsan.
- **benson** — Asıl amacın sesle bilgisayar kontrolüyse.
- **macOS Dikte** — Yalnız konuşmayı yazıya çevireceksen.

## Karar özeti
- ✅ **Kullan:** Mac'te birkaç kodlama ajanını görünür tutmak ve basit sesli yardım denemek istiyorsan.
- ❌ **Kullanma:** Güvenilir kritik onay, başka işletim sistemi veya kurumsal imzalı uygulama gerekiyorsa.
