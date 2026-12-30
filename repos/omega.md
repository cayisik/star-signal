# omega — Uzun süre çalışan ajan ekipleri için TypeScript çatısı

**Repo:** https://github.com/future-agi/omega · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
Omega, saatler veya günler süren işler için yapay zekâ ajan ekipleri kurmaya yarayan bir TypeScript çatısıdır. Bir hedef, bütçe ve sınır verirsin; işi uzman ajanlara böler, ilerlemeyi saklar, zamanlama veya webhook geldiğinde uyanır ve çökmeden sonra kaldığı yerden sürer. Komut satırı, sunucu ve görsel Studio birlikte gelir. Python'dan yalnız çalışan bir Omega sunucusuna istemciyle bağlanılır.

Günlük kullanım komut satırından başlar. `omega setup` sağlayıcıyı ve modeli sorar, `omega chat` sohbeti açar, `omega dev` ise Studio'yu yalnız kendi bilgisayarında başlatır. Kod yazarken `defineCrew` ile uzman ekip, `DurableRunController` ile çökmeye dayanıklı arka plan işi tanımlanır. Canlı tanıtım kaydında modellerin yerini senaryolu taklitler alıyor; ekip dağıtımı ve bütçe motoru ise gerçek. README bunu açıkça belirtiyor.

## Kullanım alanları
- Her hafta veri toplayıp rapor hazırlayan bir ekip çalıştırmak.
- Gelen talepleri webhook ile alıp sınıflandırmak.
- Uzun bir araştırmayı alt konulara ayırıp paralel yürütmek.
- Birden çok ajanın harcamasını tek bütçeye bağlamak.
- Slack veya WhatsApp olayına tepki veren sürekli bir ajan kurmak.
- Var olan LangGraph uygulamasını bağdaştırıcıyla Omega içinde çalıştırmak.
- Ajanları Docker içinde ayrı tutup tek panelden izlemek.
- Eksik veri geldiğinde işi durdurup insan onayından sonra aynı noktadan devam ettirmek.

## Avantajlar
- **Uzun işe göre tasarlanmış:** dayanıklı iş akışı ve oturumlar arası bellek çekirdekte.
- **Anahtarsız denenir:** `echo` modeli kurulumu ve Studio'yu ücret ödemeden sınatır.
- **Sağlayıcıya bağlı değil:** README 33 model sağlayıcısı, 30 bellek deposu ve 400 bağlayıcı sayıyor.
- **Geri dönüş kolay:** sürümler SHA-256 ile doğrulanıyor, `omega update rollback` eskiye döndürüyor.
- **Docker yığını** yalnız yerel adrese bağlanır ve ayrı erişim anahtarları kullanır.
- **Dört kurulum yolu:** npm, Homebrew, imza özeti denetlenen betik ve Docker seçenekleri ayrı ayrı anlatılmış.
- **Rakiplerin güçlü yanı da yazıyor:** karşılaştırma bölümünün başka çatıların önde olduğu yerleri içerdiği belirtiliyor.
- **Zorunlu özel veritabanı yok:** bellek, ek vektör veritabanı kurmadan başlayabiliyor; gerektiğinde başka depoya geçiliyor.
- **Python uygulaması dışarıda kalmıyor:** sunulan ajana küçük `omega-client` paketiyle istek gönderiliyor.
- **Sınırları belgelenmiş:** işletim sistemi desteği, taklit modellerle hazırlanan demo ve iç ölçüm ayrımı README'de açık.

