# true-story-video — Birincil kaynaklardan kısa belgesel hazırlayan ajan becerisi

**Repo:** https://github.com/EH-bitcoin/true-story-video · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
true-story-video, gerçek bir olayı araştırıp fotoğraf, anlatım ve kurguyla kısa belgesel hazırlayan ajan becerisidir. Sonuç olarak MP4'ün yanında düzenleme paketi de verir. Kaynakları ve görselleri kontrol etmek yine kullanıcının işidir.

## Kullanım alanları
- Tarihî olaydan kısa belgesel hazırlamak.
- Kişi veya şirket hikâyesi anlatmak.
- Kaynakları belli video taslağı çıkarmak.
- Hazır kurguyu video programında sürdürmek.

## Avantajlar
- **Araştırmadan videoya tek akış:** metin, görsel ve kurgu aynı işte hazırlanıyor.
- **Düzenlenebilir teslim:** yalnız MP4 değil, kurgu dosyaları da kalıyor.
- **Kontrol betiği var:** `review_cut.py` kurguyu gözden geçirmeye yardım ediyor.
- **Temel gereksinim az:** Python 3.8+ ve FFmpeg yeterli.

## Dezavantajlar
- **Görsel hakları ayrı:** MIT lisansı internetten bulunan fotoğrafı kullanma izni vermez.
- **Gerçeklik garantisi yok:** ajan yanlış kaynak seçebilir veya iki olayı karıştırabilir.
- **Örnek anlatım Mandarin:** Türkçe ses, vurgu ve altyazı uyumu ayrıca denenmeli.
- **Kişilere zarar verebilir:** gerçek kişi hakkında kanıtsız ifade hukuki sorun doğurur.
- **11 Aralık'tan beri değişiklik yok;** kullandığın ajanla uyumunu kısa videoda sına.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **202** · Fork: **13** · Açık issue/PR: **0** · Son commit: [2026-12-11](https://github.com/EH-bitcoin/true-story-video/commit/80d23ce60f2333afbfe858aa9a474c4d97ee22cb) · Son sürüm: [v1.2.1](https://github.com/EH-bitcoin/true-story-video/releases/tag/v1.2.1) (2026-12-08) · Son push: 2026-12-11 · Arşiv: hayır · [GitHub](https://github.com/EH-bitcoin/true-story-video)
- Değerlendirme (2026-12-30): **durgun** — v1.2.1 yayımlanmış, son değişiklik 11 Aralık 2026'da. Belgeler incelendi, video üretilmedi.

## Best practices
- **Senaryo:** Araştırma → **Nasıl kullanılır:** Her iddiaya iki bağımsız kaynak yaz; bulunamayanı metinden çıkar.
- **Senaryo:** Fotoğraf seçimi → **Nasıl kullanılır:** Kaynak adresi, sahibi ve lisansı için ayrı bir liste tut.
- **Senaryo:** Türkçe anlatım → **Nasıl kullanılır:** Önce 20 saniyelik bölüm üret, özel isimleri dinleyip altyazıyla karşılaştır.

## Alternatifler
- **MotionHarness** — Fotoğraflı belgesel yerine hareketli grafik ağırlıklı video istiyorsan.
- **CapCut** — Metin ve görsellerin hazırsa, kurguyu elle yapacaksan.
- **DaVinci Resolve** — Son renk, ses ve kurgu denetimini kendin yapacaksan.

## Karar özeti
- ✅ **Kullan:** Araştırma ve lisans kontrolünü yapacağın gerçek olaylardan düzenlenebilir kısa belgesel istiyorsan.
- ❌ **Kullanma:** Kaynak kontrolüne zamanın yoksa veya tüm görsellerin hazır lisanslı gelmesini bekliyorsan.
