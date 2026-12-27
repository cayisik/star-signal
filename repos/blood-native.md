# blood-native — Blood dilinde yazılmış iOS/Android uygulamalarını React Native'in Fabric renderer'ına gerçek native görünümlerle çizen, Expo ile koşan erken alfa çerçevesi

**Repo:** https://github.com/erkamyaman/blood-native · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Blood Native, yeni derlenen dil Blood ile yazdığınız telefon uygulamalarını React Native'in Fabric renderer'ına (render — ekrana çizme) doğrudan çizer: ekran gerçek iOS/Android görünümlerinden oluşur ve React render yolunda hiç yoktur. Ekranlar, mantık, hareket ve testlerin hepsi Blood'dadır; uygulamayı Expo ile oluşturur, sıcak yenilemeyle (hot reload) koşturursunuz — geliştirmede kod JavaScript'e, release build'de makine koduna derlenir. Proje bağımsızdır; Anomaly, Expo, Coralogix ya da Meta ile ilişkili değildir ve erken alfadır.

## Kullanım alanları
- Blood ile telefon uygulaması: `npx blood-native new my-app`, `npx expo start` — Expo Go ile QR tarama ya da simülatörde koşma; iOS derlemede Mac şart
- Native ekranlar: metin, resim, kaydırma görünümleri, uzun listeler, alanlar, anahtarlar, çek-yenile ve spinner'lar; adımlar yalnızca değişeni gönderir
- Native gezinme: sistem geri hareketiyle yığınlar, başlıklar, modallar ve sayfalar; telefonun kendi sekme çubuğuyla sekmeler
- Hareket ve fizik: Blood'da kare kare yaylar (springs), "hareketi azalt"a uyan sürüklemeler; derecelendirme örnekleri Tour uygulamasında
- Expo modüllerine çağrı: `v.call("power", "ExpoBattery", ...)` gibi isimle çağrı; harita/video/web sayfasını `v.native` ile başka kitaplığın native görünümü olarak çizme
- Telefonsuz testler: `native.Test` ile dokun, yaz, isteğe cevap ver, zaman geçir ve ekranı oku; tarayıcı önizlemesi `npm run web`

## Avantajlar
- Hız iddiası ölçülü: aynı native renderer'da 10.000 satırda seçim 2,1 ms, 50.000 isimde harf yazma 7,2 ms — fark kodun kendisinde (release'de makine kodu, React Native'de JS motoru)
- Native görünümler: ekranlar telefonun kendi kontrolleri; Flexbox, degrade, gölge, koyu mod değer olarak yazılır, yanlış yazım derleme hatasıdır
- React yok: hooks, JSX, JavaScript yazılmaz; `State`/`Msg`/`draw`/`on` döngüsüyle ekran ve mantık tek dosyada, ajanlar için şablonda `AGENTS.md` var
- Sıcak yenileme hızlı: Android emülatörde kayıttan ekrana 0,9-1,5 sn; derleme hatasında telefon dosya/satır/mesajı gösterir
- Temiz yaşam döngüsü: istek ve zamanlayıcılar çizildikleri sürece yaşar, kayan satır isteğini durdurur; yaylar Reduce Motion'a uyar
- Topluluk ve tempo: 30 katkıcı, 27 Aralık'ta v0.2.2 — bu listedeki diğerlerine göre belirgin biçimde çok katkıcılı ve aktif

