# pitch-replay — Futbol takip verilerinden etkileşimli maç tekrarı

**Repo:** https://github.com/Sujar-Henry/pitch-replay · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Oyuncu ve top koordinatlarını saha üzerinde hareketli noktalarla gösterir. Koşu izleri ve takım şekli, topun uzağındaki hareketleri de görünür kılar.

## Kullanım alanları
- Pres sırasında hatlar arasındaki boşluğu incelemek.
- Antrenman toplantısı için 1080p MP4 hazırlamak.

## Avantajlar
- Takip verisi hazırsa GPU veya maç videosu gerekmez.
- Pencere ve video aynı çizim kodunu kullanır.

## Dezavantajlar
- Topa en yakın oyuncu her zaman topu kontrol etmez.
- Topun el değiştirmesinden hesaplanan pas sayısı yaklaşık bir değerdir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **511** · Fork: **91** · Açık issue/PR: **5** · Son commit: [2026-12-15](https://github.com/Sujar-Henry/pitch-replay/commit/ad04c016ee34b46ac389d6dbb6d4b2e926fe9077) · Son sürüm: yok · Son push: 2026-12-15 · Arşiv: hayır · [GitHub](https://github.com/Sujar-Henry/pitch-replay)
- Değerlendirme (2026-12-28): Henüz sürüm yok. Sentetik demo tekrarlanabilir bir başlangıç sunuyor.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Sentetik pozisyonları görmek için `demo --offline` kullanın.
- **Senaryo:** Pas analizi → **Nasıl kullanılır:** On saniyelik bir kesitte pasları elle sayıp ekranla karşılaştırın.

## Alternatifler
- **mplsoccer** — statik saha grafikleri için.
- **kloppy** — farklı sağlayıcılardan veri okumak için.

## Karar özeti
- ✅ **Kullan:** Elindeki koordinatlardan takım hareketini anlatmak istiyorsan.
- ❌ **Kullanma:** Doğrulanmış maç istatistikleri gerekiyorsa.
