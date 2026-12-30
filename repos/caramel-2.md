# caramel-2 — Apple Silicon üzerinde çevrimdışı İngilizce konuşma üreten ses modeli

**Repo:** https://github.com/naklecha/caramel-2 · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
Caramel-2, yazıyı insan gibi duraksayan, kekeleyen ve gülebilen İngilizce konuşmaya çeviren bir ses modelidir. Apple silicon Mac'te internetsiz çalışır; bir kadın ve bir erkek sesi, altı ses tonu var. Komut satırından, Python'dan veya yerel web sayfasından kullanılır ve 48 kHz WAV üretir. Doğal sonuç için varsayılan olarak dört deneme yapıp en temizini seçer.

Bir cümle vermek yeterli gibi görünse de sonuç metnin nasıl yazıldığına çok bağlıdır. "Um", duraklama ve yarım kalan söz, modelin ritmini etkiler. Gülme ise düğme gibi eklenmez; metindeki duruma göre kendiliğinden oluşabilir. Bu yüzden profesyonel kayıtta tam cümleyi birkaç kez dinlemek gerekir.

Varsayılan olarak dört aday üretip en temizini seçmesi kaliteyi artırmayı amaçlar, ama tek denemeden daha uzun sürer. Hız gerekiyorsa `--best-of 1`, aynı sesi yeniden kurmak gerekiyorsa `--seed` kullanılabilir. Yalnız İngilizce için iki sesin olduğu, Türkçe metnin doğru okunacağı anlamına gelmez.

## Kullanım alanları
- Oyun veya kısa film için İngilizce replik taslağı hazırlamak.
- İki kişilik podcast ya da telefon konuşması denemek.
- Uygulamaya çevrimdışı İngilizce ses eklemek.
- Aynı cümleyi farklı tonlarda karşılaştırmak.
- Oyun prototipinde aynı repliğin sakin ve gergin sürümünü karşılaştırmak.
- Bir ses kaydı çekmeden önce diyaloğun uzunluğunu ve temposunu görmek.
- Yerel web sayfasını ekip içinde küçük bir dinleme oturumu için açmak.

## Avantajlar
- **Yerel ve ücretsiz:** 2,4 GB'lık indirmeden sonra hesap veya internet gerekmez.
- **Doğal kusurlar yazılabilir:** "um", tekrar ve kısa-orta-uzun duraklama metinle yönlendirilir.
- **Akışlı üretim:** geliştirici M3 Pro'da ilk sesin yaklaşık 0,2 saniyede geldiğini bildiriyor.
- **Ticari kullanım serbest:** Apache 2.0; modeli paylaşırsan LICENSE, NOTICE ve Cloudy atfını korumalısın.
- **Ses gelirken dinlenebiliyor:** Python akışı bütün dosyayı beklemeden çalmaya başlayabiliyor. Uzun sahnede söz kesintisini erken fark etmek mümkün.
- **Altı ton denenebilir:** normal, düşünceli, mutlu, heyecanlı, ciddi ve bağıran sesler aynı metin üzerinde karşılaştırılabiliyor.
- **Adım adım kurulum yazılmış:** ajan isteği bilgisayarı kontrol etmeyi, önce konuyu sormayı, kısa parçalar hazırlamayı ve sonra birleştirmeyi anlatıyor.
- **Lisans ürün için uygun:** model paylaşımında bildirimleri koruyarak ticari iş hazırlanabiliyor; kaynak yalnız kişisel denemeye kapatılmamış.
- **Model dosyası incelenebilir:** bütün akış büyük bir uygulamanın içinde saklı değil. `caramel.py`, model ve ses üretimi yolunu görmek isteyen Python geliştiricisi için ayrı bir başlangıç noktası.