## Dezavantajlar
- Erken alfa ve hızlı kırılma: 24 Aralık 2026'da başladı, Blood'un kendisi pre-alfa; isimler değişebilir, API garantisi yok — README açıkça "güvenli olması gereken bir şeyi bununla yapmayın" der
- Gerçek telefonda denenmedi: tüm denemeler tek Mac'te simülatör/emülatör (iOS 27.2 simülatör, Android 16 emülatör); açılış süresi ve bellek gerçek telefonda ölçülmedi
- Platform şartları: iOS derleme Mac ister (Windows'ta yalnız tarayıcı/Android), Android'de derlenmiş kod için 64-bit ARM telefon gerekir, diğerleri yavaş JS kopyasına düşer; iOS 17+ / Android 9+
- Geliştirme yavaşlığı: geliştirirken kod JavaScript'e derlenir ve React Native `memo`'ya göre 2-3,5 kat yavaş; hız kazancı release build'dedir
- Bilinen boşluklar: kayan görünüm içinde sürükleme çalışmaz, havadan güncelleme (OTA) EAS Update ile değil elle takas bundle ile denendi; 19 açık issue var
- Bağımlılık zinciri hassas: Blood 0.0.23, Expo SDK 58, wasm yazabilen clang/llvm/NDK gerekir; Blood Native bağımsız projedir, Anomaly/Expo desteği anlamına gelmez

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **397** · Fork: **45** · Açık issue: **19** · Son commit: [2026-12-27](https://github.com/erkamyaman/blood-native/commit/f4c54dd0e4dcb33de18c9f94d2c23915e788f392) · Son sürüm: [v0.2.2](https://github.com/erkamyaman/blood-native/releases/tag/v0.2.2) (2026-12-27) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/erkamyaman/blood-native)
- Değerlendirme (2026-12-27): **aktif** — 24 Aralık'ta açıldı, 27 Aralık'ta v0.2.2 ve güncel commit; 30 katkıcı tempoyu destekliyor ama alfa/ön-alfa bağımlılıkları sürüyor.

## Best practices
- **Senaryo:** Ortamı kurma → **Nasıl kullanılır:** `npx blood-native doctor` ile eksikleri görün, sonra `npx blood-native new my-app` — farklı Blood sürümünüz varsa ilk derlemede 0.0.23 indirilir, sürümü rehberden sabitleyin
- **Senaryo:** İlk uygulama → **Nasıl kullanılır:** 34 satırlık `counter` ya da 160 satırlık `news` örneğinden başlayın; `State { taps }`, `Msg { Tap }`, `draw` ve `on` kalıbını kopyalayın, React bilmenize gerek yok
- **Senaryo:** Telefonsuz test → **Nasıl kullanılır:** `native.Test.open<State, Msg>(...)` ile dokun/yaz/istek-cevap adımlarını yazın; `assert t.text(...)` ile ekranı oku, telefon beklemeyin
- **Senaryo:** Hız ölçümü → **Nasıl kullanılır:** Rakamları release build'de ve `examples/bench` ile tekrarlayın; geliştirme JS yolu yavaşsa bunun beklenen davranış olduğunu bilin
- **Senaryo:** Release derleme → **Nasıl kullanılır:** Kendi kopyanız için Mac'te `npx expo run:ios`, Android'de `npx expo run:android`; gerçek telefonda denemeden yayınlamayın

## Alternatifler
- **React Native (Expo)** — olgun ekosistem, binlerce kütüphane ve gerçek cihaz desteği istiyorsan; karşılığında JS motoru ve React render yolu hız tavanını belirler
- **Flutter** — tek kod tabanından iOS/Android/web'i olgun araç zinciriyle istiyorsan; kendi render motoru vardır, native görünüm hissi Blood Native'deki kadar doğrudan değildir
- **SwiftUI / Jetpack Compose** — her platformda en native deneyimi ayrı yazmak kabulse; iki kod tabanı bakımı gerekir
- **ng-native (Coralogix)** — Angular'dan Fabric'e native görünüm çizme yaklaşımını TypeScript/Angular ile istiyorsan; Blood dili öğrenmek gerekmez ama Blood'un hızı da yoktur

## Karar özeti
- ✅ **Kullan:** Blood dilini öğrenip Expo ile gerçek native görünümlü, React'siz ve hafif release build'li telefon uygulaması denemek istiyorsan; simülatörde başlayıp alfa riskini göze alacaksan.
- ❌ **Kullanma:** Üretimde güvenli olması gereken, gerçek telefonda doğrulanmış, OTA güncellemeli olgun bir çerçeve şartsa; iOS derleyemeyecek (Mac yok) bir ortamdaysan; Blood/Expo SDK sürüm kilidini kaldıramayacaksan.
