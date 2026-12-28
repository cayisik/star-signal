# atlas — Claude Code içinde kodun ve değişikliklerin etkileşimli haritası

**Repo:** https://github.com/papapitufo/atlas · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
/atlas komutuyla Claude dosyaları işlevlerine göre gruplar. Eklenti bu gruplara içe aktarımları, tabloları ve Git geçmişini ekler.

## Kullanım alanları
- Ödeme ekranından sipariş tablosuna giden bağlantıları izle.
- Claude’un son turda dokunduğu dosyaları gözden geçir.

## Avantajlar
- Kutuları yerinde açarken oklar görünür alt bileşenlere taşınır.
- Zaman çizelgesi eklenen ve silinen bağlantıları ayırır.

## Dezavantajlar
- Dinamik SQL tablo bağlantılarını gizleyebilir.
- İstemler yerel .git/atlas dizininde kalır.

## Repo sağlığı
- Son commit: [2026-12-27](https://github.com/papapitufo/atlas/commit/bc88846a4d45a310424b3b1d213a1e9c8d7e8050) · Yıldız: **1006** · Fork: 78 · Açık issue/PR: 3 · Son sürüm: [v0.8.1](https://github.com/papapitufo/atlas/releases/tag/v0.8.1) (2026-12-27)
- Değerlendirme (2026-12-28): Son sürüm güncel. İşlev gruplarını ekipte kullanılan terimlerle karşılaştır.

## Best practices
- **Senaryo:** Kod inceleme → **Nasıl kullanılır:** İki commit seçip değişen kutuları aç.
- **Senaryo:** Şema kontrolü → **Nasıl kullanılır:** Bir oku gerçek sorguyla doğrula.

## Alternatifler
- **Mermaid** — elle çizilen akışlar.
- **git log** — dosya geçmişi.

## Karar özeti
- ✅ **Kullan:** Claude ile yapılan değişiklikleri mimari içinde görmek istiyorsan.
- ❌ **Kullanma:** Çalışma anında ölçülmüş çağrı izleri gerekiyorsa.
