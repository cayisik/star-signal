# GeoMeshy — kodla üç boyutlu oyun modelleri oluşturma

**Repo:** https://github.com/LucasLuchetta/GeoMeshy · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
GeoMeshy, kısa `.rhai` betiklerinden 3B oyun modelleri üreten Rust aracıdır. Kapı, gövde ve tekerlek gibi adlandırılmış parçaları birleştirir; aynı betik ve tohum aynı modeli verir. Ajan MCP ile modeli kurup resimlerine bakabilir. Çıktı GLB, OBJ, STL ve tarayıcıda dönen HTML görüntüleyici olarak gelir. Ekran kartı veya API anahtarı gerekmez.

## Kullanım alanları
- Aynı binanın farklı çatı ve pencere düzenlerini üretmek.
- Kapısı veya tekerleği ayrı dönen oyun nesnesi yapmak.
- Ajanın ürettiği modeli kod farkıyla incelemek.
- Basit karakter ve animasyon taslağı hazırlamak.

## Avantajlar
- **Tekrarlanabilir:** model metin dosyasında, parça adları ve dönme noktaları GLB'de kalıyor.
- **Görsel kontrol:** farklı açılar, ölçü ve yüzey raporu veriyor.
- **Oyun çıktısı:** UV, normal haritası, iskelet ve hareket desteği var.
- **Yerel ve MIT lisanslı;** işlemciyle çalışıyor.

## Dezavantajlar
- **`--allow-build` güvenli alan değildir:** betikler senin dosya yetkilerinle çalışır, yalıtım yok.
- **Elle biçim vermek zor:** özgün karakterde kodla iyi görünüm bulmak uzun sürebilir.
- **Otomatik UV ve iskelet yanlış olabilir;** oyun motorunda kontrol gerekir.
- **Kullanılan yardımcı modül eksik kaydolabilir:** izlenen yapının bütün Rhai kaynaklarını saklama düzeltmesi bekliyor (#51).
- **Hız karşılaştırması tek modelden:** Blender'a göre kazanç her sahne için geçerli değil.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **358** · Fork: **39** · Açık issue/PR: **2** · Son commit: [2026-12-27](https://github.com/LucasLuchetta/GeoMeshy/commit/768e60556d993fe4c73654ce45ce9b436d0ba829) · Son sürüm: [v0.2.1](https://github.com/LucasLuchetta/GeoMeshy/releases/tag/v0.2.1) (2026-12-27) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/LucasLuchetta/GeoMeshy)
- Değerlendirme (2026-12-30): **aktif** — 6 Aralık 2026'da açıldı, 0.2.1 yayımlandı, son değişiklik 27 Aralık. Belgeler incelendi, model üretilmedi.

## Best practices
- **Senaryo:** Güvenli kullanım → **Nasıl kullanılır:** MCP'yi önce `--allow-build` olmadan aç; yazma gerekince yalnız ayrı proje klasörü ver.
- **Senaryo:** Oyun nesnesi → **Nasıl kullanılır:** Kapıyı motor içinde 90 derece döndür, menteşe ve çarpışma noktasını kontrol et.
- **Senaryo:** Arşiv → **Nasıl kullanılır:** Ana `.rhai` dosyasıyla yardımcı modülleri ve sürüm numarasını elle sakla.

## Alternatifler
- **bob** — Daha geniş malzeme, fizik ve CAD çıktısı deneyeceksen.
- **Blender** — Modeli elle ve fırçayla şekillendireceksen.
- **OpenSCAD** — Ölçülü mekanik parça yapacaksan.

## Karar özeti
- ✅ **Kullan:** Ajanla, kodu incelenebilir ve tekrar üretilebilir oyun nesneleri hazırlamak istiyorsan.
- ❌ **Kullanma:** Güvenilmeyen betik çalıştıracaksan veya bitmiş organik karakteri elle yontmak istiyorsan.
