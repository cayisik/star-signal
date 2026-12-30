# tastelab — Kodlama ajanıyla arayüz taslaklarını tarayıcıda karşılaştırma

**Repo:** https://github.com/PostHog/tastelab · **Dil:** Rust · **Lisans:** MIT (Cargo.toml)

## Ne işe yarar?
tastelab, kodlama ajanının hazırladığı arayüz taslaklarını kod yazılmadan önce tarayıcıda seçmeni sağlar. İki düzeni yan yana görebilir, metni yerinde değiştirebilir, taslağın üstüne yorum veya çizim bırakabilirsin. "Build this" dediğinde seçimin ajana gider. PostHog tarafından yayımlanan yerel bir MCP sunucusudur; Claude Code, Codex, Cursor, OpenCode ve Pi ile çalışır.

Ajan önce ekranı kodlamak yerine iki kısa soru sorabilir: bilgi mi yoğun olmalı, yoksa boş alan mı öne çıkmalı? Seçimlerin ardından tarayıcıda yan yana taslaklar gelir. Metni kendin değiştirip çizgiyle açıklama yapabilirsin. "Build this" seçeneği, onaylanan görünümü gerçek projeye uygulama işini başlatır; taslağın kendisi bitmiş uygulama değildir.

Tek oturumda uzun bir arayüz tartışması yapmak yerine kararlar adımlara ayrılır. Bir taslağı beğenmediğinde "pivot" ile bütünüyle farklı yön isteyebilir, küçük düzeltmede ise aynı oturumla devam edebilirsin.

Aracın en yararlı olduğu an, ajan üç satırlık istekten tek başına bir tasarım seçmeye çalıştığı andır. Burada karar anı görünür olur: önce amaç ve yoğunluk, sonra yerleşim ve metin, en son kod uygulaması gelir.

## Kullanım alanları
- Yeni ayar sayfası için iki yerleşimi karşılaştırmak.
- Boş sayfa ve düğme metinlerini yerinde düzeltmek.
- Menü açılış hareketleri arasından seçmek.
- Aklındaki kaba düzeni çizip ajana göstermek.
- Yeni kullanıcı ekranında önce soru, sonra bilgi yoğunluğu kararını almak.
- Ajanın önerdiği menüyü kendi kaba çiziminle karşılaştırmak.
- Kalabalık bir ayar sayfasında hangi bölümün gizleneceğini seçmek.

## Avantajlar
- **Geri dönüşü ucuz:** yanlış yönü uygulama kodu yazılmadan elersin.
- **Net geri bildirim:** seçim, yorum ve metin farkı aynı oturumda ajana ulaşır.
- **Yerel çalışır:** sunucu varsayılan olarak yalnız kendi bilgisayarına açılır.
- **Kurulum doğrulanır:** indirilen dosyanın SHA-256 değeri kontrol ediliyor.
- **Seçme biçimi yalnız iki düğme değil:** kabul, belki ve reddet işareti, yorum ve metin düzeltmesi birlikte kalıyor. Neden beğenmediğini ajan ayrı bir mesajdan tahmin etmiyor.
- **Oturum geçmişi görünüyor:** üstteki adımlardan geri dönüp önceki taslağın neden elendiğini hatırlayabilirsin.
- **Birden çok ajan destekliyor:** kaynak yolu belli bir modele bağlı değil. MCP kullanan Claude Code, Codex, Cursor ve Pi arasında aynı sunucuyu kullanabiliyorsun.
- **Port doluysa uyum sağlıyor:** 4179 açık değilse sonraki uygun numarayı deniyor; ilk açılışı elle ayarlamaya zorlamıyor.

