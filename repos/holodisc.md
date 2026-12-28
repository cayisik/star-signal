# holodisc — Optik diske ışıkla renk değiştiren desenler yazdırır

**Repo:** https://github.com/blosmo/holodisc · **Dil:** Swift · **Lisans:** Apache-2.0

## Ne işe yarar?
HoloDisc, görseli diskin spiral izine yazılacak bir desene dönüştürür. Beyaz LED ışığı bu izlerde kırınıma uğrar. Diski eğince renkler ve derinlik algısı değişir.

## Kullanım alanları
- Sergi için katmanlı bir logo üretmek.
- CD üzerine çizgi çizim aktarmak.
- Farklı ortamların kırınım etkisini karşılaştırmak.

## Avantajlar
- Standart bir USB optik yazıcıyla çalışır.
- macOS, Windows ve Linux sürümleri var.
- Kalibrasyon dizini disk partisine göre ayar seçmeyi kolaylaştırır.

## Dezavantajlar
- En belirgin derinlik için tek katmanlı 25 GB HTL BD-R gerekir.
- DVD daha yumuşak bir kabartma verir. CD düz çizimle sınırlıdır.
- Aynı marka altında bile partiye göre yarıçap değişebilir.
- Hatalı bir BD-R denemesi boş diski tüketir.

## Repo sağlığı
- Son commit: [2026-12-27](https://github.com/blosmo/holodisc/commit/cb135c9e6906ae70c3f9209dba496d4d353ac072) · Yıldız: **193** · Fork: 15 · Açık issue/PR: 8 · Son sürüm: [v2.3.5](https://github.com/blosmo/holodisc/releases/tag/v2.3.5) (2026-12-26)
- Değerlendirme (2026-12-28): Aktif. Son sürümden sonra da değişiklik yapılmış.

## Best practices
- **Senaryo:** Malzeme alımı → **Nasıl kullanılır:** Kutudaki logoya ek olarak diskin göbek kodunu dizinle karşılaştırın.
- **Senaryo:** Prova → **Nasıl kullanılır:** Çizgileri CD üzerinde sınayın. Derinliği ayrı bir BD-R örneğinde değerlendirin.
- **Senaryo:** Sergi → **Nasıl kullanılır:** Beyaz LED altında izleyicinin duracağı açılardan kontrol edin.

## Alternatifler
- **LightScribe** — uyumlu eski donanımda tek renkli etiket için.
- **Inkscape** — basılacak disk kapağını vektör olarak hazırlamak için.

## Karar özeti
- ✅ **Kullan:** Uyumlu yazıcın varsa ve ışıkla değişen fiziksel eserler üretmek istiyorsan.
- ❌ **Kullanma:** Her açıdan aynı renkleri veren baskı gerekiyorsa.