## Dezavantajlar
- **Türkçe konuşmaz;** yalnız iki İngilizce ses var, kendi sesini ekleme desteği henüz yok.
- **Mac dışı denenmemiş:** NVIDIA veya Linux için kodu uyarlaman gerekebilir.
- **Uzun metin ve rakamda hata artar:** README kısa cümle ve yazıyla sayı öneriyor.
- **Gülme garanti değil:** ayrı bir komutu yok, model cümleye göre karar veriyor.
- **Düzeltmeler bekliyor:** açıldığı günden beri ana dal değişmemiş; web arayüzü ve boş ses düzeltmeleri PR'da.
- **Ses aynı kişi gibi kalmayabilir:** farklı tohum, ton ve cümle uzunluğu karakterin tonunu değiştirebilir. Çok bölümlü hikâyede her sesi ayrıca kaydetmelisin.
- **Web sayfası herkese açık hizmet değildir:** yerelde rahat çalışan basit sayfayı kimlik ve dosya güvenliği olmadan internete taşımak doğru olmaz.
- **İngilizce doğallık Türkçe için kanıt değil:** başka dilin yazım ve vurgu düzenini desteklediği söylenmiyor; Türkçe satırı çevirmek de sesi Türkçe yapmaz.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **903** · Fork: **80** · Açık issue/PR: **21** · Son commit: [2026-12-16](https://github.com/naklecha/caramel-2/commit/f44268ee688ffb1d857c65905e0e35a5e5dd30f8) · Son sürüm: yok · Son push: 2026-12-16 · Arşiv: hayır · [GitHub](https://github.com/naklecha/caramel-2)
- Değerlendirme (2026-12-30): **durgun** — 16 Aralık 2026'da yayımlandı ve aynı gün son kez değişti. "En iyi" iddiası ekibin kendi görüşü. Belgeler incelendi, ses üretilmedi.

## Best practices
- **Senaryo:** Diyalog → **Nasıl kullanılır:** Her repliği bir-üç cümlelik ayrı dosya yap, iki ses kullan ve sonra birleştir.
- **Senaryo:** Uygulama → **Nasıl kullanılır:** Python'da `CaramelEngine` ile modeli bir kez yükle; her cümlede yeniden başlatma.
- **Senaryo:** Kalite → **Nasıl kullanılır:** Aynı metni üç `--seed` ile üret, sayı ve özel adları kulakla kontrol et.
- **Senaryo:** Metin hazırlığı → **Nasıl kullanılır:** Uzun sayı ve kısaltmayı sözcükle yaz. Bir cümlede tek duygu bırak, sonra yalnız duraklamayı değiştirip aynı tohumla karşılaştır.
- **Senaryo:** Karakter sesi → **Nasıl kullanılır:** Her karaktere kadın veya erkek seçeneğini, tonu ve örnek cümleyi yaz. Yeni sahnede bu notları değiştirmeden küçük bir kayıt yap.
- **Senaryo:** Kayıt temizliği → **Nasıl kullanılır:** 48 kHz WAV'ı kesmeden önce kulaklıkla dinle. Nefes, kırık kelime ve son hecenin kesilmediğini işaretle; yalnız dalga görünümüne güvenme.
- **Senaryo:** Diyalog birleştirme → **Nasıl kullanılır:** Her cümlenin arasına aynı boşluğu koyma. Sorunun ardından kısa, düşünülen cümleden önce daha uzun boşluk vererek konuşmayı doğal tut.
- **Senaryo:** Yayın bildirimi → **Nasıl kullanılır:** Sesi sanatçı kaydı gibi tanıtma. Özellikle gerçek kişi veya haber konusunda yapay ses kullandığını izleyenin görebileceği yerde yaz.
- **Senaryo:** Sessizlik → **Nasıl kullanılır:** Aralık işaretlerini cümlenin sonuna rastgele ekleme. Önce konuşmayı kendi sesinle oku, nefes aldığın yerleri işaretle ve modelin ürettiği aralığı bununla karşılaştır.
- **Senaryo:** Kayıt arşivi → **Nasıl kullanılır:** Her WAV yanında metin, ses adı, ton, tohum ve model sürümünü sakla. Aynı karakteri sonraki bölümde yeniden üretmek yalnız dosya adından daha kolay olur.

## Alternatifler
- **VoxCPM2** — Türkçe veya çok dilli ses gerekiyorsa.
- **Piper** — Zayıf cihazda hafif ve hızlı seslendirme yetiyorsa.
- **ElevenLabs** — Geniş ses kitaplığı ve bulut hizmeti istiyorsan.
- **Kokoro** — Daha küçük, açık İngilizce ses modeliyle hızlı seslendirme deneyeceksen.
- **OpenVoice** — Farklı dil ve sesi örnekten taklit etme lisansını ayrıca kontrol edip araştıracaksan.

## Karar özeti
- ✅ **Kullan:** Apple silicon Mac'te kısa, doğal İngilizce diyalog üretmek istiyorsan.
- ❌ **Kullanma:** Türkçe, uzun kitap seslendirme, kendi sesini kopyalama veya sınanmış Windows desteği gerekiyorsa.
