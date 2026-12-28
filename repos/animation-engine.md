# animation-engine — seslendirmedeki kelimelere göre 3B kamera hareketi planlayan ajan becerisi

**Repo:** https://github.com/nocodehack/animation-engine · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
Claude Code veya Codex, hikâyeyi sekiz bölüme ayırıp kamera hareketlerini konuşmaya göre planlar. Python ve ModernGL ile önce en zor çekimi üretir.

## Kullanım alanları
- Dikey kısa video
- Sesli olay canlandırması
- Kesintisiz takip çekimi
- Kamera zamanlama deneyi

## Avantajlar
- Kelime zamanlarını kullanır.
- Kendi kaydınızı kabul eder.
- Blender gerektirmez.
- Kurulum kontrolü ile deneme çekimi ayrıdır.

## Dezavantajlar
- Python 3.10+ gerekir.
- GPU OpenGL 3.3 desteklemeli.
- Ekip yalnızca Windows’ta test etmiş.
- Kendi kaydınız için kelime zamanlarını sağlamalısınız.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **305** · Fork: **62** · Açık issue/PR: **1** · Son commit: [2026-12-17](https://github.com/nocodehack/animation-engine/commit/6f317821e63c1afcaac873d3973aebe5cab3b87d) · Son sürüm: yok · Son push: 2026-12-17 · Arşiv: hayır · [GitHub](https://github.com/nocodehack/animation-engine)
- Değerlendirme (2026-12-28): Yakın zamanda güncellenmiş. Paketlenmiş sürüm bulunmuyor.

## Best practices
- **Senaryo:** Takip çekimi → **Nasıl kullanılır:** En hızlı dönüşte öznenin kadrajda kaldığını kontrol edin.
- **Senaryo:** Anlatım → **Nasıl kullanılır:** Kamera planından önce ses kaydını kesinleştirin.
- **Senaryo:** Yeni bilgisayar → **Nasıl kullanılır:** Tam videodan önce doctor ve kısa testi ayrı ayrı çalıştırın.

## Alternatifler
- **Blender** — elle poz ve kamera düzenlemek için.
- **Remotion** — React tabanlı grafikler için.

## Karar özeti
- ✅ **Kullan:** Anlatıma bağlı kısa 3B sahneleri kodla üretmek istiyorsanız.
- ❌ **Kullanma:** Görsel zaman çizelgesinde elle kurgu gerekiyorsa.
