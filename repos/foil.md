# foil — üçgen ağlardan otomatik UV doku atlası üreten Rust aracı

**Repo:** https://github.com/codepawl/foil · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
foil, üç boyutlu modeli nereden keseceğini seçer ve parçaları düzleme açar. Oluşan UV adalarını varsayılan olarak tek bir kare dokuya yerleştirir.

## Kullanım alanları
- Blender’da oyun nesnelerine UV hazırlamak.
- Three.js içinde üretilen geometriyi kaplamaya hazırlamak.
- Mevcut UV adalarını yeniden yerleştirmek.

## Avantajlar
- Kesikleri kıvrımlara ve az görünen yüzeylere yönlendirir.
- Elle belirlenen dikişleri korur.
- WebAssembly çekirdeği JavaScript paketlerine bağımlı değildir.

## Dezavantajlar
- Paketleme tek ada içindeki çakışmaları düzeltmez.
- Sabit doku yoğunluğunda alan yetmezse paketleme durur.
- Dörtgenleri korumak için üçgenlere poligon kimliği vermek gerekir.
- Hızlı mod son alan düzeltmesini atlar.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **335** · Fork: **34** · Açık issue/PR: **0** · Son commit: [2026-12-25](https://github.com/codepawl/foil/commit/c4185b1353ae920685c4a483a28529b784417b46) · Son sürüm: [v0.2.0](https://github.com/codepawl/foil/releases/tag/v0.2.0) (2026-12-20) · Son push: 2026-12-25 · Arşiv: hayır · [GitHub](https://github.com/codepawl/foil)
- Değerlendirme (2026-12-28): aktif, 0.2 serisinde. Yayımlanan 12 modelin sonuçlarını kendi ağlarınızla karşılaştırın.

## Best practices
- **Senaryo:** Karakter yüzü → **Nasıl kullanılır:** Kritik dikişleri elle işaretleyip kareli doku ile gerilmeyi inceleyin.
- **Senaryo:** Hazır UV → **Nasıl kullanılır:** Mevcut adaları yeniden kesmeden yerleştirmek için Rust’ta `pack_uvs` kullanın.
- **Senaryo:** Alan bozulması → **Nasıl kullanılır:** `optimize_uvs` öncesi ve sonrası ada içindeki karelerin oranlarını karşılaştırın.

## Alternatifler
- **xatlas** — yerel C++ projelerinde atlas üretmek için.
- **Blender UV Editor** — adaları elle düzenlemek için.

## Karar özeti
- ✅ **Kullan:** Otomatik kesim ve paketlemeyi Rust veya tarayıcı iş akışına ekleyeceksen.
- ❌ **Kullanma:** Yalnızca paketleme yaparak ada içi çakışmaları gidermeyi bekliyorsan.
