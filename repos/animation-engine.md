# animation-engine — seslendirmedeki kelimelere göre 3B kamera hareketi planlayan ajan becerisi

**Repo:** https://github.com/nocodehack/animation-engine · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
animation-engine, anlatımlı kısa 3B videonun kamera ve sahnesini konuşmanın kelimelerine göre hazırlayan ajan becerisidir. Claude Code veya Codex önce sekiz bölümlük hikâye yazar, sesi hazırlar, sonra en zor çekimi taslak olarak gösterir. Görüntüyü Python ve ModernGL üretir; Blender gerekmez. Ses için ElevenLabs veya kelime zamanları olan kendi kaydını kullanırsın.

İşin sırası sestir, görüntü değil. Metin seslendirilirken her harfin zamanı alınır, bunlar sözcüklere dönüştürülür ve kamera "şu sözcükte kapıya ulaş" gibi bir görevle planlanır. Ses kilitlendikten sonra ajan bütün videoyu üretmez; en zor çekimi 540 × 960 taslak olarak çıkarır ve senin kararını bekler.

Kontrol yalnız gözle yapılmaz. Araç, yere basan ayağın kamera hareket ederken kaç piksel kaydığını, başın karaktere uygun oranda kalıp kalmadığını ve kameranın aniden sıçradığı kareyi ölçer. Bu ölçüler belirli hataları yakalar, ama hikâyenin ilginç olduğunu söylemez.

## Kullanım alanları
- Dikey hikâye veya tarih videosu hazırlamak.
- Kamerayı anlatımdaki kelimeye denk getirmek.
- Kendi karakterini aynı iskeletle denemek.
- Üretimden önce tek zor çekimi kontrol etmek.
- Aynı olayı farklı karakterlerle üretip hangisinin daha okunur olduğunu görmek.
- Kendi seslendirmene uygun dikey çizgi film yapmak.
- Ajanın neden kötü kamera hareketi ürettiğini sayıyla incelemek.

## Avantajlar
- **Önce ses kilitlenir:** görüntü konuşmaya göre planlandığı için sonradan kayma azalır.
- **Taslakta durur:** bütün videodan önce tek çekimi onaylarsın.
- **Ölçülebilir kontrol:** ayak kayması, yüz oranı ve kamera sıçraması denetleniyor.
- **Hazır örnek ve istemler** ile Apache 2.0 lisansı.
- **Karakter değişimi için örnek var:** Dew, Pip ve Ren aynı kamera ve ışıkta sınanıyor. Yeni karakterin kendi sorununu sahnenin kalanından ayırabiliyorsun.
- **İstemler klasörde:** hikâye, ses, yönetim, deneme çekimi ve inceleme metinleri ayrı dosyalarda. Sadece işe yarayan adımı kendi düzenine alabilirsin.
- **Altyazı ve video çıkışı düşünülmüş:** sözcük zamanları altyazıya, kareler H.264 dosyaya dönüştürülebiliyor.
- **Özel ortam açılıyor:** kurucu, Python paketlerini `.venv` içine koyuyor; bilgisayardaki diğer projelerle karışması azalıyor.

