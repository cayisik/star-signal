# CorridorKey2.0 — Yeşil ve mavi perde çekimlerinden ön plan rengini ve saydamlık maskesini ayrı çıkaran yerel video aracı

**Repo:** https://github.com/nikopueringer/CorridorKey2.0 · **Dil:** Python · **Lisans:** Corridor Key Licence 2.0 (ek koşullu CC BY-NC-SA 4.0)

## Ne işe yarar?

Bir oyuncunun yeşil perde önünde hızla başını çevirdiğini düşünün. Saçların arasından fon görünür, hareket eden teller bulanıklaşır ve omuzlara yeşil ışık yansır. Oyuncunun çevresini keskin bir çizgiyle keserseniz ince teller kaybolur. Çizgiyi biraz genişletirseniz bu kez yeni arka planın üzerinde yeşil bir hale kalır. CorridorKey 2.0 her pikselde ön planın ne kadar görünür olduğunu ve o bölgenin rengini birlikte tahmin eder. İlk çıktıya alfa maskesi denir. İkinci çıktı sayesinde sanatçı, maskeyi değiştirmeden saçın rengini ayrıca düzeltebilir.

Zachary Harris’in Niko ve Corridor Digital ile geliştirdiği model üç şekilde kullanılabiliyor. Tek bir sunucunun göründüğü planda görüntüyü doğrudan verirsiniz. Kadrajda iki kişi varsa ilk karede istediğiniz kişiyi beyaz, geri kalanını siyah gösteren bir maske hazırlarsınız. Model, kısmen örtüşen kare gruplarını işlerken önceki tahminini sonraki gruba taşır. Elinizde her kare için çizilmiş kaba bir maske varsa onu da video olarak verebilirsiniz. Böylece sanatçının hangi nesnenin kalacağına dair kararı korunurken kenarları modelin nasıl yorumladığını inceleyebilirsiniz.

