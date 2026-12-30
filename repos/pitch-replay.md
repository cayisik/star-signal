# pitch-replay — Futbol takip verilerinden etkileşimli maç tekrarı

**Repo:** https://github.com/Sujar-Henry/pitch-replay · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
pitch-replay, futbol takip verisini saha üzerinde oynatılan bir tekrara çevirir. Oyuncu ve topu noktalarla gösterir; iz, ısı haritası, takım şekli, savunma hattı, hız ve yaklaşık topa sahip olma bilgisi ekler. Aynı görüntüyü 1080p MP4 olarak alabilirsin. Maç videosunu kendisi analiz etmez; hazır koordinatlarla çalışır.

Bu araç video içindeki oyuncuyu bulmaz. Takip sistemi topun ve oyuncuların metre cinsinden yerini daha önce çıkarmış olmalıdır. Program bu koordinatları sahaya yerleştirir, aradaki zamanı oynatır ve hesaplanabilir gösterge ekler. "Maçtan video attım, analiz etsin" diye düşünürsen ilk adımda eksik kalırsın.

Açık Metrica veya SkillCorner verisiyle başlayabilir, bağlantı kesilirse sentetik örneğe geçebilirsin. Görünmeyen oyuncu konumları soluk çizildiği için takip sisteminin tahminini ölçüm sanmamak mümkün. Yine de topa sahip olma ve pas değerleri, en yakın oyuncu kuralından türetilir; resmî kulüp istatistiğiyle aynı değildir.

## Kullanım alanları
- Antrenmanda takım boyunu ve boşlukları göstermek.
- Açık Metrica veya SkillCorner verisini incelemek.
- Bir oyuncunun koşu ve hızını izlemek.
- Taktik anlatımı için kısa video hazırlamak.
- Oyuncunun belirli bir hücumda ne kadar alan bıraktığını göstermek.
- Antrenörün seçtiği saniyeden tekrar tekrar aynı MP4'ü almak.
- Veri dışa aktarımındaki yanlış saha yönünü görsel olarak yakalamak.

## Avantajlar
- **Hafif:** ekran kartı, eğitilmiş model veya maç görüntüsü gerekmiyor.
- **Çevrimdışı örnek:** `demo --offline` ile veri aramadan başlanabiliyor.
- **Görülen ve tahmin edilen ayrılıyor:** gözlenmeyen konumlar soluk halkayla çiziliyor.
- **Pencere ve video aynı:** dışa aktarımda farklı grafik oluşmuyor; lisans MIT.
- **Çizim ile video aynı:** ekranda onayladığın görünüm MP4 içinde yeniden düzenlenmiyor. Isı haritası ve iz tercihini aynı oynatma üzerinden kontrol edebiliyorsun.
- **Klavyeyle yakın inceleme:** oyunu yavaşlatmak, beş saniye geri gitmek ve bir oyuncuyu seçmek için fareye bağlı kalmıyorsun.
- **Eksik görüntüyü ayırıyor:** SkillCorner'dan gelen tahminli konumların görünürlük işaretini geri kuruyor; bilinmeyen yeri sessizce ölçülmüş göstermiyor.
- **Bellek ve parça sınırı uygun:** yalnız istenen birkaç saniyelik açık veriyle başlayıp bütün maç dosyasını yüklemek zorunda kalmazsın.
- **Dışa aktarma güvenli:** işlem bozulursa eski videonun üstüne yarım dosya bırakmaması hedeflenmiş.

