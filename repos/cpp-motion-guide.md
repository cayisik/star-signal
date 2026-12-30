# cpp-motion-guide — Yapay zekâyla video üretmeden önce kamera hareketlerini prova eden C++ sahneleri

**Repo:** https://github.com/cth9191/cpp-motion-guide · **Dil:** C++ · **Lisans:** MIT

## Ne işe yarar?
C++ Motion Guide, yapay zekâ videosu üretmeden önce kamera ve kurgu zamanlamasını denemeni sağlar. Kodlama ajanı basit bir 3B sahne yazar, bilgisayarın 1080p sessiz MP4 üretir. Bu klibi video modeline hareket rehberi olarak verir, görünümü ayrı resimlerle tarif edersin. Böylece kredi harcamadan çekim süresini ve kesmeleri düzeltirsin.

## Kullanım alanları
- Uçak veya araç takibinde kamera yolunu denemek.
- Aynı sahnenin iki kesme ritmini karşılaştırmak.
- Video modeline net zamanlama referansı vermek.
- Ajanla kısa bir çekim listesi hazırlamak.

## Avantajlar
- **Yerel ve kredisiz prova:** hazır örnekler API anahtarı istemiyor.
- **Mac ve Windows desteği:** Metal ve Direct3D 11 kullanıyor; Mac'te CPU'ya dönebiliyor.
- **Tek plan düzeltilebilir:** bütün filmi yeniden üretmeden bir çekim alınabiliyor.
- **Uygulamalı anlatım:** WHITEOUT filminin gerçek istemleri ve hatası gösteriliyor; lisans MIT.

## Dezavantajlar
- **Son film değildir:** çıktı sessiz ve basit; görünüm için ayrı video modeli gerekir.
- **Model hareketi birebir izlemeyebilir;** rehber yalnız yön verir.
- **C++ bilgisi yardımcı olur:** özel sahnede ajan hata yaparsa kodu okumalısın.
- **Linux ana dalda desteklenmiyor;** CPU katkıları PR olarak bekliyor.
- **Parça MP4 süresinde düzeltme açık:** kısmi çekimin zamanlaması PR #3'te ele alınıyor.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **531** · Fork: **70** · Açık issue/PR: **4** · Son commit: [2026-12-14](https://github.com/cth9191/cpp-motion-guide/commit/59217c675c8528a8ebcd5c2c71b4d9f5f5cad00d) · Son sürüm: [v1.1.0](https://github.com/cth9191/cpp-motion-guide/releases/tag/v1.1.0) (2026-12-14) · Son push: 2026-12-14 · Arşiv: hayır · [GitHub](https://github.com/cth9191/cpp-motion-guide)
- Değerlendirme (2026-12-30): **durgun** — 13 Aralık 2026'da açıldı, 1.1.0 yayımlandı, ertesi günden beri değişmedi. Belgeler incelendi, video üretilmedi.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Beş saniyelik `alpine` sahnesini çalıştır, mercek değerini 38'den 32'ye alıp farkı gör.
- **Senaryo:** Kendi filmin → **Nasıl kullanılır:** Önce en zor tek planı `--shot` ile üret; gölge ve ayrıntıyı atla, silueti düzelt.
- **Senaryo:** Video modeli → **Nasıl kullanılır:** MP4'ü zamanlama, fotoğrafı görünüm referansı olarak ayır; ilk ücretli işi kısa tut.

## Alternatifler
- **cpp-3d-styles** — Hareketten çok bitmiş görsel stil arıyorsan.
- **Blender** — Kamerayı elle ve görsel arayüzle düzenlemek istiyorsan.
- **Unreal Sequencer** — Daha büyük gerçek zamanlı sahne kurgulayacaksan.

## Karar özeti
- ✅ **Kullan:** Ücretli video üretiminden önce kamera, hareket ve kesmeyi kodla netleştirmek istiyorsan.
- ❌ **Kullanma:** Tek araçla sesli son film, Linux desteği veya kodsuz zaman çizelgesi bekliyorsan.
