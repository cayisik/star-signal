# inference-optimization — Dil modeli çıkarımını hızlandırma teknikleri için arama kütüphanesi

**Repo:** https://github.com/lxe/inference-optimization · **Dil:** JavaScript · **Lisans:** CC0-1.0

## Ne işe yarar?
inference-optimization, dil modellerini daha hızlı ve az kaynakla çalıştırma tekniklerini toplayan aranabilir bir kaynaktır. Makale, yazılım ve deneylerden derlenen her kayıtta uygulama, ölçüm, koşul ve ödünler anlatılır. Başarısız denemeler de bulunur. Tarayıcıdan, Markdown dosyalarından veya herkese açık API'den okunabilir; modeli kendi başına hızlandırmaz.

## Kullanım alanları
- Kendi donanımına uygun bir teknik aramak.
- Önbellek ve niceleme yöntemlerinin ödünlerini öğrenmek.
- Bir hız iddiasının hangi koşulda ölçüldüğünü bulmak.
- Araştırma ajanına kaynaklı teknik dizin vermek.

## Avantajlar
- **Olumsuz sonuç da var:** işe yaramayan yolu yeniden denemekten kaçınabilirsin.
- **Donanım süzgeci:** H200 gibi belirli kartlara göre arama yapılabiliyor.
- **Dosyalar okunabilir:** site kapansa bile Markdown kopyası kullanılabilir.
- **CC0 lisansı,** özgün içerik ve kodun yeniden kullanımını serbest bırakıyor.

## Dezavantajlar
- **Sonuçlar doğrudan kıyaslanamaz:** model, parti boyutu ve donanım farklı olabilir.
- **Çalıştırma aracı değildir;** vLLM veya başka motoru ayrıca kurarsın.
- **Üçüncü taraf hakları sürer:** CC0 alıntılanan makale ve kodu kapsamaz.
- **README kısa:** kayıt sayısı ve doğrulama yöntemi ana sayfada ayrıntılı değil.
- **Yerel arama Node.js 22.12+ ister;** Markdown değişince dizin yeniden kurulmalı.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **608** · Fork: **104** · Açık issue/PR: **1** · Son commit: [2026-12-22](https://github.com/lxe/inference-optimization/commit/b1bb9ce37775a35651ed3dbb9c5c7b1ef251afd1) · Son sürüm: yok · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/lxe/inference-optimization)
- Değerlendirme (2026-12-30): **aktif olarak kullanılabilir** — 9 Aralık 2026'da açıldı, son değişiklik 22 Aralık. README incelendi, teknik kayıtların doğruluğu tek tek sınanmadı.

## Best practices
- **Senaryo:** Teknik seçmek → **Nasıl kullanılır:** Önce darboğazını ölç; bellek sorunu varsa yalnız hız kazancına bakma.
- **Senaryo:** Kaynak doğrulamak → **Nasıl kullanılır:** İddianın özgün deneyinde model, donanım, parti ve gecikme türünü kontrol et.
- **Senaryo:** Deneme → **Nasıl kullanılır:** Tek değişiklik yap, aynı istemlerle kaliteyi ve hızı birlikte karşılaştır.

## Alternatifler
- **pretrain-index** — Model çalıştırma değil, ön eğitim teknikleri arıyorsan.
- **vLLM belgeleri** — Tek bir motoru kurup ayarlayacaksan.
- **Nsight Systems** — Kendi iş yükünde zamanın nereye gittiğini ölçeceksen.

## Karar özeti
- ✅ **Kullan:** Denemek istediğin hızlandırma tekniğinin kaynağını ve başarısız olduğu koşulları görmek istiyorsan.
- ❌ **Kullanma:** Modeli otomatik hızlandıran paket veya kendi donanımında garantili hız oranı bekliyorsan.
