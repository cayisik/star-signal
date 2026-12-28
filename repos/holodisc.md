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
- **Veri tarihi 2026-12-28:** Yıldız: **194** · Fork: **15** · Açık issue/PR: **10** · Son commit: [2026-12-28](https://github.com/blosmo/holodisc/commit/e6e3f777420de3d9be2eb6182a433d52602ae79f) · Son sürüm: [v2.3.7](https://github.com/blosmo/holodisc/releases/tag/v2.3.7) (2026-12-28) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/blosmo/holodisc)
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
