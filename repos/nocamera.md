# nocamera — MacBook ışık sensörüyle nesnelerin yaklaşık rengini ölçen araç

**Repo:** https://github.com/os6/nocamera · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
nocamera, MacBook ekranına tuttuğun nesnenin rengini kamera açmadan ölçmeye çalışan küçük bir denemedir. Ekran nesneyi beyaz ışıkla aydınlatır, True Tone ışık sensörü yansıyan rengi okur. Kısa siyah aralıkta oda ışığını ölçüp sonuçtan çıkarır. Bulduğu rengi panoya kopyalar. Fikir yaratıcı, ancak birçok MacBook'ta hiç sonuç veremediği bildiriliyor.

Aracın fikri, ekranı bir lamba gibi kullanmaktır. Beyaz ışık nesneye çarpar, geri dönen kısmını kameranın yanındaki ortam ışığı sensörü ölçer. Kısa siyah aralıkta oda ışığı ayrı okunur. Üç sayı sonunda ekranda gördüğün hex renge çevrilir. Kamera kullanılmaması mahremiyet için iyi, ama düşük açıklıkta veya uyumsuz sensörde boş sonuç almanı önlemez.

En çok bildirilen sorun, ölçümün yalnız geliştiricinin bilgisayarında başarılı çalışmasıdır. PR #10 farklı Mac'leri desteklemeyi hedefliyor ama asıl depoya alınmış değildir. Tek bir modelde çalışmış videoyu bütün MacBook'lar için garanti saymamalısın.

## Kullanım alanları
- Kumaş, kâğıt veya yapraktan yaklaşık renk almak.
- Işık sensörünün nasıl çalıştığını göstermek.
- Renk kalibrasyonunun neden gerektiğini öğretmek.
- Kendi MacBook modeline sensör ayarı uyarlamak.
- Beyaz bir kâğıdın farklı Mac ekranlarında nasıl okunduğunu göstermek.
- Kendi donanımındaki sensör kanalını geliştirici araçlarıyla tanımak.
- Renk ölçümünün kamera olmadan ne kadar sınırlı olduğunu anlatmak.

## Avantajlar
- **Kamera kapalı kalır;** ölçüm ışık sensörüyle yapılır.
- **Kurulum bırakmaz:** çalıştırma betiği geçici klasör kullanıyor.
- **İmzalı sürüm:** hazır program Apple onayından geçmiş.
- **Kaynak kısa ve MIT lisanslı;** sensör denemesi için iyi örnek.
- **Kurulum davranışı öğreticidir:** çalıştırılan betiği önce yalnız ekranda okuyup sonra karar verebiliyorsun; kurulum kalıcı uygulama klasörü bırakmayı hedeflemiyor.
- **Ölçüm neden göstermeye çalışıyor:** iki beyaz okuma fazla farklıysa renk uydurmak yerine nesneyi kıpırdatmamanı istiyor.
- **Sonuç listesi bırakıyor:** birden çok ölçüm yaptığında kapatırken terminalde renkleri topluca görebiliyorsun; pano her seferinde tek sonuca bağlı kalmıyor.
- **Kaynak elle değiştirilebilir:** sensör indeksleri ve aralıklar kısa Swift dosyasında bulunduğu için uyumsuz model üzerine bilinçli inceleme yapılabilir.

