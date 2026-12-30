# tear — Eşzamanlı işlemleri farklı sıralarda sınayan test araçları

**Repo:** https://github.com/anomalyco/tear · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Tear, arada bir çıkan eşzamanlılık hatalarını bulmak için gerçek uygulamanı binlerce farklı işlem sırasıyla çalıştıran bir test aracıdır. Sen kullanıcının yapabileceği işlemleri ve hiç bozulmaması gereken kuralı yazarsın. Tear hatayı en kısa adımlara indirir ve aynı hatayı her makinede yeniden oynatan bir anahtar verir. TypeScript, Rust, Swift ve Kotlin için kullanılabilir.

Testin üç parçası vardır: olası eylemler, uygulamanın o anki durumu ve hiçbir zaman bozulmaması gereken kural. Tear bu eylemleri farklı sıralarda ve bazen aynı anda çalıştırır; her adımdan sonra kuralı yeniden denetler. Sorun bulunca gereksiz adımları atar. Sana "yüzlerce işlemden biri hata verdi" yerine birkaç adımlık bir hikâye bırakır.

Örneğin iki kişinin son bileti aynı anda aldığı durumu elle tutturmak zordur. Tear burada zamanı, ağı ve bekleyen işleri denetleyerek aynı sırayı yeniden oluşturur.

## Kullanım alanları
- Aynı koltuğun iki kişiye satılmasını yakalamak.
- Çevrimdışı değişikliklerin eşitlemede kaybolmadığını sınamak.
- İstemci ve sunucuyu aynı denetimli ağda çalıştırmak.
- Bir işlev için rastgele girdilerle kural testi yazmak.
- Ajana olası yarış hatalarını aratmak.
- Veritabanı sorgularının değişen sırasını gerçek MySQL sunucusunda sınamak.
- Bir hatayı ekip arkadaşına uzun kayıt yerine tekrar anahtarıyla göndermek.
- Ödeme sayfasında çift tıklama, geç gelen yanıt ve iptalin birlikte ne yaptığını görmek.

## Avantajlar
- **Gerçek kodu çalıştırır:** ödeme gibi dış hizmetler dışında sahte bileşen istemez.
- **Hata tekrar edilebilir:** anahtarla aynı işlem sırasına dönülür.
- **Anlaşılır sonuç:** `tear view` her adımı ve yanıtı gösterir.
- **Var olan testlere uyum:** özellik testleri Bun, Vitest, Jest, `cargo test` ve XCTest içinde çalışır.
- **Bilerek konmuş hata testi:** `--plant-bug`, aracın gerçekten bulabildiğini görmeni sağlar.
- **Bütün sistemi kapsayabilir:** istemci, sunucu ve tarayıcı aynı test içinde çalışır. Tear araya girip ağ ve zaman sırasını yönetir.
- **Kademeli başlanabilir:** önce yalnız bir işlevde özellik testi, sonra gerçek uygulama testi yazabilirsin; ikisi için ayrı ürün seçmek gerekmez.
- **Araştırma görünür:** `tear view --explore` yalnız hatalı yolu değil, hangi dalların denenip hangilerinin kaldığını gösterir.
- **Üç dilde aynı motor:** TypeScript, Rust ve Swift ekipleri küçültme ve yeniden oynatma mantığını paylaşabilir.
- **Dış hizmete gerek kalmadan denenir:** ödeme veya dil modeli gibi bileşenlerin yerine denetimli yanıt konabiliyor. Test hem para harcamıyor hem de aynı cevabı her koşuda alıyor.
- **Ajan için hazır başlangıç var:** beceri, ajandan projeye küçük bir model eklemesini ve bilerek konmuş hatayı yakaladığını göstermesini istiyor.