## Dezavantajlar
- **Ekip yalnız Windows'ta denemiş;** Mac ve Linux kurulum betiği var ama aynı güvence yok.
- **Ses ücretli olabilir:** ElevenLabs API'si gerekir; kendi kaydında kelime zamanlarını sen sağlamalısın.
- **Sabit anlatı kalıbı:** sekiz bölümlü, sürprizli kısa video dışına uyarlama ister.
- **OpenGL 3.3 ekran kartı gerekir;** CPU ile rahat çalışacağı söylenmiyor.
- **Bakım durmuş:** 17 Aralık'tan beri değişmemiş.
- **Metin değişikliği pahalıdır:** kamera kelimelere bağlı olduğundan geç gelen tek düzeltme ses, altyazı ve birkaç çekimi yeniden yaptırabilir.
- **Türkçe zamanlama ayrıca sınanmalı:** örnek akış İngilizce videoya dayanıyor. Uzun Türkçe eklerin altyazı satırına ve hıza etkisini kontrol etmelisin.
- **İki boyutlu his sınırlı olabilir:** kodla yapılan sade karakter, yakın planda ayrıntılı oyunculuk veya kumaş hareketi beklentisini karşılamayabilir.
- **Kancalı hikâye herkese uymaz:** sürekli felaket ve ters köşe, eğitim veya ciddi haber konusunda yapay görünebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **328** · Fork: **69** · Açık issue/PR: **1** · Son commit: [2026-12-17](https://github.com/nocodehack/animation-engine/commit/6f317821e63c1afcaac873d3973aebe5cab3b87d) · Son sürüm: yok · Son push: 2026-12-17 · Arşiv: hayır · [GitHub](https://github.com/nocodehack/animation-engine)
- Değerlendirme (2026-12-30): **durgun** — 16 Aralık 2026'da açıldı, sürüm yok. Belgeler incelendi, video üretilmedi.

## Best practices
- **Senaryo:** Kurulum → **Nasıl kullanılır:** `doctor` sonrasında altı saniyelik `quick-test` örneğini gerçekten render et.
- **Senaryo:** Seslendirme → **Nasıl kullanılır:** Metni ve kaydı kesinleştir, sonra kamera yolunu yazdır; tek kelime değişirse zamanları yeniden al.
- **Senaryo:** Kendi karakterin → **Nasıl kullanılır:** Önce ayak kayması ve yüz ölçüsü denetiminden geçir, sonra hikâyeye koy.
- **Senaryo:** Hazır ses → **Nasıl kullanılır:** Kendi kaydını önce sessizliklerinden temizle, sonra her sözcüğün başlangıç ve bitişini doğrula. İlk ve son sözcükte 100 milisaniyelik kayma bile altyazıyı bozar.
- **Senaryo:** Zor çekim → **Nasıl kullanılır:** Karakter, kalabalık ve kamera dönüşü birlikteyse önce onu seç. Kolay yakın planın güzel olması zor bölümün çalışacağını kanıtlamaz.
- **Senaryo:** Temas sayfası → **Nasıl kullanılır:** Saniyede bir kareyi hikâye metnine eşle. "Görüntü nerede sözü takip etmiyor?" sorusunu yanıtlayıp yalnız o aralığı düzelt.
- **Senaryo:** Ayak denetimi → **Nasıl kullanılır:** Ayak temasını iki pikselin altında tut, ama yürüyüşün yavaşladığını da gözle izle. Sayıyı geçmek için adımı doğal olmayan biçimde dondurma.
- **Senaryo:** Ses maliyeti → **Nasıl kullanılır:** Deneme sırasında kısa bölüm kullan. Son metin onaylanmadan ElevenLabs çağrısını tekrarlama ve üretim tarihini kayıtla birlikte sakla.
- **Senaryo:** Hikâye kontrolü → **Nasıl kullanılır:** Tarih veya haber anlatıyorsan sekiz bölümün her iddiasını kaynağa bağla. Dramatik geçiş için gerçek olaya kişi ya da cümle ekleme.

## Alternatifler
- **cinecode** — Reklamdan filme daha geniş ve aşamalı üretim istiyorsan.
- **stickman-video-director** — Çubuk adamla sade anlatım yetiyorsa.
- **Blender** — Karakter ve kamerayı elle denetleyeceksen.
- **Remotion** — Sesle eşleşen 2B sahneleri React koduyla kurmak istiyorsan.
- **Manim** — Karakter hikâyesi değil, ders ve matematik anlatımı hazırlıyorsan.

## Karar özeti
- ✅ **Kullan:** Windows'ta kodla kısa anlatımlı 3B video yapmak ve her çekimi kontrol etmek istiyorsan.
- ❌ **Kullanma:** Uzun film, sorunsuz Mac desteği, ücretsiz ses veya görsel zaman çizelgesi gerekiyorsa.
