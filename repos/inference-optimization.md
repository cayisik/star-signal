# inference-optimization — Dil modeli çıkarımını hızlandırma teknikleri için arama kütüphanesi

**Repo:** https://github.com/lxe/inference-optimization · **Dil:** JavaScript · **Lisans:** CC0-1.0

## Ne işe yarar?
Depo, makalelerden ve çıkarım motorlarından derlenen teknikleri deney sonuçlarıyla açıklar. Her kayıtta yöntemin hangi koşullarda işe yaradığını ve nerede başarısız olduğunu araştırabilirsiniz.

## Kullanım alanları
- H200 için çekirdek optimizasyonlarını taramak.
- Önbellek stratejilerinin bellek maliyetini karşılaştırmak.
- Bir ajana teknik kaynak buldurmak.

## Avantajlar
- Donanım ve model filtreleri ilgisiz deneyleri eler.
- Olumsuz sonuçlar tekrarlanacak deneyleri seçmeye yardımcı olur.
- Markdown dosyaları arama sitesinden bağımsız okunabilir.

## Dezavantajlar
- Kayıtlar çalışan bir çıkarım motoru sağlamaz.
- Farklı deneylerdeki hızlanma oranları doğrudan kıyaslanamaz.
- Yerel arama uygulaması Node.js 22.12 veya üzerini ister.
- Markdown değişince SQLite dizini yeniden üretilmelidir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **606** · Fork: **102** · Açık issue/PR: **1** · Son commit: [2026-12-22](https://github.com/lxe/inference-optimization/commit/b1bb9ce37775a35651ed3dbb9c5c7b1ef251afd1) · Son sürüm: yok · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/lxe/inference-optimization)
- Değerlendirme (2026-12-28): Aktif. GitHub sürümü yok, deney notlarına commit kimliğini ekleyin.

## Best practices
- **Senaryo:** GPU araştırması → **Nasıl kullanılır:** API'de warp specialization sorgusunu H200 filtresiyle daraltın.
- **Senaryo:** Gecikme → **Nasıl kullanılır:** Aynı istem kümesinde ilk token süresini ve sonraki token hızını ayrı ölçün.
- **Senaryo:** Kaynak kontrolü → **Nasıl kullanılır:** Bir hızlanma iddiasını alıntılamadan önce özgün deneyin parti boyutunu bulun.

## Alternatifler
- **vLLM** — bir modeli doğrudan sunmak için.
- **Nsight Systems** — çalışan GPU iş yükünü profillemek için.

## Karar özeti
- ✅ **Kullan:** Kendi donanımında sınayacağın teknikleri kanıta göre seçmek istiyorsan.
- ❌ **Kullanma:** Modeli otomatik hızlandıran bir paket arıyorsan.
