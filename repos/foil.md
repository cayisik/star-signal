# foil — üçgen ağlardan otomatik UV doku atlası üreten Rust aracı

**Repo:** https://github.com/codepawl/foil · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
foil, 3B modelin yüzeyini doku çizilebilecek düz parçalara açan UV aracıdır. Dikiş yerlerini seçer, parçaları düzleştirir ve tek kare dokuya yerleştirir. Blender eklentisi, komut satırı, Rust kütüphanesi ve Three.js/WebAssembly paketi vardır. İstersen dikişleri kendin belirleyebilir veya var olan UV'yi yalnız yeniden paketleyebilirsin.

## Kullanım alanları
- Oyun nesnesinin dokusuna otomatik UV hazırlamak.
- Tarayıcıda üretilen modeli kaplamak.
- Mevcut UV parçalarını daha düzenli yerleştirmek.
- Gerilen veya üst üste binen yüzeyleri bulmak.

## Avantajlar
- **Dikişi saklamaya çalışır:** kıvrım ve az görünen yüzeyleri tercih ediyor.
- **Elle denetim korunur:** zorunlu dikiş ve korunacak kenar verilebiliyor.
- **Kontrol araçları:** ters, çakışan ve gerilmiş yüzeyi gösterebiliyor.
- **Farklı ortamlarda aynı çekirdek;** lisans MIT.

## Dezavantajlar
- **Paketleme bütün hatayı düzeltmez:** aynı parçanın kendi üstüne binmesi kalabilir.
- **Az parça ile az gerilme ödünleşir;** her modele tek ayar uymaz.
- **Dörtgen korumak için ek bilgi ister:** üçgenlere aynı poligon numarasını vermelisin.
- **Sabit doku yoğunluğu sığmayabilir:** alan yetmezse işlem durur.
- **12 model testi sınırlı:** karmaşık karakterin yüzünü gözle kontrol etmelisin.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **338** · Fork: **36** · Açık issue/PR: **1** · Son commit: [2026-12-25](https://github.com/codepawl/foil/commit/c4185b1353ae920685c4a483a28529b784417b46) · Son sürüm: [v0.2.0](https://github.com/codepawl/foil/releases/tag/v0.2.0) (2026-12-20) · Son push: 2026-12-25 · Arşiv: hayır · [GitHub](https://github.com/codepawl/foil)
- Değerlendirme (2026-12-30): **aktif** — 7 Aralık 2026'da açıldı, 0.2.0 yayımlandı, son değişiklik 25 Aralık. Belgeler incelendi, model açılmadı.

## Best practices
- **Senaryo:** İlk model → **Nasıl kullanılır:** `balanced` ayarıyla aç, kareli doku koy ve yüzle el gibi yakın bölgelere bak.
- **Senaryo:** Boyama → **Nasıl kullanılır:** Dikiş az olsun diye `fewer-islands` seç, sonra gerilme haritasını karşılaştır.
- **Senaryo:** Hazır UV → **Nasıl kullanılır:** Biçimi korumak istiyorsan yeniden açma; yalnız `pack` işlemini kullan.

## Alternatifler
- **xatlas** — C++ projesinde yaygın bir atlas kitaplığı istiyorsan.
- **Blender UV Editor** — Önemli karakterde dikişleri elle yöneteceksen.
- **RizomUV** — Ücretli, ayrıntılı bir üretim aracı arıyorsan.

## Karar özeti
- ✅ **Kullan:** Blender, Rust veya tarayıcı akışına otomatik ama düzeltilebilir UV hazırlama ekleyeceksen.
- ❌ **Kullanma:** Karakter dikişlerini hiç kontrol etmeyecek veya yalnız paketlemeyle bozuk UV'nin düzelmesini bekleyeceksen.