## Dezavantajlar
- **Yalnız yazdığını dener:** modelde olmayan işlem veya kural bulunmaz.
- **Bun gerekir:** `*.tear.ts` model testleri Node projesinde bile Bun ister.
- **Windows'ta eksikler:** derleme ve yol çözümleme sorunları açık ([#508](https://github.com/anomalyco/tear/issues/508)).
- **Ağ hatası gizlenebilir:** bir sunucu bağdaştırıcısının bağlantı hatasında başarılı çıktığı bildirilmiş (#510).
- **Kotlin paketi yayımlanmamış;** kaynak kopyası gerekiyor. Fiziksel iPhone için denenmiş komut yok.
- **Genç sürüm:** 0.4.0; komutlar ve kayıt biçimi değişebilir.
- **Yanlış kural gerçek hatayı kaçırır:** "istek başarılı döndü" demek yetmez; bakiye, stok ve kayıt sayısı gibi kullanıcıya önemli sonucu tarif etmek gerekir.
- **Test süresi kolay büyür:** eylem ve kullanıcı sayısı arttıkça olası sıra çoğalır. Binlerce koşu, bütün olasılıkların denendiği anlamına gelmez.
- **Dolu iletişim kanalı takılabilir:** Unix'te süreç bağlantısı bazı durumlarda sonsuza kadar bekleyebiliyor (#509); CI işine üst süre sınırı koy.
- **Cloudflare yapılandırması sınırlı:** `wrangler.jsonc` ve `wrangler.json` okuma desteği hâlâ açık istek (#503). Yalnız bu biçimi kullanan projede ek ayar yazman gerekebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **2.374** · Fork: **95** · Açık issue/PR: **73** · Son commit: [2026-12-30](https://github.com/anomalyco/tear/commit/c6adad115d15d59397672147dd764c42f59fc415) · Son sürüm: [v0.4.0](https://github.com/anomalyco/tear/releases/tag/v0.4.0) (2026-12-16) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/anomalyco/tear)
- Değerlendirme (2026-12-30): **aktif** — 10 Aralık 2026'da açıldı, düzeltmeler sürüyor. Belgeler ve kayıtlar incelendi, test yazılmadı.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** `tear init shop` örneğini `--plant-bug` ile çalıştır, hatayı gör, sonra `--fixed` ile karşılaştır.
- **Senaryo:** Rezervasyon → **Nasıl kullanılır:** Tek kural yaz: satılan bilet kapasiteyi aşmasın. Önce iki kullanıcı ve üç işlemle başla.
- **Senaryo:** Hata düzeltme → **Nasıl kullanılır:** Tekrar anahtarını kayda ekle, düzeltmeden önce ve sonra çalıştır, ardından yeni sıralarda da ara.
- **Senaryo:** CI → **Nasıl kullanılır:** Her PR'da kısa, gece uzun arama yap; sürümü sabitle.
- **Senaryo:** Model yazma → **Nasıl kullanılır:** Kullanıcı düğmelerini tek tek kopyalama. "Yer ayır", "öde" ve "iptal et" gibi üç anlamlı eylemle başla, sonra yalnız gereken durum bilgisini ekle.
- **Senaryo:** Ajan kullanımı → **Nasıl kullanılır:** Ajandan önce hataya ait kuralı düz cümleyle yazmasını iste. Kodda kuralı zayıflatarak testi geçirdiyse çözümü kabul etme.
- **Senaryo:** Kanıt → **Nasıl kullanılır:** Bilerek konmuş hatayı düzeltmeden önce ve sonra çalıştır. Tear iki durumu ayırt etmiyorsa bulduğunu söylediği başka hatalara da temkinli yaklaş.
- **Senaryo:** Uzun arama → **Nasıl kullanılır:** Gece çalışmasında süreyi, bulunan yeni durum sayısını ve tekrar anahtarlarını sakla. Aynı testin ertesi gün başka sonuç vermesi hata değil, yeni bir sıranın denenmesi olabilir.
- **Senaryo:** Uygun hedef → **Nasıl kullanılır:** Önce daha önce gerçekten yaşanmış bir yarış hatasını seç. Araç bilinen sorunu bulamıyorsa modelini düzeltmeden geniş taramaya geçme.

## Alternatifler
- **fast-check** — TypeScript'te yalnız rastgele girdili test yetiyorsa.
- **Loom** — Sadece Rust iş parçacığı sıralarını inceleyeceksen.
- **k6** — Doğruluk değil, yük altında hız ölçeceksen.
- **Stryker** — Eşzamanlılık değil, mevcut testlerin koddaki küçük hataları yakalayıp yakalamadığını ölçecekse.
- **Jepsen** — Dağıtık veritabanını ağ bölünmesi altında derinlemesine sınamak gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** "Bazen oluyor" denen hataları aynı sırayla yeniden üretip düzeltmek istiyorsan.
- ❌ **Kullanma:** Windows ana ortamınsa, yalnız yük testi gerekiyorsa veya sistemin kurallarını yazacak zamanın yoksa.
