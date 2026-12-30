# cohere-asr.c — Cohere Transcribe 2 ve Nano ile yerel ses deşifresi

**Repo:** https://github.com/antirez/cohere-asr.c · **Dil:** C · **Lisans:** MIT

## Ne işe yarar?
cohere-asr.c, ses kaydını kendi bilgisayarında yazıya çeviren C programıdır. Cohere Transcribe 2 ve daha küçük Nano modelini kullanır. İşlemci, NVIDIA, AMD veya Apple grafik birimi için ayrı derlenir. Python'a yalnız model indirirken gerek vardır; çeviri sırasında API anahtarı istemez.

Program özgün model dosyasını doğrudan okur. Önce ayrı bir biçime çevirmek veya Python ortamını açık tutmak gerekmez. Her derleme tek hesaplama yolunu kullanır: `make blas` işlemci, `make cuda` NVIDIA, `make rocm` AMD, `make metal` Apple içindir. Yanlış hedefi derlersen program çalışsa bile bilgisayarındaki uygun grafik birimini kullanmayabilir.

İki yazı biçimi seçilebilir. `verbatim`, duyulanı olduğu gibi yazmaya çalışır; `clean` ise "ııı" gibi takılmaları çıkarır. Görüşmenin tam kaydı gerekiyorsa ilki, okunabilir not istiyorsan ikincisi uygundur. Temiz metni kişinin söylediği birebir söz gibi kullanmamak gerekir.

Yazar antirez, Redis'in de geliştiricisidir; ancak tanınmış bir ad yeni projenin her kayıtta sınandığı anlamına gelmez. Depodaki karşılaştırma büyük ölçüde özgün model çıktısına bakar. Böylece C sürümünün aynı sonucu verip vermediği anlaşılır, fakat modelin duyduğu söz yanlışsa ikisi de aynı yanlışı yazabilir. Gerçek doğruluk için insanın yazdığı metin gerekir.

## Kullanım alanları
- Görüşmeyi internetsiz yazıya dökmek.
- Altyazı için sözcük zamanlarını almak.
- Birçok kısa sesi toplu işlemek.
- C uygulamasına konuşma tanıma eklemek.
- Canlı mikrofon akışını kısa parçalarla yazıya dökmek.
- Aynı kaydın birebir ve temizlenmiş metnini kıyaslamak.
- Sesli mesajı FFmpeg üzerinden programa aktarmak.

## Avantajlar
- **Ses yerelde kalır:** model indikten sonra bulut hizmeti gerekmiyor.
- **Hız ölçümleri açık:** M5 Max'te 2B model sesin yaklaşık 74 katı hızla çalışmış.
- **Doğruluk uygulamayla karşılaştırılmış:** 14 dildeki örnek metinler özgün model çıktısıyla neredeyse aynı.
- **İndirme denetlenir:** model boyutu ve özeti kontrol ediliyor.
- **Birkaç dosya tek yüklemede işlenebiliyor:** birden çok `-i` verildiğinde model açık kalıyor. Her kısa seste yeniden başlatma süresi ödemiyorsun.
- **Makine çıktısı var:** `--json` ve sözcük zamanları, metni altyazı veya arama aracına aktarmayı kolaylaştırıyor.
- **Dosyanın üstüne yazılmıyor:** indirici farklı bir model dosyası bulursa onu sessizce değiştirmek yerine duruyor.
- **Ses akışı doğrudan alınabiliyor:** FFmpeg, 16 kHz tek kanallı ham sesi `--stdin` ile verebiliyor; geçici WAV her zaman şart değil.

