# mote — Yoğunluk alanından WebGPU ile gezegen arazisi üreten motor

**Repo:** https://github.com/3merillon/mote · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
mote araziyi yoğunluk alanından ürettiği Gauss noktalarıyla çizer. Kamera yörüngeden zemine inerken aynı dünya farklı ölçeklerde görülebilir.

## Kullanım alanları
- Kayalık çıkıntıların yakından görünümünü incelemek.
- WGSL ile işlemsel arazi çizimini araştırmak.

## Avantajlar
- Önceden fotoğraf çekmek veya model eğitmek gerekmez.
- Zemin için üçgen ağ kurmaz ve noktaları sıralamaz.

## Dezavantajlar
- Proje masaüstü Chrome veya Edge 157+ istiyor. Telefonlar, Safari ve Firefox desteklenmiyor.
- 1080p için yaklaşık 4,2 GB GPU belleği ve çalışma grubu başına 25 KB bellek gerekiyor.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **418** · Fork: **41** · Açık issue/PR: **0** · Son commit: [2026-12-25](https://github.com/3merillon/mote/commit/fedd04126c348c56aa9ec6435c20f9572a2c4c79) · Son sürüm: yok · Son push: 2026-12-25 · Arşiv: hayır · [GitHub](https://github.com/3merillon/mote)
- Değerlendirme (2026-12-28): Paketlenmiş sürüm yok. Son değişiklik topluluk dalına bağlantı ekliyor.

## Best practices
- **Senaryo:** Uyumluluk → **Nasıl kullanılır:** Önce adaptörün maxComputeWorkgroupStorageSize sınırını kontrol edin.
- **Senaryo:** Bellek baskısı → **Nasıl kullanılır:** ?room=1 ile araziye ayrılan alanı yarıya indirip aynı rotayı deneyin.

## Alternatifler
- **CesiumJS** — coğrafi verileri küre üzerinde göstermek için.
- **Three.js** — genel amaçlı web sahneleri için.

## Karar özeti
- ✅ **Kullan:** Güçlü bir masaüstü GPU’da işlemsel arazi çizimini araştırıyorsan.
- ❌ **Kullanma:** Mobil tarayıcılara da ulaşman gerekiyorsa.
