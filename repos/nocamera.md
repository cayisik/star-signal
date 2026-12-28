# nocamera — MacBook ışık sensörüyle nesnelerin yaklaşık rengini ölçen araç

**Repo:** https://github.com/os6/nocamera · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
nocamera ekranı ışık kaynağı olarak kullanır ve yüzeyden yansıyan ışığı True Tone sensörüyle ölçer. Kısa bir siyah ekran aralığında ortam ışığını ölçüp etkisini çıkarır. Sonucu sRGB renk kodu olarak panoya kopyalar.

## Kullanım alanları
- Kumaştan renk paleti oluşturmak.
- Mat kâğıdı dijital tasarımla karşılaştırmak.
- Bir yaprağın tonunu örneklemek.
- Yansımanın ölçüme etkisini göstermek.

## Avantajlar
- Kamerayı açmaz.
- Beyaz ayarını cihaz için kaydeder.
- Hareket algılarsa tekrar ölçüm ister.
- Çıkışta ölçümleri Terminal’de listeler.

## Dezavantajlar
- True Tone destekli MacBook, dahili ekran ve macOS 12+ gerekir.
- Geliştirici tek bir M5 Max modelinde test etmiş.
- Parlak ambalajlar daha soluk görünebilir.
- Belgelenmemiş sensör arayüzü güncellemelerle bozulabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **609** · Fork: **35** · Açık issue/PR: **16** · Son commit: [2026-12-15](https://github.com/os6/nocamera/commit/8ba735699183468fe8ce8e969a29dd7aa392cb52) · Son sürüm: [v1.0](https://github.com/os6/nocamera/releases/tag/v1.0) (2026-12-15) · Son push: 2026-12-15 · Arşiv: hayır · [GitHub](https://github.com/os6/nocamera)
- Değerlendirme (2026-12-28): yakın tarihli v1.0 sürümü var. Diğer modellerde doğrulama sınırlı.

## Best practices
- **Senaryo:** Kalibrasyon → **Nasıl kullanılır:** w tuşuna basıp düz beyaz kâğıt kullanın.
- **Senaryo:** Kumaş → **Nasıl kullanılır:** Parlaklığı en az yarıya ayarlayın ve kumaşı cama boşluksuz tutun.
- **Senaryo:** Karşılaştırma → **Nasıl kullanılır:** Aynı parlaklıkta üç ölçüm alıp kodları karşılaştırın.

## Alternatifler
- **Digital Color Meter** — ekrandaki pikseller için.
- **Spektrofotometre** — baskı renklerini doğrulamak için.

## Karar özeti
- ✅ **Kullan:** Mat bir nesneden hızlıca yaklaşık renk almak istiyorsan.
- ❌ **Kullanma:** Baskı onayı için tekrarlanabilir hassas ölçüm gerekiyorsa.
