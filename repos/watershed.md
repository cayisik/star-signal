# Watershed — Python ve GLSL ile üretilmiş 40 saniyelik doğa filmi

**Repo:** https://github.com/Leonxlnx/watershed · **Dil:** Python · **Lisans:** Yok — kod için kullanım izni belirtilmemiş; müzik ayrı Mixkit lisansında

## Ne işe yarar?
Watershed, karlı nehirden gün batımındaki adalara uzanan 40 saniyelik doğa filminin kaynak projesidir. Dağ, su, ağaç ve kuşların bütün kareleri Python, ModernGL ve GLSL ile hesaplanmış. Sekiz çekimli film 4K ve 60 fps indirilebiliyor. Kamera, müzik ritmi, su yüzeyi ve kuş hareketinin nasıl yapıldığını incelemek için ayrıntılı bir örnek.

## Kullanım alanları
- Kodla üretilmiş doğa filmini incelemek.
- Kamera geçişini müzik ritmine bağlamayı öğrenmek.
- GLSL ile su, kar ve ışık çalışmalarını görmek.
- Ajanla yapılmış uzun üretimin düzenini anlamak.

## Avantajlar
- **Bütün geometri kodla:** hazır görüntü, stok video veya doku paketi kullanılmadığı belirtiliyor.
- **Süreç açık:** kamera, ritim ve gölgelendirici ayrı dosyalarda.
- **Kaldığı yerden sürebiliyor:** tamamlanan bölümler önbellekten okunuyor.
- **Bitmiş film karşılaştırma sağlıyor;** Full HD ve 4K indirilebiliyor.

## Dezavantajlar
- **Lisans dosyası yok:** kaynağın herkese açık olması kopyalama veya değiştirme izni vermez; talep açık ([#1](https://github.com/Leonxlnx/watershed/issues/1)).
- **Müzik ayrı koşullara bağlı:** oyun, televizyon ve fiziksel dağıtım Mixkit izninin dışında olabilir.
- **Uzun ve büyük üretim:** 4K çıktı saatler ve onlarca GB çalışma alanı isteyebilir.
- **Kurulum teknik:** Python 3.13, OpenGL 4.5 ve özel ffmpeg özellikleri gerekir.
- **Tek günlük yayın:** 12 Aralık'tan beri değişiklik yok.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **313** · Fork: **42** · Açık issue/PR: **1** · Son commit: [2026-12-12](https://github.com/Leonxlnx/watershed/commit/f1afc12a1aacd85200a0aad4ea0c6aa70ed668bb) · Son sürüm: [v1.0.0](https://github.com/Leonxlnx/watershed/releases/tag/v1.0.0) (2026-12-12) · Son push: 2026-12-12 · Arşiv: hayır · [GitHub](https://github.com/Leonxlnx/watershed)
- Değerlendirme (2026-12-30): **tamamlanmış örnek** — 12 Aralık 2026'da açıldı ve 1.0.0 yayımlandı. Belgeler incelendi, film yeniden üretilmedi.

## Best practices
- **Senaryo:** İzlemek → **Nasıl kullanılır:** Filmi önce Full HD aç, kamera hareketini proje dosyasındaki çekim listesiyle eşleştir.
- **Senaryo:** Teknik öğrenmek → **Nasıl kullanılır:** Kod kopyalamak yerine tek su fikrini kendi başına yeniden yaz ve kaynağı belirt.
- **Senaryo:** Yeniden kullanım → **Nasıl kullanılır:** Kodu ürüne koymadan önce yazardan açık izin al, müziği kendi lisanslı kaydınla değiştir.

## Alternatifler
- **mote** — MIT lisanslı arazi kodunu etkileşimli incelemek istiyorsan.
- **cpp-3d-styles** — Yeniden kullanıma açık kısa film örnekleri arıyorsan.
- **Blender** — Benzer sahneyi elle ve kendi varlıklarınla kuracaksan.

## Karar özeti
- ✅ **Kullan:** Bitmiş filmi izlemek ve üretim fikirlerini öğrenmek istiyorsan.
- ❌ **Kullanma:** Kaynağı izinsiz kopyalayıp ticari projede kullanacaksan veya hızlı, küçük bir şablon arıyorsan.
