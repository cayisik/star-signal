# openaeo — Yapay zekâ yanıtlarında ürün önerilerini ve kaynaklarını denetleyen ajan becerisi

**Repo:** https://github.com/wespreadjam/openaeo · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
OpenAEO, alıcıların sorabileceği 20–30 soruyla ürününüzün hangi yanıtlarda önerildiğini inceler. Hatalı fiyatları ve rakiplerin kaynak gösterilen sayfalarını araştırıp düzeltmeleri kanıtlarıyla sıralar.

## Kullanım alanları
- Ülkeye göre önerileri karşılaştırmak.
- Eski fiyat bilgisinin kaynağını bulmak.
- Rakiplerin geçtiği listeleri belirlemek.
- Kurulum belgelerini bir ajanla sınamak.

## Avantajlar
- Markalı soruları puandan çıkarır.
- Adın geçmesini, kaynak gösterilmesini ve öneriyi ayırır.
- Önemli soruları üç kez örnekler.
- Aynı soru kümesini saklar.

## Dezavantajlar
- Claude dışındaki hizmetlerde elle kopyalama gerekir.
- Sürekli izleme paneli yoktur.
- Küçük örneklem tüm pazarı temsil etmez.
- Yanıtlar oturumlar arasında değişebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **1.950** · Fork: **188** · Açık issue/PR: **9** · Son commit: [2026-12-01](https://github.com/wespreadjam/openaeo/commit/c2ceed6613c58da37aea4b5e1e4df97f8fb3d659) · Son sürüm: yok · Son push: 2026-12-01 · Arşiv: hayır · [GitHub](https://github.com/wespreadjam/openaeo)
- Değerlendirme (2026-12-28): aktif

## Best practices
- **Senaryo:** Fiyat hatası → **Nasıl kullanılır:** Alıntılanan sayfayı güncel planla karşılaştırın.
- **Senaryo:** Yeni pazar → **Nasıl kullanılır:** Aynı bütçeyi koruyup ülkeyi değiştirin.
- **Senaryo:** Yayın sonrası → **Nasıl kullanılır:** Kaydedilen soruları tekrarlayıp öneri sırasını karşılaştırın.

## Alternatifler
- GA4 — Yönlendirmeden gelen ziyaretleri ölçmek için.
- Search Console — Google arama görünürlüğünü izlemek için.

## Karar özeti
- ✅ **Kullan:** Ürün sayfaları için kanıta dayalı bir düzeltme listesi istiyorsanız.
- ❌ **Kullanma:** Tüm motorları otomatik ve sürekli izlemek istiyorsanız.
