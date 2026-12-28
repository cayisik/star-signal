# nightglass-afterstrike — Three.js için zamanlanmış 11 saldırı efekti

**Repo:** https://github.com/kevintngo/nightglass-afterstrike · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Afterstrike, karakter modelinden bağımsız efektleri düzenlenebilir GLSL kodu ve sentezlenmiş sesle sunar. Oyun, 90 vuruş işaretinden gelen olayları kendi kurallarına bağlayabilir.

## Kullanım alanları
- Hedef çevresinde efekt oynatmak.
- Vuruşla hasarı eşlemek.
- Sahneyi durdurup farklı açılardan incelemek.
- Stereo sesleri WAV olarak dışa aktarmak.

## Avantajlar
- İzleyici çevrimdışı çalışır.
- Efektler önceden hazırlanabilir.
- Vuruş verileri JSON olarak çıkarılabilir.
- Testler zamanlamayı ve kaynak temizliğini kapsar.

## Dezavantajlar
- WebGL 2 gerekir.
- Parlak çakmalar ve kamera hareketleri içerir.
- II ve III farklı koordinat sistemlerinde olay gönderir.
- Örnek entegrasyona ses ayrıca eklenir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **178** · Fork: **29** · Açık issue/PR: **0** · Son commit: [2026-12-17](https://github.com/kevintngo/nightglass-afterstrike/commit/f79f9874764a84ff2ccf8a0191d762327a26aa7e) · Son sürüm: yok · Son push: 2026-12-17 · Arşiv: hayır · [GitHub](https://github.com/kevintngo/nightglass-afterstrike)
- Değerlendirme (2026-12-28): Yakın zamanda güncellendi. Paket sürümü olmadığı için commit sabitleyin.

## Best practices
- **Senaryo:** Konum → **Nasıl kullanılır:** III serisinde onHit konumunu dünya koordinatlarında okuyun.
- **Senaryo:** Zamanlama → **Nasıl kullanılır:** Her karede update metoduna geçen süreyi saniye olarak verin.
- **Senaryo:** Sahne geçişi → **Nasıl kullanılır:** Efekt oynatıcısını dispose ile kapatın.

## Alternatifler
- **Three.js ShaderMaterial** — Özel gölgelendirici yazmak için.
- **Godot GPUParticles3D** — Godot içinde parçacık tasarlamak için.

## Karar özeti
- ✅ **Kullan:** Three.js sahnesinde efektle oyun mantığını eşlemek istiyorsan.
- ❌ **Kullanma:** Hazır karakter animasyonları arıyorsan.
