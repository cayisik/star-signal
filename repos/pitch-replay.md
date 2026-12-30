# pitch-replay — Futbol takip verilerinden etkileşimli maç tekrarı

**Repo:** https://github.com/Sujar-Henry/pitch-replay · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
pitch-replay, futbol takip verisini saha üzerinde oynatılan bir tekrara çevirir. Oyuncu ve topu noktalarla gösterir; iz, ısı haritası, takım şekli, savunma hattı, hız ve yaklaşık topa sahip olma bilgisi ekler. Aynı görüntüyü 1080p MP4 olarak alabilirsin. Maç videosunu kendisi analiz etmez; hazır koordinatlarla çalışır.

## Kullanım alanları
- Antrenmanda takım boyunu ve boşlukları göstermek.
- Açık Metrica veya SkillCorner verisini incelemek.
- Bir oyuncunun koşu ve hızını izlemek.
- Taktik anlatımı için kısa video hazırlamak.

## Avantajlar
- **Hafif:** ekran kartı, eğitilmiş model veya maç görüntüsü gerekmiyor.
- **Çevrimdışı örnek:** `demo --offline` ile veri aramadan başlanabiliyor.
- **Görülen ve tahmin edilen ayrılıyor:** gözlenmeyen konumlar soluk halkayla çiziliyor.
- **Pencere ve video aynı:** dışa aktarımda farklı grafik oluşmuyor; lisans MIT.

## Dezavantajlar
- **Pas sayısı gerçek pas verisi değil:** aynı takımda topun en yakın oyuncusu değişince pas sayılıyor.
- **Videodan oyuncu bulmaz:** koordinatları başka sistemden getirmen gerekir.
- **Oyuncu adı her veride görünmez;** forma numarası ve ad desteği için istek açık (#3).
- **Kapanmadan sonra sıçrama olabilir:** takip temizleme düzeltmesi PR #2'de bekliyor.
- **Veri koşulları ayrı:** açık veri veya kulüp kaydını yayımlama iznini kontrol etmelisin.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **525** · Fork: **92** · Açık issue/PR: **5** · Son commit: [2026-12-15](https://github.com/Sujar-Henry/pitch-replay/commit/ad04c016ee34b46ac389d6dbb6d4b2e926fe9077) · Son sürüm: yok · Son push: 2026-12-15 · Arşiv: hayır · [GitHub](https://github.com/Sujar-Henry/pitch-replay)
- Değerlendirme (2026-12-30): **aktif değil, kullanılabilir** — 8 Aralık 2026'da açıldı, son değişiklik 15 Aralık. Futsal desteği katkı olarak bekliyor. Belgeler incelendi, demo çalıştırılmadı.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Çevrimdışı demoyu aç, sonra `stats` çıktısındaki pasları elle say.
- **Senaryo:** Toplantı → **Nasıl kullanılır:** On saniyelik tek anı seç; yalnız iz ve takım şeklini aç, bütün göstergeleri aynı anda kullanma.
- **Senaryo:** Kendi verin → **Nasıl kullanılır:** Metre, saha yönü ve kare hızını kontrol et; ilk on saniyede top ve oyuncu konumunu görüntüyle eşleştir.

## Alternatifler
- **mplsoccer** — Python'da durağan saha grafiği yapacaksan.
- **kloppy** — Farklı takip verilerini ortak biçimde okumak istiyorsan.
- **Profesyonel analiz yazılımı** — Etiketli video, oyuncu bulma ve ekip çalışması gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** Elinde takip koordinatları varsa ve takım hareketini anlaşılır tekrarla göstermek istiyorsan.
- ❌ **Kullanma:** Yalnız maç videon varsa veya resmî pas ve topa sahip olma istatistiği gerekiyorsa.
