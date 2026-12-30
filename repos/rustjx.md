# rustjx — Rust sunucusunda HTML üreten React çatısı

**Repo:** https://github.com/RustJX/rustjx · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
RustJX, sayfaları React/TSX ile, veri yüklemeyi Rust ile yazdığın bir web çatısıdır. İlk açılışta hazır HTML gönderir, sonraki geçişleri React yapar. Uygulamayı tek çalıştırılabilir dosya olarak yayımlayabilirsin. Statik sayfa üretimi, yönlendirme ve deneysel TypeScript API desteği de bulunur.

Bir sayfa istendiğinde Rust kodu veritabanından veya servisten bilgiyi alır, React de bu bilgiyle hazır HTML üretir. Tarayıcı ilk içeriği hemen gösterir; sonraki bağlantı tıklamalarında ise yalnız gereken bölüm değişir. İki taraf aynı projede durduğu için ayrıca bir Node sunucusu ve onunla konuşan ikinci bir API kurman gerekmeyebilir.

React'i sunucuda çalıştırmak için iki motor seçeneği var. V8 daha yoğun siteler için, Boa ise az ziyaret alan küçük uygulamalar için anlatılıyor. İçeriği her istekte değişmeyen sayfaları derleme sırasında HTML'e çevirip aynı programdan sunmak da mümkün.

## Kullanım alanları
- Var olan Rust servisine web paneli eklemek.
- Arama motoruna açık ürün veya belge sitesi hazırlamak.
- Küçük sunucuda tek dosyayla uygulama yayımlamak.
- React arayüzünü Rust veri koduyla birleştirmek.
- Belge sitesinin sayfalarını yayın öncesinde statik HTML yapmak.
- Eski adresleri arama sonuçlarını kaybetmeden yeni yola yönlendirmek.
- Kurum içi raporu müşterinin sunucusuna tek dosya olarak vermek.

## Avantajlar
- **Basit dağıtım:** temel uygulama için ayrı Node sunucusu gerekmez.
- **İlk HTML hazır:** sayfa içeriği JavaScript yüklenmeden görülebilir.
- **Geliştirme döngüsü:** `cargo rustjx dev` değişince derler ve sayfayı yeniler.
- **İndirilen başlangıç paketleri doğrulanıyor;** lisans MIT.
- **Hata terminalde kalıyor:** geliştirme komutu bozuk TSX veya Rust yüzünden kapanmıyor. Dosyayı düzeltince aynı oturumda yeniden kuruluyor.
- **Başlangıç adımı kısa:** `cargo rustjx new my-app` örnek sayfa, stil ve TypeScript ayarını birlikte hazırlıyor; esbuild sürümü de sabit geliyor.
- **Gerçekçi örnekler var:** Docker ile yayınlanan sayfalar, giriş sistemi ve Node ile Rust'ın birlikte çalıştığı uygulama ayrı klasörlerde duruyor.
- **Yönlendirme düşünülmüş:** adres taşırken sorgu bölümünü koruyabiliyorsun. Reklam veya arama bağlantısındaki parametrelerin kaybolmaması küçük ama önemli bir ayrıntı.
- **Sınırı yazılı deneysel API:** TypeScript işleyicisinin süre, çağrı ve özellik sınırları belgeye eklenmiş; tam tarayıcı uyumu varmış gibi anlatılmıyor.

