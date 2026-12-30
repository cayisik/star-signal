# animation-engine — seslendirmedeki kelimelere göre 3B kamera hareketi planlayan ajan becerisi

**Repo:** https://github.com/nocodehack/animation-engine · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
animation-engine, anlatımlı kısa 3B videonun kamera ve sahnesini konuşmanın kelimelerine göre hazırlayan ajan becerisidir. Claude Code veya Codex önce sekiz bölümlük hikâye yazar, sesi hazırlar, sonra en zor çekimi taslak olarak gösterir. Görüntüyü Python ve ModernGL üretir; Blender gerekmez. Ses için ElevenLabs veya kelime zamanları olan kendi kaydını kullanırsın.

## Kullanım alanları
- Dikey hikâye veya tarih videosu hazırlamak.
- Kamerayı anlatımdaki kelimeye denk getirmek.
- Kendi karakterini aynı iskeletle denemek.
- Üretimden önce tek zor çekimi kontrol etmek.

## Avantajlar
- **Önce ses kilitlenir:** görüntü konuşmaya göre planlandığı için sonradan kayma azalır.
- **Taslakta durur:** bütün videodan önce tek çekimi onaylarsın.
- **Ölçülebilir kontrol:** ayak kayması, yüz oranı ve kamera sıçraması denetleniyor.
- **Hazır örnek ve istemler** ile Apache 2.0 lisansı.

## Dezavantajlar
- **Ekip yalnız Windows'ta denemiş;** Mac ve Linux kurulum betiği var ama aynı güvence yok.
- **Ses ücretli olabilir:** ElevenLabs API'si gerekir; kendi kaydında kelime zamanlarını sen sağlamalısın.
- **Sabit anlatı kalıbı:** sekiz bölümlü, sürprizli kısa video dışına uyarlama ister.
- **OpenGL 3.3 ekran kartı gerekir;** CPU ile rahat çalışacağı söylenmiyor.
- **Bakım durmuş:** 17 Aralık'tan beri değişmemiş.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **328** · Fork: **69** · Açık issue/PR: **1** · Son commit: [2026-12-17](https://github.com/nocodehack/animation-engine/commit/6f317821e63c1afcaac873d3973aebe5cab3b87d) · Son sürüm: yok · Son push: 2026-12-17 · Arşiv: hayır · [GitHub](https://github.com/nocodehack/animation-engine)
- Değerlendirme (2026-12-30): **durgun** — 16 Aralık 2026'da açıldı, sürüm yok. Belgeler incelendi, video üretilmedi.

## Best practices
- **Senaryo:** Kurulum → **Nasıl kullanılır:** `doctor` sonrasında altı saniyelik `quick-test` örneğini gerçekten render et.
- **Senaryo:** Seslendirme → **Nasıl kullanılır:** Metni ve kaydı kesinleştir, sonra kamera yolunu yazdır; tek kelime değişirse zamanları yeniden al.
- **Senaryo:** Kendi karakterin → **Nasıl kullanılır:** Önce ayak kayması ve yüz ölçüsü denetiminden geçir, sonra hikâyeye koy.

## Alternatifler
- **cinecode** — Reklamdan filme daha geniş ve aşamalı üretim istiyorsan.
- **stickman-video-director** — Çubuk adamla sade anlatım yetiyorsa.
- **Blender** — Karakter ve kamerayı elle denetleyeceksen.

## Karar özeti
- ✅ **Kullan:** Windows'ta kodla kısa anlatımlı 3B video yapmak ve her çekimi kontrol etmek istiyorsan.
- ❌ **Kullanma:** Uzun film, sorunsuz Mac desteği, ücretsiz ses veya görsel zaman çizelgesi gerekiyorsa.