## Dezavantajlar
- **Pas sayısı gerçek pas verisi değil:** aynı takımda topun en yakın oyuncusu değişince pas sayılıyor.
- **Videodan oyuncu bulmaz:** koordinatları başka sistemden getirmen gerekir.
- **Oyuncu adı her veride görünmez;** forma numarası ve ad desteği için istek açık (#3).
- **Kapanmadan sonra sıçrama olabilir:** takip temizleme düzeltmesi PR #2'de bekliyor.
- **Veri koşulları ayrı:** açık veri veya kulüp kaydını yayımlama iznini kontrol etmelisin.
- **Saha ölçüsü yanlışsa her sonuç yanlış olur:** koordinat metre yerine piksel veya yüzde verilmişse hız, mesafe ve takım şekli iyi görünse bile bilimsel değildir.
- **İki oyuncu yanlış birleşebilir:** kısa süre görünmeyen kişilerin kimliği kaynak takipçide karışmışsa program bunu gerçek maçtan ayırt edemez.
- **Resmî pasın bağlamı yok:** topu yalnız başka oyuncuya yaklaşması pas sayılabilir; dokunma, faul ve kesilen pasları ayrıca doğrulamalısın.
- **Kulüp verisini açmak izne bağlı:** oyuncunun koşusu kişisel veya sözleşmeli bilgi olabilir. MIT kodu, maç verisini yayımlama hakkı vermez.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **525** · Fork: **92** · Açık issue/PR: **5** · Son commit: [2026-12-15](https://github.com/Sujar-Henry/pitch-replay/commit/ad04c016ee34b46ac389d6dbb6d4b2e926fe9077) · Son sürüm: yok · Son push: 2026-12-15 · Arşiv: hayır · [GitHub](https://github.com/Sujar-Henry/pitch-replay)
- Değerlendirme (2026-12-30): **aktif değil, kullanılabilir** — 8 Aralık 2026'da açıldı, son değişiklik 15 Aralık. Futsal desteği katkı olarak bekliyor. Belgeler incelendi, demo çalıştırılmadı.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Çevrimdışı demoyu aç, sonra `stats` çıktısındaki pasları elle say.
- **Senaryo:** Toplantı → **Nasıl kullanılır:** On saniyelik tek anı seç; yalnız iz ve takım şeklini aç, bütün göstergeleri aynı anda kullanma.
- **Senaryo:** Kendi verin → **Nasıl kullanılır:** Metre, saha yönü ve kare hızını kontrol et; ilk on saniyede top ve oyuncu konumunu görüntüyle eşleştir.
- **Senaryo:** Örnek seçimi → **Nasıl kullanılır:** Çevrimdışı demoda saha yönü ve gösterge tuşlarını öğren. Sonra yalnız on saniyelik açık veriyle aynı komutu yinele; hemen yarım maçı çevirme.
- **Senaryo:** Koordinat denetimi → **Nasıl kullanılır:** Orta saha noktası, iki kale ve başlangıç vuruşunu gerçek görüntüyle karşılaştır. Oyuncular ters tarafa koşuyorsa hızları yayımlama.
- **Senaryo:** Taktik sunum → **Nasıl kullanılır:** Bir kareye en fazla iki gösterge koy. Hem ısı haritası, iz, savunma hattı ve hız açıksa teknik ekip hangi kararın anlatıldığını kaçırabilir.
- **Senaryo:** Pas kontrolü → **Nasıl kullanılır:** Beş aday geçişi elle etiketle, sonra yaklaşık pas sayısını karşılaştır. Resmî raporda bu değere "tahmini" adını ver.
- **Senaryo:** Eksik konum → **Nasıl kullanılır:** Soluk halka çıkan süreyi ayrı işaretle. Oyuncunun gerçekten hızlandığını mı, yoksa takip sisteminin aradaki yeri tahmin ettiğini mi sor.
- **Senaryo:** Paylaşım → **Nasıl kullanılır:** MP4 yanına veri kaynağı, zaman aralığı ve lisansını yaz. Başka kulüp verisi içeriyorsa dosyayı göndermeden önce maç koordinatlarının kaldığını kontrol et.

## Alternatifler
- **mplsoccer** — Python'da durağan saha grafiği yapacaksan.
- **kloppy** — Farklı takip verilerini ortak biçimde okumak istiyorsan.
- **Profesyonel analiz yazılımı** — Etiketli video, oyuncu bulma ve ekip çalışması gerekiyorsa.
- **TacticalPad** — Hazır antrenman çizimi ve kulüp taktik panosu, takip verisinden önemliyse.
- **StatsBomb 360** — Veri sağlayıcının kapsamlı oyuncu konumu ve olay kaydını satın alacaksan.

## Karar özeti
- ✅ **Kullan:** Elinde takip koordinatları varsa ve takım hareketini anlaşılır tekrarla göstermek istiyorsan.
- ❌ **Kullanma:** Yalnız maç videon varsa veya resmî pas ve topa sahip olma istatistiği gerekiyorsa.
