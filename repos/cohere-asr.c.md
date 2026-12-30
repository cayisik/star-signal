# cohere-asr.c — Cohere Transcribe 2 ve Nano ile yerel ses deşifresi

**Repo:** https://github.com/antirez/cohere-asr.c · **Dil:** C · **Lisans:** MIT

## Ne işe yarar?
cohere-asr.c, ses kaydını kendi bilgisayarında yazıya çeviren C programıdır. Cohere Transcribe 2 ve daha küçük Nano modelini kullanır. İşlemci, NVIDIA, AMD veya Apple grafik birimi için ayrı derlenir. Python'a yalnız model indirirken gerek vardır; çeviri sırasında API anahtarı istemez.

## Kullanım alanları
- Görüşmeyi internetsiz yazıya dökmek.
- Altyazı için sözcük zamanlarını almak.
- Birçok kısa sesi toplu işlemek.
- C uygulamasına konuşma tanıma eklemek.

## Avantajlar
- **Ses yerelde kalır:** model indikten sonra bulut hizmeti gerekmiyor.
- **Hız ölçümleri açık:** M5 Max'te 2B model sesin yaklaşık 74 katı hızla çalışmış.
- **Doğruluk uygulamayla karşılaştırılmış:** 14 dildeki örnek metinler özgün model çıktısıyla neredeyse aynı.
- **İndirme denetlenir:** model boyutu ve özeti kontrol ediliyor.

## Dezavantajlar
- **Uzun kayıt bütünüyle başarısız olabilir:** model bir parçada tekrar döngüsüne girerse diğer metin de kayboluyor; düzeltme bekliyor ([PR #8](https://github.com/antirez/cohere-asr.c/pull/8)).
- **Türkçe desteklenmiyor:** koddaki 14 dillik listede Türkçe yok; insan metniyle doğruluk ölçümü de yalnız beş İtalyanca kaydı kapsıyor.
- **Zaman damgası sessizliğe taşabilir;** düzeltmesi PR #9'da açık.
- **WAV hazırlaman gerekir:** girdi PCM16 WAV; MP3 veya videoyu önce dönüştürmelisin.
- **Yayınlanmış program yok:** kendin derlersin; model için 912 MB veya 4,29 GB yer gerekir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **119** · Fork: **14** · Açık issue/PR: **4** · Son commit: [2026-12-10](https://github.com/antirez/cohere-asr.c/commit/41d2e04e75ed663a369b477e06eda7d29012f14f) · Son sürüm: yok · Son push: 2026-12-10 · Arşiv: hayır · [GitHub](https://github.com/antirez/cohere-asr.c)
- Değerlendirme (2026-12-30): **durgun** — 9 Aralık 2026'da açıldı, son değişiklik 10 Aralık'ta. Belgeler, ölçümler ve kayıtlar incelendi, ses çevrilmedi.

## Best practices
- **Senaryo:** Dil seçimi → **Nasıl kullanılır:** `--list-languages` ile dili doğrula, `--language` ile sabitle; Türkçe kayıt için whisper.cpp kullan.
- **Senaryo:** Uzun görüşme → **Nasıl kullanılır:** Kaydı 10 dakikalık parçalara ayır ki bir hata bütün sonucu silmesin.
- **Senaryo:** Toplu iş → **Nasıl kullanılır:** Modeli her dosyada yeniden yüklememek için `--batch` kullan.

## Alternatifler
- **whisper.cpp** — Türkçe dahil geniş dil desteği ve yaygın yerel kullanım istiyorsan.
- **faster-whisper** — Python ile toplu çeviri yapacaksan.
- **MacWhisper** — Mac'te derleme yapmadan hazır arayüz istiyorsan.

## Karar özeti
- ✅ **Kullan:** Desteklenen dildeki WAV kaydını yerelde hızlı çevirecek ve programı derleyebileceksen.
- ❌ **Kullanma:** Türkçe kayıt çevireceksen, hazır arayüz istiyorsan veya uzun kayıtta kesintisiz sonuç şartsa.
