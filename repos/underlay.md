# underlay — Apple Silicon Mac’te tam ekran Linux sanal makinesi

**Repo:** https://github.com/seg6/underlay · **Dil:** Swift · **Lisans:** GPL-3.0

## Ne işe yarar?
Arch, Fedora, Ubuntu veya Debian masaüstünü sanal makinede açar. macOS arka planda çalışırken klavye kısayoluyla iki sistem arasında geçebilirsiniz.

## Kullanım alanları
- Wayland arayüzünü yüksek çözünürlükte denemek.
- Linux geliştirme ortamını Mac’ten ayrı tutmak.

## Avantajlar
- Kurulum sırasında Linux konsolu görünür.
- Kamera paylaşımı makine bazında açılır.

## Dezavantajlar
- Apple Silicon ve macOS 26 veya sonrası gerekir.
- İlk kurulum masaüstüne göre 1–3 GB indirir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **201** · Fork: **21** · Açık issue/PR: **2** · Son commit: [2026-12-27](https://github.com/seg6/underlay/commit/90ab706a1745c965b14ae6d34f76484a02ab0418) · Son sürüm: [v0.4.3](https://github.com/seg6/underlay/releases/tag/v0.4.3) (2026-12-27) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/seg6/underlay)
- Değerlendirme (2026-12-28): Güncel 0.4 serisinde çevre birimi desteğini kendi donanımınızda sınayın.

## Best practices
- **Senaryo:** Geçiş → **Nasıl kullanılır:** Tam ekran çalışmadan önce Control–Option–Command–H kısayolunu prova edin.
- **Senaryo:** İzinler → **Nasıl kullanılır:** Önce makineyi oluşturun, yalnızca gereken aygıtları paylaşın.

## Alternatifler
- **UTM** — farklı işlemci mimarilerini taklit etmek için.
- **Asahi Linux** — uyumlu Mac’lerde doğrudan donanımda Linux için.

## Karar özeti
- ✅ **Kullan:** Mac uygulamalarına hızlı dönebileceğin bir Linux masaüstü istiyorsan.
- ❌ **Kullanma:** Linux’un doğrudan donanımda açılması gerekiyorsa.
