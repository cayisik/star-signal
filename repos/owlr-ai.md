# owlr — kod ajanlarının değişikliklerini proje haritasında gösteren editör eklentisi

**Repo:** https://github.com/JJordan0C/owlr-ai · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
owlr, kodlama ajanının editörde ne yaptığını canlı gösteren bir eklentidir. Claude Code, Codex veya Gemini dosya okuyunca ilgili satır açılır, düzenlemeler ajanın adını taşıyan imleçle oynatılır. Ayrıca projedeki bileşen, sayfa, API yolu ve veritabanı ilişkilerini haritaya çizer. Her istekten sonra mimaride neyin değiştiğini inceleyebilirsin.

owlr üç farklı soruya cevap verir: ajan şu an hangi dosyada, hangi parçalar birbirine bağlı ve son istek neyi değiştirdi? Canlı takipte dosya otomatik açılır. Haritada okunan ve değişen kartlar ajanın rengini alır. İnceleme ekranında ise yeni bağlantı yeşil, değişen sarı ve kalkan kırmızı görünür.

İlk yapay zekâ taraması projedeki teknolojileri doğrulamak için kod yapısı ve bazı belge parçalarını gönderebilir. Sonraki tarama yerelde sürer. Bu ayrımı görmeden özel projede "hepsi yerel" dememek gerekir.

## Kullanım alanları
- Ajanın hangi dosyaları okuduğunu izlemek.
- Yeni bir API'nin hangi ekrana bağlandığını görmek.
- Her istekten sonra eklenen tablo ve yolları kontrol etmek.
- Yeni ekip üyesine proje yapısını göstermek.
- Ajan komutlarını görünür terminalde çalıştırmak.
- Ajanın yanlış dosyayı okumaya başladığını erkenden fark etmek.
- Yeni API'nin eski istemcide hangi çağrıya dokunduğunu bulmak.
- Bir öğrenciye arayüz, sunucu ve veritabanı bağlantısını göstermek.

## Avantajlar
- **Canlı ve geriye dönük:** düzenlemeyi izleyebilir, durdurabilir veya sonuca geçebilirsin.
- **Harita yerel:** ilk isteğe bağlı yapay zekâ taramasından sonra farklar bilgisayarda hesaplanıyor.
- **Mimari özeti:** "+1 tablo, +3 yol" gibi değişiklikler dosya farkından daha hızlı anlaşılır.
- **Geniş editör desteği:** VS Code, Cursor, Antigravity ve Open VSX editörleri.
- **MIT lisanslı;** yerel bağlantı HMAC ile doğrulanıyor.
- **Komut görünür kalıyor:** `owlr run`, ajanın terminal işini ayrı sekmeye taşıyor ve çıkış kodunu geri veriyor. Arka planda ne çalıştığını tahmin etmek azalıyor.
- **Ajanlar ayrı renkte:** Claude ve Codex'in dokunduğu dosyaları tek bakışta ayırabiliyorsun; aynı anda çalışan iki işte bu yararlı.
- **Geniş kod taraması var:** Next.js, NestJS, Express, FastAPI, Go, Spring ve SQL gibi yaygın yapıların bağlantılarını bulmayı hedefliyor.
- **Editör kapanınca Windows Terminal yolu var:** komut sekmesinin tamamı tek editör penceresine bağlı kalmak zorunda değil.
- **Dosya ile isteği bağlıyor:** son değişiklikler belirli isteme ve commit'e ait gruplar hâlinde duruyor. Bir mimari parçanın neden eklendiğini tek başına dosya farkından daha hızlı bulabilirsin.