## Dezavantajlar
- **Gerçek uygulama değildir:** taslak, projenin yazı tipi, verisi ve bileşenlerinden farklı görünebilir.
- **Sürekli insan ister:** sen seçmeden ajan sonraki adıma geçemez.
- **Metin düzenleme işaret ister:** ajan alanları doğru etiketlemezse yerinde değiştirme çalışmaz.
- **Ayrı lisans dosyası yok:** MIT bilgisi Cargo.toml içinde; kurumsal kullanımda netleştir.
- **Günlük sürüm denetimi yapar;** istemezsen `TASTELAB_NO_UPDATE_CHECK=1` kullan.
- **Taslak gerçek veriyi saklayabilir:** kısa İngilizce kutuya sığan düzen, Türkçe ad ve hata mesajında bozulabilir. Örnek veriyi baştan seçmek önemlidir.
- **Etiketler unutulursa düzenleme eksik kalır:** ajan her değiştirilebilir metni doğru işaretlemezse sen kutuya tıklasan da yazamazsın; açık #6 kaydı da yer gösterme sorununu anlatıyor.
- **Görsel uyum testi değildir:** seçtiğin iki kutunun yan yana güzel durması, klavye, küçük ekran veya gerçek veriyle çalıştığını göstermez.
- **Çok tur karar yorgunluğu yaratır:** her düğme için yeni taslak istemek, sonuçları hatırlamayı zorlaştırır. İki veya üç anlamlı seçimden sonra uygulamaya geçmek daha sağlıklıdır.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **834** · Fork: **23** · Açık issue/PR: **3** · Son commit: [2026-12-22](https://github.com/PostHog/tastelab/commit/5a83a91710c380f80beda410a48583f079bc51c1) · Son sürüm: [v0.2.1](https://github.com/PostHog/tastelab/releases/tag/v0.2.1) (2026-12-21) · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/PostHog/tastelab)
- Değerlendirme (2026-12-30): **aktif, erken sürüm** — 9 Aralık 2026'da açıldı, 0.2.1'de; son değişiklik 22 Aralık. Belgeler incelendi, oturum açılmadı.

## Best practices
- **Senaryo:** Yeni ekran → **Nasıl kullanılır:** Ajana kod yazmadan önce iki kısa soru sormasını ve yalnız yerleşimi farklı iki taslak vermesini söyle.
- **Senaryo:** Türkçe metin → **Nasıl kullanılır:** En uzun düğme yazısını dar ekranda dene, sonra taslağı onayla.
- **Senaryo:** Teslim → **Nasıl kullanılır:** Seçilen taslağı gerçek sayfayla aynı genişlikte karşılaştır, klavye ve hata durumlarını ayrıca iste.
- **Senaryo:** İlk seçim → **Nasıl kullanılır:** Ajandan önce referans ve bilgi yoğunluğu sorularını iste. Aynı anda üç ayrı ürün türü önerirse kararın neden belirsiz kaldığını görmek zorlaşır.
- **Senaryo:** Taslak ayrımı → **Nasıl kullanılır:** İki seçeneğin yalnız renk değil, ana iş akışında farklı olmasını iste. Böylece birini seçtiğinde ne kazandığını açıklayabilirsin.
- **Senaryo:** Gerçek içerik → **Nasıl kullanılır:** En uzun Türkçe etiketi, boş durumu ve hata yazısını taslağa koy. Sonradan yazının taşması seçimin asıl nedenini yok edebilir.
- **Senaryo:** Uygulama sınırı → **Nasıl kullanılır:** "Build this" tuşundan önce değişecek dosya veya bileşenleri ajandan özetletip onayla. Taslağı onaylamak bütün projeyi yeniden yazma izni değildir.
- **Senaryo:** Son kontrol → **Nasıl kullanılır:** Seçilen tasarımı canlı sayfada aynı pencere genişliğinde aç. Klavye odağını, yükleme hâlini ve hatayı da deneyip ancak sonra teslim et.
- **Senaryo:** Aynı seçimi paylaşmak → **Nasıl kullanılır:** Son onayladığın taslağı, reddettiğin seçeneği ve nedenini ekip notuna yaz. Bir hafta sonra yalnız ekran görüntüsüne bakan kişi hangi düşünceyle karar verildiğini anlayabilsin.
- **Senaryo:** Güncelleme → **Nasıl kullanılır:** Ajanı kapatıp açmadan yeni özelliği varsayma. İkili dosya yenilendikten sonra MCP istemcisinin gerçekten yeni sürüme bağlandığını kontrol et.

## Alternatifler
- **html-canvas** — HTML taslaklarını daha serbest biçimde işaretlemek istiyorsan.
- **Figma** — Ekipçe ayrıntılı tasarım ve ortak dosya gerekiyorsa.
- **Storybook** — Gerçek bileşenlerin bütün durumlarını inceleyeceksen.
- **Penpot** — Ekipte açık kaynak bir tasarım dosyasını elle düzenlemek istiyorsan.
- **Excalidraw** — Kod ajanı olmadan yalnız kaba akış ve kutu çizimi yetiyorsa.

## Karar özeti
- ✅ **Kullan:** Ajanın kodlamadan önce sana somut arayüz seçenekleri göstermesini istiyorsan.
- ❌ **Kullanma:** Bitmiş tasarımın varsa, otomatik görsel test arıyorsan veya onay veremeyeceğin gözetimsiz bir iş yürütüyorsan.
