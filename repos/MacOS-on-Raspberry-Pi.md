# MacOS-on-Raspberry-Pi — Raspberry Pi 5 üzerinde macOS kullanıcı alanı deneyi

**Repo:** https://github.com/yrlmz14/MacOS-on-Raspberry-Pi · **Dil:** C · **Lisans:** GPL-3.0-or-later (README)

## Ne işe yarar?
Proje, macOS uygulamalarını Pi 5 üzerinde Linux süreçleri olarak çalıştırmayı gösteriyor. ARM kodunu işlemci yürütüyor, iDroid ise uygulamaların beklediği sistem çağrılarını karşılıyor.

## Kullanım alanları
- İşletim sistemi uyumluluk katmanlarını incelemek.
- Masaüstü çiziminin işlemci yükünü araştırmak.

## Avantajlar
- HDMI ve tarayıcı üzerinden görüntüleme seçenekleri var.
- Belgeler uygulama ve masaüstü çizimini ayrı ele alıyor.

## Dezavantajlar
- Varsayılan karma modda WindowServer hâlâ CPU kullanıyor.
- Deneysel GPU modunda bulanıklık efektleri ve Dock bozulabiliyor.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **373** · Fork: **43** · Açık issue/PR: **1** · Son commit: [2026-12-16](https://github.com/yrlmz14/MacOS-on-Raspberry-Pi/commit/3ca124e9c4be802692a1f314edb1091ef157a396) · Son sürüm: yok · Son push: 2026-12-16 · Arşiv: hayır · [GitHub](https://github.com/yrlmz14/MacOS-on-Raspberry-Pi)
- Değerlendirme (2026-12-28): Sürüm yayımlanmamış. Performans bilgileri proje sahibinin deneylerine dayanıyor.

## Best practices
- **Senaryo:** Mimari → **Nasıl kullanılır:** Finder ile Terminal için belgelenen çizim yollarını karşılaştırın.
- **Senaryo:** Ölçüm → **Nasıl kullanılır:** Kare hızını değerlendirirken işlemci frekansını ve görüntü modunu kaydedin.

## Alternatifler
- **Raspberry Pi OS** — günlük Pi masaüstü için.
- **iDroid** — temel uyumluluk katmanını incelemek için.

## Karar özeti
- ✅ **Kullan:** ARM üzerinde sistem çağrıları ve grafik uyumluluğunu araştırıyorsan.
- ❌ **Kullanma:** Kararlı ve tam hızlandırmalı bir macOS masaüstü arıyorsan.
