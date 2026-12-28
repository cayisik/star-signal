# ontology-anything — Belgelerden kaynağı izlenebilir bilgi grafikleri çıkarır

**Repo:** https://github.com/gogoymh/ontology-anything · **Dil:** Rust · **Lisans:** Apache-2.0

## Ne işe yarar?
Rust servisi dosyalardaki kişi, kurum ve diğer varlıkları bir şemaya göre ilişkilendirir. Yapılandırılmış verileri çevrimdışı okuyabilir. Daha karmaşık girdiler için dil modeli kullanabilir.

## Kullanım alanları
- Ekip tablosundan görev ilişkileri çıkarmak.
- Sohbet ve takvim kayıtlarını birleştirmek.
- Belgedeki bir ilişkinin dayanağını bulmak.

## Avantajlar
- Her bulgunun kaynağını saklar.
- CSV sütunlarından şema çıkarabilir veya verdiğiniz YAML şemasını kullanabilir.
- Mermaid, JSON-LD ve Neo4j çıktıları farklı iş akışlarına uyar.

## Dezavantajlar
- Projenin İngilizce testinde ilişki F1 puanı 0,620 ile varlık puanının (0,889) gerisinde.
- Kaynakta geçen bir iddia yanlış olabilir.
- Harici model kullanımı veri paylaşımı ve maliyet incelemesi gerektirir.
- Kalıcı sorgular için grafiği ayrıca depolamak gerekir.

## Repo sağlığı
- Son commit: [2026-12-25](https://github.com/gogoymh/ontology-anything/commit/2720274a770a2f660070a8c0644ffaad52756a79) · Yıldız: **1931** · Fork: 216 · Açık issue/PR: 6 · Son sürüm: [v0.1.0](https://github.com/gogoymh/ontology-anything/releases/tag/v0.1.0) (2026-12-13)
- Değerlendirme (2026-12-28): Aktif. v0.1.0 sonrası değişiklikler için kullandığınız sürümü kaydedin.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** team.csv örneğini çevrimdışı çalıştırıp çıkarılan türleri YAML şemasıyla karşılaştırın.
- **Senaryo:** Birleştirme → **Nasıl kullanılır:** Mermaid çıktısında aynı adlı iki kişinin tek düğüme düşüp düşmediğini inceleyin.
- **Senaryo:** Kalite kontrolü → **Nasıl kullanılır:** On ilişki seçip kaynakta özne ve nesne yönünü doğrulayın.

## Alternatifler
- **OpenRefine** — tablo değerlerini elle standartlaştırmak için.
- **Neo4j** — hazır bir grafiği saklayıp Cypher ile sorgulamak için.

## Karar özeti
- ✅ **Kullan:** Farklı belgeleri ortak şemada toplarken her bağlantıyı kaynağına kadar izlemek istiyorsan.
- ❌ **Kullanma:** İnsan denetimi olmadan eksiksiz ilişki çıkarımı bekliyorsan.