## Dezavantajlar
- **Dikkat dağıtabilir:** otomatik takip çalıştığın dosyanın odağını ajana verebilir.
- **Geri alma haritaya yansımayabilir:** Undo sonrası eski ajan değişikliği görünmeye devam edebiliyor ([#100](https://github.com/JJordan0C/owlr-ai/issues/100)).
- **İlk yapay zekâ taraması token harcar** ve seçilmiş belge ile kod yapısını sağlayıcıya gönderir.
- **Kanca kurar:** ajanın komut akışına eklenen ayarları önce incelemelisin.
- **Hareket azaltma seçeneği henüz yok** (#70); uzun canlı yazım bazı kullanıcıları rahatsız edebilir.
- **Harita davranış testi değildir:** API bağlantısı görünse de istek çalışmıyor olabilir.
- **Statik bağlantı gerçek istek değildir:** harita çağrıyı görebilir ama kimlik kontrolü, özellik ayarı veya çalışma zamanındaki adres yüzünden yol hiç kullanılmayabilir.
- **Büyük değişiklikte görüntü kalabalıklaşır:** onlarca kart ve canlı imleç, tek bir önemli test hatasını gizleyebilir. Takibi her görevde açık tutma.
- **Kancalar ekip düzenini değiştirir:** eklenti ajanın mevcut kancalarıyla sıraya girer. Başka araçlar da aynı olaya bağlıysa her birini tek tek sınamalısın.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.243** · Fork: **54** · Açık issue/PR: **8** · Son commit: [2026-12-29](https://github.com/JJordan0C/owlr-ai/commit/3111d85f70b3a594f171d6db249df2aa4683e04e) · Son sürüm: [v0.1.35](https://github.com/JJordan0C/owlr-ai/releases/tag/v0.1.35) (2026-12-29) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/JJordan0C/owlr-ai)
- Değerlendirme (2026-12-30): **aktif** — 7 Aralık 2026'da açıldı, sık sürüm çıkarıyor. Belgeler ve açık kayıtlar incelendi, eklenti kurulmadı.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Tek ajan seç, küçük bir projede dene ve `owlr status` ile bağlantıyı kontrol et.
- **Senaryo:** Özel kod → **Nasıl kullanılır:** Yapay zekâ taramasını atla veya Review input ekranındaki içeriği okumadan gönderme.
- **Senaryo:** İnceleme → **Nasıl kullanılır:** Mimaride değişen kutudan dosya farkına in, sonra ilgili testi çalıştır.
- **Senaryo:** Geri alma → **Nasıl kullanılır:** Undo sonrası projeyi yeniden tara ve haritayı `git diff` ile karşılaştır.
- **Senaryo:** İlk tarama → **Nasıl kullanılır:** Gönderilecek girdiyi oku, `.env` ve özel müşteri dosyalarının seçilmediğini gör. Sonra yerel taramanın gerçekten model çağırmadığını ağ izinden doğrula.
- **Senaryo:** Canlı kullanım → **Nasıl kullanılır:** Yalnız hata ararken Auto takibi aç. Kod yazarken kapatıp sonuç aşamasında harita farkını incele; böylece odağın sürekli değişmez.
- **Senaryo:** Mimari incelemesi → **Nasıl kullanılır:** Yeni yolu haritada bulduktan sonra test isteği gönder. Sadece yeşil bağlantı görmek API'nin doğru veri döndürdüğünü kanıtlamaz.
- **Senaryo:** Eklenti kaldırma → **Nasıl kullanılır:** Kancaların ve `owlr` komutunun da kaldırıldığını kontrol et. Yalnız editör eklentisini kapatırsan ajan ayarı arkada kalabilir.
- **Senaryo:** Ekip kullanımı → **Nasıl kullanılır:** Önce iki farklı ajanla aynı küçük değişikliği yap. İsim, imleç ve son değişiklik kaydının karışmadığını gördükten sonra herkesin editörüne kur; eksik görünen dosyayı her zaman Git farkından doğrula.

## Alternatifler
- **atlas** — Claude Code değişikliklerini ayrı bir etkileşimli sayfada görmek istiyorsan.
- **GitLens** — Satır sahibi ve commit geçmişi daha önemliyse.
- **VS Code Git görünümü** — Yalnız son farkı okumak yetiyorsa.
- **dependency-cruiser** — JavaScript projesinde bağımlılık kurallarını ve grafiğini otomatik denetleyeceksen.
- **Sourcegraph** — Ajan hareketi değil, büyük kod tabanında sembol ve çağrı araması istiyorsan.

## Karar özeti
- ✅ **Kullan:** Ajanın kodu nasıl okuduğunu ve mimariyi nasıl değiştirdiğini editörde izlemek istiyorsan.
- ❌ **Kullanma:** Ajan kancası kuramıyorsan, dikkat dağıtmayan bir editör istiyorsan veya yalnız test sonucuna bakacaksan.
