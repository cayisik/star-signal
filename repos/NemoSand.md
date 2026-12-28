# NemoSand — DeepSeek’in koşullu belleğini NemoChonk’a bağlayan deneysel araştırma aracı

**Repo:** https://github.com/RNA4219/NemoSand · **Dil:** Python · **Lisans:** MITNC-1.0

## Ne işe yarar?
NemoSand, DeepSeek’in sözcük dizilerine göre kayıt arayan Engram tablosunu ağırlıkları sabit tutulan NemoChonk modeline bağlar. İki model metni farklı parçalara ayırdığı için ortak bayt dizilerini kullanarak aralarında eşleme kurar.

## Kullanım alanları
- Farklı model mimarileri arasında bellek aktarımını araştırmak.
- Ortak sözcük parçalarının eşleşmesini ölçmek.
- Diskten tablo okumanın gecikmesini ölçmek.
- Bellek açık ve kapalıyken yanıtları karşılaştırmak.

## Avantajlar
- İki GGUF dosyasını da değiştirmeden çalışır.
- Eksik UTF-8 karakteri tamamlanana kadar aramayı erteler.
- Eğitim betiği ve doğrulama sonuçları depoda bulunur.
- Karıştırılmış tablo satırlarıyla kontrol deneyi sunar.

## Dezavantajlar
- Yalnızca kaynak tablo 208,9 GB yer kaplar. Model dosyaları ayrıca indirilir.
- Deneyde yamalı bir llama.cpp derlemesi kullanılıyor.
- Satırları karıştırmak hem kapıyı hem değeri değiştirir. Sonuç tek başına bilgi aktarımını kanıtlamaz.
- Özel MITNC-1.0 lisansının ikinci bölümü Claude ile ilgili kullanım kısıtları içerir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **322** · Fork: **14** · Açık issue/PR: **1** · Son commit: [2026-12-24](https://github.com/RNA4219/NemoSand/commit/7a3903452055d2e687830d4bf6d5c79ad57c23a6) · Son sürüm: [v0.2.1](https://github.com/RNA4219/NemoSand/releases/tag/v0.2.1) (2026-12-24) · Son push: 2026-12-24 · Arşiv: hayır · [GitHub](https://github.com/RNA4219/NemoSand)
- Değerlendirme (2026-12-27): aktif, deneysel. Belgelenen ölçümler belirli bir model çiftine ait.

## Best practices
- **Senaryo:** Temel ölçüm → **Nasıl kullanılır:** `alpha = 0` ile çıktı puanlarını yamasız modelle karşılaştırın.
- **Senaryo:** Gecikme → **Nasıl kullanılır:** Aynı girdiyi soğuk ve sıcak önbellekle çalıştırıp süreleri ayrı raporlayın.
- **Senaryo:** Doğruluk → **Nasıl kullanılır:** Aynı soru kümesini bellek kapalı, açık ve satırlar karıştırılmış halde puanlayın.

## Alternatifler
- **llama.cpp** — tek bir GGUF modeliyle standart çıkarım için.
- **Haystack** — bilgiyi aranabilir belgelerden getirmek için.

## Karar özeti
- ✅ **Kullan:** Model belleği aktarımını kontrollü deneylerle araştıracak donanımın varsa.
- ❌ **Kullanma:** Hazır bir sohbet uygulaması veya doğrulanmış doğruluk artışı arıyorsan.