Kurulum için Git, FFmpeg ve CUDA destekli PyTorch gerekiyor. Proje ekibi PyTorch 2.9.1 ile torchvision 0.24.1 ikilisini denemiş. Sanal ortamda bu paketleri ve `requirements.txt` bağımlılıklarını kurduktan sonra `python scripts/download_weights.py` komutu yaklaşık 5 GB veri indiriyor. Ana ağırlıklar [Hugging Face](https://huggingface.co/nikopueringer/CorridorKey2.0) üzerinden geliyor. NVIDIA C-RADIO, Microsoft MoGe-2 ve Google DeepMind RVM modelleri kendi yayıncılarından alınıyor. Sonraki işlemler yerel dosyaları kullanıyor. Windows ve Linux başlatıcıları, kurulumu tamamlayan kullanıcıya seçenekleri adım adım soruyor.

İlk denemede `python infer.py --input plan.mp4 --output_dir deneme --num_frames 100 --start_mode middle --outputs alpha fg checker` komutuyla çekimin ortasından 100 kare alın. Alfa görüntüsünde ceketin içindeki delikleri, ön plan görüntüsünde kalan yeşili, dama desenli önizlemede kenarların hareketini kontrol edin. Bu kısa testin ardından aynı bölümü hedef arka plan üzerinde oynatın. Özellikle koyu saçın açık gökyüzüyle birleştiği yerde tek karede seçilmeyen titreşimler hareket sırasında belirginleşebilir.

## Kullanım alanları

- **Reklam çekimi.** Rüzgârda uçuşan saçların ve hareket bulanıklığının yeni fon üzerinde nasıl göründüğünü müşteri onayından önce kısa bir bölümde sınayın.
- **Sanal stüdyo.** Aynı sunucuyu farklı dekorlara yerleştirirken ön planı ve alfayı bir kez üretip her dekor için yeniden kullanın.
- **Görsel efekt ekibi.** Sanatçının kare kare çizdiği kaba maskeyi rehber olarak verip elle düzeltilecek sorunlu kareleri belirleyin.
- **Toplu işleme.** Bir çekim günündeki klipleri klasörden işleyin. İlk kare maskelerini başlatıcının tanıdığı `<klip>FrameHint.png` adıyla görüntülerin yanına koyun.

## Avantajlar

- **Kontrol düzeyi seçilebiliyor.** Basit planlarda maske hazırlamak gerekmiyor. Zor planda aynı komuta ilk kare rehberi ekleyerek iki sonucu karşılaştırabiliyorsunuz.
- **Çözünürlük korunuyor.** Varsayılan işlemde ağın ihtiyaç duyduğu ek kenar pikselleri içeride oluşturulup çıktıdan kırpılıyor. Kaynakla aynı boyutta katman almak hizalamayı kolaylaştırıyor.
- **Teslim seçenekleri ayrıntılı.** EXR çıktısında ön plan ve alfa ayrı dizilere yazılabiliyor. `cutout` seçeneği ise perde renginin yansıması azaltılmış görüntüyle alfayı aynı dosyada birleştiriyor.
- **Çekimler yerelde kalabiliyor.** Ağırlıklar hazırlandıktan sonra görüntüleri bir çıkarım servisine yüklemek gerekmiyor. Uzun videoların normal işlem yolu dosyanın tamamını bellekte tutmadan ilerliyor.

## Dezavantajlar

- **Donanım seçimi dar.** Belgelenen yol RTX 30 serisi veya daha yeni NVIDIA kart istiyor. 1440p’ye kadar en az 4 GB, 4K için 6 GB ekran kartı belleği belirtiliyor. Apple Silicon kullananlar için ana dalda desteklenen bir kurulum yok.
- **Bellek tasarrufu sonucu etkileyebilir.** 4 GB kartta 1440p görüntü için ilk aşama tek kareye kadar düşebiliyor. Komşu karelerden gelen bilgi azalınca saç ve kumaş kenarlarında tutarlılık zayıflayabiliyor.
- **Renk yönetimi kullanıcıya ait.** Program videonun renk etiketlerini okuyarak LogC, PQ veya HLG dönüşümü yapmıyor. Yanlış hazırlanmış kaynakta parlak bölgelerde kaybolan ayrıntıyı sonradan EXR seçerek kurtaramazsınız.
- **Dağıtım koşulları sınırlı.** Ürettiğiniz videoyu ticari işte kullanabilirsiniz. [Lisans](https://github.com/nikopueringer/CorridorKey2.0/blob/master/LICENSE) ücretli API sunmayı yasaklıyor. Ticari yazılıma entegrasyon ayrı yazılı anlaşma istiyor. Yayımlanan türevler ücretsiz erişilebilir olmalı, aynı lisansı ve CorridorKey adını korumalı.
- **Büyük kuruluşların maliyeti farklı.** Son tamamlanan mali yılda ilgili şirketler grubunun toplam brüt geliri 20 milyon ABD dolarını aştıysa aracı kullanan her kişi için eklenti lisansı alınması gerekiyor.

## Repo sağlığı

- **Veri tarihi 2026-12-31:** Yıldız: **2438** · Fork: **279** · Açık issue/PR: **20** · Son commit: [2026-10-15](https://github.com/nikopueringer/CorridorKey2.0/commit/485f5e9ab759ead6138cc990776184b59d6ea971) · Son sürüm: GitHub Release yok
- Değerlendirme: Durgun. GitHub’da 20 açık birleştirme isteği var, açık sorun kaydı yok. Son değişiklik iletişim bilgilerini güncelliyor. [Apple Silicon desteği](https://github.com/nikopueringer/CorridorKey2.0/pull/23) ve [otomatik bellek hesabı düzeltmesi](https://github.com/nikopueringer/CorridorKey2.0/pull/11) henüz ana dalda yok. İkinci kayıtta 32 GB RTX 5090 üzerinde ilk çalıştırmada bellek hatası bildirilmiş. Bu inceleme `485f5e9` koduna ve belgelere dayanıyor. Model çalıştırılmadı, hız ve görüntü kalitesi bağımsız ölçülmedi.

## Best practices

- **Senaryo:** Oyuncu bir sütunun arkasından çıkıyor. → **Nasıl kullanılır:** İlk kare için `--hint_first_frame oyuncu.png` ile başlayın. Seçim diğer kişiye kayarsa `--hint_video maske.mp4` deneyin. Örtüşen karelerde [işleme kodu](https://github.com/nikopueringer/CorridorKey2.0/blob/485f5e9ab759ead6138cc990776184b59d6ea971/corridorkey/runtime.py#L488-L500) önceki tahmine öncelik veriyor. Her geçişte sanatçının maskesini rehber almak için `--no_carry_hint` ekleyin.
- **Senaryo:** EXR dizisinde kareler sırayla oynatılmıyor. → **Nasıl kullanılır:** [Okuyucu](https://github.com/nikopueringer/CorridorKey2.0/blob/485f5e9ab759ead6138cc990776184b59d6ea971/corridorkey/video_io.py#L65-L70) dosya adlarını alfabetik sıralıyor. `10.exr` dosyasının `2.exr` önüne geçmesini engellemek için `0002.exr` ve `0010.exr` gibi eşit basamaklı adlar kullanın.
- **Senaryo:** 4K çekimde bellek hatası alıyorsunuz. → **Nasıl kullanılır:** Diğer GPU uygulamalarını kapatın. Otomatik seçimin başarısız olduğu bölümü `--low_vram --hann_chunk 2 --hann_stride 1` ile tekrar deneyin. Tam çekime geçmeden kenarlardaki titreşimi inceleyin.
- **Senaryo:** Kurgu ekibi doğrusal EXR dizisi istiyor. → **Nasıl kullanılır:** Doğrusal kaynak karelerini `--frame_dir_linear --frame_dir_fps 24 --output_format exr --outputs cutout` ile işleyin. Kare hızını kaynağa uyarlayın. Okuyucuda rengi alfayla önceden çarpılmamış olarak yorumlayın. Aksi halde yarı saydam kenarlar koyulaşabilir.

## Alternatifler

- **After Effects Keylight** — Perde eşit aydınlatılmışsa ve kenarları mevcut kompozisyon içinde elle ayarlamak istiyorsanız önce bunu deneyin.
- **DaVinci Resolve Fusion Delta Keyer** — Renk düzeltme ve maske işlemlerini aynı Fusion projesinde tutmak isteyen ekipler için uygun.
- **Resmî CorridorKey eklentisi** — Python ortamı yönetmek istemiyorsanız satın almadan önce kullandığınız kurgu programının ve donanımın desteğini kontrol edin.

## Karar özeti

- ✅ **Kullan:** Uyumlu NVIDIA kartınız varsa ve saç veya hareket bulanıklığı içeren çekimlerde saydamlığı ve ön plan rengini ayrı düzeltmek istiyorsanız.
- ❌ **Kullanma:** Yalnızca Apple Silicon üzerinde ana dalı çalıştırmanız gerekiyorsa veya modeli ayrı bir anlaşma olmadan ücretli servise dönüştürmeyi planlıyorsanız.