## Dezavantajlar
- **Birçok Mac'te çalışmıyor:** "Nothing came back" hatası M1, M2 Pro ve M4 Pro dahil farklı modellerde bildirilmiş ([#3](https://github.com/os6/nocamera/issues/3), [#9](https://github.com/os6/nocamera/issues/9)).
- **Tek modelde ayarlanmış:** geliştirici yalnız M5 Max MacBook Pro'da denemiş.
- **Düzeltme bekliyor:** PR #10 çoğu Mac'i desteklemeyi hedefliyor, ama ana dala alınmamış.
- **Hassas ölçüm değildir:** parlak, saydam veya siyah nesnede yanılabilir; baskı onayına uygun değil.
- **Belgelenmemiş Apple arayüzü kullanır;** macOS güncellemesi bozabilir.
- **Mac modeli yeterli bilgi değildir:** aynı işlemci adında bile ekran parlaklığı, True Tone ve sensör sırası değişebilir. Yalnız "M4 Pro" yazması uyumluluğu garanti etmez.
- **Hareketli sahne ölçülemez:** nesne iki beyaz okuma arasında kayarsa sonuç geçersiz olur; bir canlı kumaşı veya bükülen yaprağı sabit tutmak zor.
- **Ekran parlaması göz yorabilir:** karanlık odada yakın mesafeden sürekli kullanmak yerine kısa ölçümler yapmak daha doğru.
- **Pano gizli bilgi taşıyabilir:** ölçülen renk otomatik kopyalanınca daha önce panoda duran bir parola veya notun yerini alabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **617** · Fork: **35** · Açık issue/PR: **16** · Son commit: [2026-12-15](https://github.com/os6/nocamera/commit/8ba735699183468fe8ce8e969a29dd7aa392cb52) · Son sürüm: [v1.0](https://github.com/os6/nocamera/releases/tag/v1.0) (2026-12-15) · Son push: 2026-12-15 · Arşiv: hayır · [GitHub](https://github.com/os6/nocamera)
- Değerlendirme (2026-12-30): **durgun** — 15 Aralık 2026'da açıldı ve aynı gün son kez değişti. Açık hataların çoğu temel ölçümün çalışmaması üzerine. Kod notları ve kayıtlar incelendi, ölçüm yapılmadı.

## Best practices
- **Senaryo:** Denemeden önce → **Nasıl kullanılır:** Mac modelini açık kayıtlarda ara; "Nothing came back" görürsen kendi hatan sanma.
- **Senaryo:** Uyumlu cihaz → **Nasıl kullanılır:** Parlaklığı en az yarıya al, `w` ile düz beyaz kâğıdı tanıt ve mat nesneyi cama yasla.
- **Senaryo:** Sonuç kontrolü → **Nasıl kullanılır:** Aynı nesneyi üç kez ölç, bilinen bir renk kartıyla karşılaştır.
- **Senaryo:** Uyumluluk → **Nasıl kullanılır:** Terminalde model numarası ve macOS sürümünü kaydet. Açık kayıtlarda aynı donanımı bulup "Nothing came back" sorununu önceden bil.
- **Senaryo:** Beyaz ayarı → **Nasıl kullanılır:** Düz beyaz kâğıtla `w` ölçümü yap, sonra aynı kâğıdı normal ölçüme koy. Sonuç hâlâ belirgin sarıysa başka renge güvenme.
- **Senaryo:** Karşılaştırma → **Nasıl kullanılır:** Dört mat renk kartını aynı ışıkta üçer kez okut. Ortalamayı değil, en kötü farkı da kullanıcıya göster.
- **Senaryo:** Küçük nesne → **Nasıl kullanılır:** Düğme veya takı yerine ekrana düz dayanabilen yüzey seç. Kenardan sızan ışık, ölçülen renge oda aydınlatmasını katar.
- **Senaryo:** Kod değiştirme → **Nasıl kullanılır:** Özel sensör indeksini başka modele körlemesine kopyalama. Okunan üç kanalı kısa siyah ve beyaz ekranla yazdırıp gerçekten değiştiğini gör.
- **Senaryo:** Ürün kararı → **Nasıl kullanılır:** Aynı kumaşı gün ışığında ve kalibre edilmiş cihazda tekrar ölç. Boya sipariş edeceksen nocamera sonucunu yalnız kaba başlangıç kabul et.

## Alternatifler
- **Telefon kamerası ve renk kartı** — Yaklaşık renk için daha yaygın bir yol yetiyorsa.
- **Digital Color Meter** — Ekrandaki pikselin rengini öğrenmek istiyorsan.
- **Spektrofotometre** — Boya veya baskıda güvenilir ölçüm gerekiyorsa.
- **ColorMeter Color Picker** — Telefon kamerasıyla kaba renk seçmek yeterliyse.
- **Datacolor** — Boya veya baskıda belirli ölçüm cihazı ve kayıt gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** Bu sensör fikrini merak ediyor, kodu kendi MacBook modeline uyarlamaya hazırsan.
- ❌ **Kullanma:** İlk çalıştırmada güvenilir sonuç bekliyorsan veya ölçümü tasarım, boya ya da baskı kararında kullanacaksan.