## Dezavantajlar
- **Uzun kayıt bütünüyle başarısız olabilir:** model bir parçada tekrar döngüsüne girerse diğer metin de kayboluyor; düzeltme bekliyor ([PR #8](https://github.com/antirez/cohere-asr.c/pull/8)).
- **Türkçe desteklenmiyor:** koddaki 14 dillik listede Türkçe yok; insan metniyle doğruluk ölçümü de yalnız beş İtalyanca kaydı kapsıyor.
- **Zaman damgası sessizliğe taşabilir;** düzeltmesi PR #9'da açık.
- **WAV hazırlaman gerekir:** girdi PCM16 WAV; MP3 veya videoyu önce dönüştürmelisin.
- **Yayınlanmış program yok:** kendin derlersin; model için 912 MB veya 4,29 GB yer gerekir.
- **Windows için hazır yol verilmiyor:** derleme 64 bit Linux ve macOS'u hedefliyor. Windows kullanıcısı WSL denemesini ve grafik desteğini kendisi doğrulamalı.
- **Konuşmacı ayırma belgelenmiyor:** iki kişinin görüşmesinde hangi cümleyi kimin söylediğini ayrıca işaretlemen gerekir.
- **Özel ad listesi henüz ana dalda değil:** ürün ve kişi adlarını öne çıkaran seçenek açık katkıda bekliyor (PR #6).

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **119** · Fork: **14** · Açık issue/PR: **4** · Son commit: [2026-12-10](https://github.com/antirez/cohere-asr.c/commit/41d2e04e75ed663a369b477e06eda7d29012f14f) · Son sürüm: yok · Son push: 2026-12-10 · Arşiv: hayır · [GitHub](https://github.com/antirez/cohere-asr.c)
- Değerlendirme (2026-12-30): **durgun** — 9 Aralık 2026'da açıldı, son değişiklik 10 Aralık'ta. Belgeler, ölçümler ve kayıtlar incelendi, ses çevrilmedi.

## Best practices
- **Senaryo:** Dil seçimi → **Nasıl kullanılır:** `--list-languages` ile dili doğrula, `--language` ile sabitle; Türkçe kayıt için whisper.cpp kullan.
- **Senaryo:** Uzun görüşme → **Nasıl kullanılır:** Kaydı 10 dakikalık parçalara ayır ki bir hata bütün sonucu silmesin.
- **Senaryo:** Toplu iş → **Nasıl kullanılır:** Modeli her dosyada yeniden yüklememek için `--batch` kullan.
- **Senaryo:** İlk çalıştırma → **Nasıl kullanılır:** Nano modeli test sesleriyle indir ve örnek İtalyanca kaydı çevir. Sonuç doğruysa kendi dosyandaki sorunun kaynağını daha kolay ayırırsın.
- **Senaryo:** Derleme değişimi → **Nasıl kullanılır:** İşlemciden Metal'e geçerken önce `make clean` çalıştır. Eski derleme parçalarını yeni hedefle karıştırma.
- **Senaryo:** Model seçimi → **Nasıl kullanılır:** Aynı beş dakikalık seste Nano ve 2B'yi karşılaştır. Süre, bellek ve yanlış özel ad sayısını birlikte yaz.
- **Senaryo:** Altyazı → **Nasıl kullanılır:** Zamanları yayımlamadan önce uzun sessizlikten sonraki cümleleri dinle. Açık hatada sözcük, sessizliğin üstüne yayılabiliyor.
- **Senaryo:** Ses hazırlama → **Nasıl kullanılır:** `ffmpeg -i kayit.mp3 -ar 16000 -ac 1 kayit.wav` ile dönüştür. Kaynak dosyayı ayrıca sakla.
- **Senaryo:** Gizli kayıt → **Nasıl kullanılır:** Model yerelde çalışsa da üretilen metni ve JSON'u sınırlı klasöre koy. Yedekleme aracı bu dosyaları buluta taşıyabilir.
- **Senaryo:** Canlı kullanım → **Nasıl kullanılır:** Kısa parçalı `--stream` sonucunu aynı kaydın bütün dosya sonucuyla karşılaştır. Ekrana erken gelen sözcük ile son doğru metni aynı kabul etme.
- **Senaryo:** Yazılıma ekleme → **Nasıl kullanılır:** Önce ayrı komut olarak çalıştır ve JSON sonucunu oku. Program çökse bile ana uygulaman açık kalsın; C kodunu doğrudan bağlamayı sonra düşün.

## Alternatifler
- **whisper.cpp** — Türkçe dahil geniş dil desteği ve yaygın yerel kullanım istiyorsan.
- **faster-whisper** — Python ile toplu çeviri yapacaksan.
- **MacWhisper** — Mac'te derleme yapmadan hazır arayüz istiyorsan.
- **NVIDIA NeMo** — NVIDIA kartla konuşma modelini eğitmek veya uyarlamak istiyorsan.
- **Vosk** — Küçük cihazda çevrimdışı ve basit ses tanıma yeterliyse.

## Karar özeti
- ✅ **Kullan:** Desteklenen dildeki WAV kaydını yerelde hızlı çevirecek ve programı derleyebileceksen.
- ❌ **Kullanma:** Türkçe kayıt çevireceksen, hazır arayüz istiyorsan veya uzun kayıtta kesintisiz sonuç şartsa.
