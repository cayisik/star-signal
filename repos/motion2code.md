# Motion2Code — motion tasarım videolarını karşılaştırmalı doğrulamayla SVG/GSAP koduna dönüştüren ajan becerisi

**Repo:** https://github.com/lovisdotio/motion2code · **Dil:** HTML (repo içeriği; yardımcı betikler Python) · **Lisans:** MIT

## Ne işe yarar?
Motion2Code, kodlama ajanlarına kısa motion-design videolarını düzenlenebilir SVG ve GSAP animasyonları olarak yeniden kurmayı öğreten skill ve araç setidir. Videoyu karelere, sahne geçişlerine ve renk paletine ayırır; ardından tek GSAP zaman çizelgesiyle animasyon üretip kaynakla kare kare karşılaştırır. Ekran kaydıysa bunu ScrollTrigger ve etkileşimleri olan çalışan bir web sayfasına dönüştürmeyi de hedefler.

## Kullanım alanları
- Tipografi, ikon ve düz şekil animasyonlarını SVG/GSAP ile yeniden kurmak
- Animasyonlu logo ve döngüsel web görselleri üretmek
- Ürün arayüzü ekran kaydını etkileşimli web prototipine çevirmek
- Kaynak ve yeniden oluşturulan çıktıyı zaman kodlarında karşılaştırmak
- Klipleri MP4/GIF olarak render edip görsel farkları kontrol etmek

## Avantajlar
- Claude Code yanında Codex, Cursor, Copilot, Gemini ve diğer ajanlarla kullanılabiliyor
- `study_video.py`, `frame_diff.py`, `check_anim.py` gibi analiz ve doğrulama araçları var
- Tek timeline ve `seek(t)` sözleşmesi belirli kareyi tekrarlanabilir üretmeyi kolaylaştırıyor
- Altı galeri örneği ve kaynak videolar iş akışını gösteriyor
- MIT lisanslı; çıktı kodu düzenlenebilir ve SVG olarak ölçeklenebilir

## Dezavantajlar
- Düz şekilli motion tasarımı ve arayüz kayıtlarına odaklı; fotogerçekçi/3B görüntüleri kodla aslına uygun üretmek için tasarlanmamış
- Sonuç ajanın görsel yorumuna ve elle düzeltmeye bağlı; kare farkı tek başına estetik veya anlamsal doğruluğu garanti etmez
- Python, ffmpeg ve tarayıcı kullanan betikler için Playwright/Chromium kurulumu gerekebilir
- GSAP ve bazı dış CDN kaynaklarına dayanıyor; tamamen çevrimdışı kullanım ek ayar isteyebilir
- Repo çok yeni; altı demo uzun dönem kalite ölçümü sayılmaz

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **372** · Fork: **35** · Açık issue/PR: **2** · Son push: 2026-10-20 · Son sürüm: yok
- Son commit: **20 Ekim 2026** · Yıldız: **281** · Açık issue: **2** · Son sürüm: **GitHub Release yok**
- Değerlendirme: **Erken aşama, görünür güncelleme temposu sınırlı.** Repo 20 Ekim 2026’da oluşturulmuş ve son commit de o gün yapılmış; yıldız sayısı tek başına olgunluk göstergesi değil.

## Best practices
- **Kısa motion klibi:** Önce `study_video.py` çıktısındaki kareleri ve varsa kaynak prompt’u incele; animasyonu hafızadan tahmin etme.
- **Görsel doğruluk:** `frame_diff.py` ile en büyük fark çıkan zamanları bul; geçişlerde kare kare karşılaştırıp düzelt.
- **Döngü animasyonu:** `check_anim.py --runtime` ile loop birleşimini, deterministik `seek` davranışını ve konsol hatalarını kontrol et.
- **Arayüz kaydı:** Butonları, klavye kullanımını ve mobil düzeni çalışan sayfada test et; sadece videoya benzetme.
- **Teslim:** Render edilmiş çıktıyı kaynakla yan yana göster; yalnızca “göze iyi görünüyor” değerlendirmesine dayanma.

## Alternatifler
- **GreenSock GSAP Skills** — belirli bir videoyu yeniden kurmadan genel GSAP animasyon becerisi için.
- **Remotion** — React ile programatik video üretimi ve veri temelli sahneler için.
- **Lottie/After Effects** — tasarımcı kontrollü vektör animasyonlarını uygulamalara taşımak için.

## Karar özeti
- ✅ **Kullan:** Kısa, düz şekilli motion tasarımını düzenlenebilir web koduna çevirmek ve çıktıyı kaynak karelerle doğrulamak istiyorsan.
- ❌ **Kullanma:** Fotogerçekçi/3B klip, profesyonel kurgu ya da otomatik olarak kusursuz kare eşleşmesi bekliyorsan.