## Dezavantajlar
- **Öğrenmesi ağır:** 44 TypeScript paketi, topluluk, sürü, Studio ve iş akışı kavramları var; küçük bir ajan için fazla.
- **Platform eşitsiz:** CI Linux x64'te çalışıyor; macOS için CI yok, Windows desteği kısmi.
- **Beklenmedik fatura:** ortamda Google Cloud hizmet anahtarı varsa ve model seçilmemişse sohbet o projeyi ücretlendirir.
- **Yeniden deneme kusuru:** bağlantıda reddedilen model isteğinin tekrar gönderilmediği bildirilmiş ([#1013](https://github.com/future-agi/omega/issues/1013)).
- **Başarı sayıları kendisinden:** token tasarrufu ve değerlendirme sonuçları projenin iç ölçümü.
- **Çok hızlı değişiyor:** iki günde birden fazla küçük sürüm atlayabiliyor.
- **Python'da ajan yazılmaz:** ekip ve araçlar TypeScript ile tanımlanmalı; istemci yalnız çalışan sunucuyu çağırır.
- **Linux yalıtımı ek ayar isteyebilir:** Ubuntu 23.10 sonrası sürümler kabuk sandbox'ının kullandığı özelliği varsayılan olarak kısıtlıyor.
- **Anahtar tek başına yetmez:** model adı da seçilmeli; betikte `omega setup` etkileşimli çalışamaz.
- **Çok sayıda parça güvenlik alanını büyütür:** 400 bağlayıcıdan yalnız gerekenleri aç; her ek izin ajanın ulaşabildiği yeri artırır.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **7.902** · Fork: **174** · Açık issue/PR: **136** · Son commit: [2026-12-30](https://github.com/future-agi/omega/commit/31f064b6658ba5e624ab6ae83791b8068f557ff0) · Son sürüm: [v1.17.1](https://github.com/future-agi/omega/releases/tag/v1.17.1) (2026-12-30) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/future-agi/omega)
- Değerlendirme (2026-12-30): **çok aktif** — 10 Aralık 2026'da açıldı, 1.17 sürümüne üç haftada geldi. Hız iyi, ama sürüm sabitlemeden kullanmak riskli. README incelendi, çalıştırılmadı.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** `omega chat --backend echo "hello there"` ile başla, sonra `omega init app` örneğini Studio'da aç.
- **Senaryo:** Maliyet → **Nasıl kullanılır:** Modeli açıkça belirt, tek işe küçük bütçe koy ve ajan başına harcamayı izle.
- **Senaryo:** Kurtarma testi → **Nasıl kullanılır:** Zararsız bir işi yarıda öldürüp yeniden başlat; aynı e-postayı veya kaydı iki kez üretip üretmediğine bak.
- **Senaryo:** Üretim → **Nasıl kullanılır:** Sürümü sabitle, gizli bilgileri ajan görevlerinden ayır ve dış etkili adımlara insan onayı koy.
- **Senaryo:** Ekip denemesi → **Nasıl kullanılır:** Önce iki uzman ve tek ortak bütçeyle başla; ajan sayısını yalnız sonuç ölçülebilir biçimde iyileşince artır.
- **Senaryo:** Güncelleme → **Nasıl kullanılır:** Sürüm notunu oku, kritik işi yeni sürümde yinele ve hata olursa `omega update rollback` ile dön.
- **Senaryo:** Webhook → **Nasıl kullanılır:** Aynı olayı iki kez gönder ve işin gerçekten bir kez yapıldığını kontrol et.
- **Senaryo:** Bellek → **Nasıl kullanılır:** Aynı kişisel bilgiyi iki oturumda sor, sonra sil ve üçüncü oturumda gerçekten geri gelmediğini kontrol et.
- **Senaryo:** Studio → **Nasıl kullanılır:** Yerel adresi internete açma; uzaktan bakmak için önce giriş ve şifreli bağlantı kur.

## Alternatifler
- **LangGraph** — Durum geçişlerini açıkça çizdiğin, daha yaygın bir çatı istiyorsan.
- **Temporal** — Yapay zekâdan bağımsız, olgun dayanıklı iş akışı gerekiyorsa.
- **Doğrudan model SDK'sı** — Tek istek ve birkaç araç işi çözüyorsa.
- **Mastra** — TypeScript'te daha derli toplu ajan ve iş akışı araçları arıyorsan.
- **CrewAI** — Python ile rol tabanlı ajan ekipleri yazacaksan.
- **Inngest** — Ajan çatısı değil, olayla başlayan ve yeniden denenen arka plan işleri gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** TypeScript ile günlerce süren, olaylarla uyanan ve ortak bütçeli ajanlar geliştiriyorsan.
- ❌ **Kullanma:** Tek model çağrısı yetiyorsa, Windows ana ortamınsa veya aylarca değişmeyen bir API arıyorsan.
