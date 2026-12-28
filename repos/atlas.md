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
- **Veri tarihi 2026-12-28:** Yıldız: **1.013** · Fork: **78** · Açık issue/PR: **1** · Son commit: [2026-12-28](https://github.com/papapitufo/atlas/commit/392e75ed76d45ae051cda3636285b52426644fe0) · Son sürüm: [v0.9.0](https://github.com/papapitufo/atlas/releases/tag/v0.9.0) (2026-12-28) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/papapitufo/atlas)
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