## Dezavantajlar
- **İki dünya bilmelisin:** Rust, React ve TSX aynı projede.
- **Veri kodu çökerse 500 dönmüyor:** bağlantının yanıtsız kapandığı açık kayıtta gösteriliyor ([#129](https://github.com/RustJX/rustjx/issues/129)).
- **Windows geliştirmesinde sorun:** sunucu açıkken yeniden derleme başarısız olabiliyor ([#128](https://github.com/RustJX/rustjx/issues/128)).
- **npm tamamen bitmiyor:** ek React paketleri için ayrı kurulum gerekir.
- **Bulut komutları henüz yol haritasında;** RJX Cloud erken erişim bekleme listesinde. TypeScript API deneysel.
- **TypeScript işleyicisi yalıtım değildir:** belge bunu açıkça söylüyor. Kullanıcının yüklediği kodu orada çalıştırmak güvenli olmaz.
- **İki derleyici hatası karışabilir:** bir veri alanının adı değişince Rust, TSX veya tarayıcı tarafında farklı hata görebilirsin. Ortak tip düzenini erken kurmak gerekir.
- **Tek dosya her şeyi çözmez:** yüklenen kullanıcı resimleri, veritabanı ve gizli ayarlar programın dışında kalır; güncellemede bunların yolunu ayrıca planlamalısın.
- **Paylaşım örneği az:** Next.js için bulduğun eklenti veya barındırma rehberi burada doğrudan geçerli olmayabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **374** · Fork: **30** · Açık issue/PR: **23** · Son commit: [2026-12-26](https://github.com/RustJX/rustjx/commit/b558ecf1038ef7c4748e66a3d54c21b7fe0c66ad) · Son sürüm: [v0.3.2](https://github.com/RustJX/rustjx/releases/tag/v0.3.2) (2026-12-22) · Son push: 2026-12-26 · Arşiv: hayır · [GitHub](https://github.com/RustJX/rustjx)
- Değerlendirme (2026-12-30): **aktif, erken sürüm** — 6 Aralık 2026'da açıldı, 0.3.2 yayımlandı, son değişiklik 26 Aralık. Belgeler ve kayıtlar incelendi, uygulama kurulmadı.

## Best practices
- **Senaryo:** İlk sayfa → **Nasıl kullanılır:** JavaScript'i kapat, ürün adı ve fiyatının HTML'de göründüğünü kontrol et.
- **Senaryo:** Hata dayanıklılığı → **Nasıl kullanılır:** Veri yüklemede `panic!` yerine hata sonucu dön ve ters vekil sunucuda boş yanıtı izle.
- **Senaryo:** Yayın → **Nasıl kullanılır:** Derlenen dosyayı temiz makinede çalıştır; görselleri, yönlendirmeyi ve geri dönüşü dene.
- **Senaryo:** Uygunluk testi → **Nasıl kullanılır:** Önce listeleme, ayrıntı ve hata sayfası olan üç yollu küçük bir uygulama yaz. Bir ekip üyesi yalnız Rust, diğeri yalnız React bölümünü değiştirebiliyor mu bak.
- **Senaryo:** Veri yükleme → **Nasıl kullanılır:** Zaman aşımı, boş sonuç ve yetkisiz kullanıcı için üç ayrı yanıt hazırla. #129 kapanana kadar paniğin 500 sayfasına dönüşeceğini varsayma.
- **Senaryo:** Motor seçimi → **Nasıl kullanılır:** Aynı sayfayı V8 ve Boa ile 100 istek boyunca çalıştır. Yalnız ilk yanıtı değil, bellek ve en yavaş isteği de kaydet.
- **Senaryo:** Windows ekibi → **Nasıl kullanılır:** Geliştirme sunucusunu kapatmadan üç kez dosya değiştir. Yeniden derleme kilitleniyorsa WSL kullan veya ilgili kayıt kapanana kadar ana araç yapma.
- **Senaryo:** Paket ekleme → **Nasıl kullanılır:** Node paketini kullanmadan önce sunucuda da çalışıp çalışmadığını kontrol et. `window` isteyen bir grafik kitaplığını yalnız tarayıcı tarafında yükle.
- **Senaryo:** Yayın → **Nasıl kullanılır:** Eski ve yeni programı yan yana sakla. Sağlık adresi, yavaş veri ve hatalı sayfa sınandıktan sonra trafiği değiştir, sorun olursa önceki dosyaya dön.

## Alternatifler
- **Next.js** — React ekibi daha geniş paket ve barındırma desteği istiyorsa.
- **Leptos** — Arayüzü de Rust ile yazacaksan.
- **Axum + basit HTML** — Az sayıda sayfada React gerekmiyorsa.
- **Inertia.js** — Mevcut sunucu uygulamasına ayrı API yazmadan React ekranı ekleyeceksen.
- **Dioxus** — Web ve masaüstü arayüzünü birlikte Rust ile yazmak istiyorsan.

## Karar özeti
- ✅ **Kullan:** Rust veri katmanını React arayüzüyle tek programda sunmak ve genç çatının değişmesini kaldırmak istiyorsan.
- ❌ **Kullanma:** Windows'ta sorunsuz geliştirme, geniş eklenti ekosistemi veya kararlı uzun vadeli API gerekiyorsa.
