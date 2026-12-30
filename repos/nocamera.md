# nocamera — MacBook ışık sensörüyle nesnelerin yaklaşık rengini ölçen araç

**Repo:** https://github.com/os6/nocamera · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
nocamera, MacBook ekranına tuttuğun nesnenin rengini kamera açmadan ölçmeye çalışan küçük bir denemedir. Ekran nesneyi beyaz ışıkla aydınlatır, True Tone ışık sensörü yansıyan rengi okur. Kısa siyah aralıkta oda ışığını ölçüp sonuçtan çıkarır. Bulduğu rengi panoya kopyalar. Fikir yaratıcı, ancak birçok MacBook'ta hiç sonuç veremediği bildiriliyor.

## Kullanım alanları
- Kumaş, kâğıt veya yapraktan yaklaşık renk almak.
- Işık sensörünün nasıl çalıştığını göstermek.
- Renk kalibrasyonunun neden gerektiğini öğretmek.
- Kendi MacBook modeline sensör ayarı uyarlamak.

## Avantajlar
- **Kamera kapalı kalır;** ölçüm ışık sensörüyle yapılır.
- **Kurulum bırakmaz:** çalıştırma betiği geçici klasör kullanıyor.
- **İmzalı sürüm:** hazır program Apple onayından geçmiş.
- **Kaynak kısa ve MIT lisanslı;** sensör denemesi için iyi örnek.

## Dezavantajlar
- **Birçok Mac'te çalışmıyor:** "Nothing came back" hatası M1, M2 Pro ve M4 Pro dahil farklı modellerde bildirilmiş ([#3](https://github.com/os6/nocamera/issues/3), [#9](https://github.com/os6/nocamera/issues/9)).
- **Tek modelde ayarlanmış:** geliştirici yalnız M5 Max MacBook Pro'da denemiş.
- **Düzeltme bekliyor:** PR #10 çoğu Mac'i desteklemeyi hedefliyor, ama ana dala alınmamış.
- **Hassas ölçüm değildir:** parlak, saydam veya siyah nesnede yanılabilir; baskı onayına uygun değil.
- **Belgelenmemiş Apple arayüzü kullanır;** macOS güncellemesi bozabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **617** · Fork: **35** · Açık issue/PR: **16** · Son commit: [2026-12-15](https://github.com/os6/nocamera/commit/8ba735699183468fe8ce8e969a29dd7aa392cb52) · Son sürüm: [v1.0](https://github.com/os6/nocamera/releases/tag/v1.0) (2026-12-15) · Son push: 2026-12-15 · Arşiv: hayır · [GitHub](https://github.com/os6/nocamera)
- Değerlendirme (2026-12-30): **durgun** — 15 Aralık 2026'da açıldı ve aynı gün son kez değişti. Açık hataların çoğu temel ölçümün çalışmaması üzerine. Kod notları ve kayıtlar incelendi, ölçüm yapılmadı.

## Best practices
- **Senaryo:** Denemeden önce → **Nasıl kullanılır:** Mac modelini açık kayıtlarda ara; "Nothing came back" görürsen kendi hatan sanma.
- **Senaryo:** Uyumlu cihaz → **Nasıl kullanılır:** Parlaklığı en az yarıya al, `w` ile düz beyaz kâğıdı tanıt ve mat nesneyi cama yasla.
- **Senaryo:** Sonuç kontrolü → **Nasıl kullanılır:** Aynı nesneyi üç kez ölç, bilinen bir renk kartıyla karşılaştır.

## Alternatifler
- **Telefon kamerası ve renk kartı** — Yaklaşık renk için daha yaygın bir yol yetiyorsa.
- **Digital Color Meter** — Ekrandaki pikselin rengini öğrenmek istiyorsan.
- **Spektrofotometre** — Boya veya baskıda güvenilir ölçüm gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** Bu sensör fikrini merak ediyor, kodu kendi MacBook modeline uyarlamaya hazırsan.
- ❌ **Kullanma:** İlk çalıştırmada güvenilir sonuç bekliyorsan veya ölçümü tasarım, boya ya da baskı kararında kullanacaksan.
