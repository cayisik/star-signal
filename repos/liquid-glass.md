# liquid-glass — React için ışığı kıran cam efektli denetimler

**Repo:** https://github.com/bilalgursen/liquid-glass · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
WebGL2 ile çizilen düğme, sekme ve kaydırıcılar kullanıcı hareketlerine tepki verir. Örneğin GlassTabs seçilen sekmeye kayan bir mercek çizer.

## Kullanım alanları
- Kaydetme durumunu göstermek.
- Görünüm seçici tasarlamak.
- Bağlantıya cam efekti eklemek.

## Avantajlar
- Kaynak dosyaları doğrudan düzenlenebilir.
- GlassLens mevcut Radix sekmelerine uyarlanabilir.
- Türkçe belgeler bulunur.

## Dezavantajlar
- Kurulum React 19, Tailwind v4 ve @/ takma adını varsayar.
- Bazı bileşenler UI SDK ister.
- WebGL2 kapalıyken görünüm ayrıca sınanmalı.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **8.295** · Fork: **470** · Açık issue/PR: **9** · Son commit: [2026-12-27](https://github.com/bilalgursen/liquid-glass/commit/64e81488d06060c6e5d3a4625a25d8fcf31afc0b) · Son sürüm: yok · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/bilalgursen/liquid-glass)
- Değerlendirme (2026-12-28): Yakın zamanda güncellendi. GitHub sürümü olmadığı için kopyaladığınız commit’i kaydedin.

## Best practices
- **Senaryo:** Okunabilirlik → **Nasıl kullanılır:** Renkli düğmeyi açık ve koyu fotoğraflarda deneyin.
- **Senaryo:** Kaydetme → **Nasıl kullanılır:** GlassActionButton ile başarı durumunu sunucu yanıtına bağlayın.

## Alternatifler
- **Radix UI** — özel görünüm için temel bileşenler.
- **shadcn/ui** — daha geniş form bileşenleri.

## Karar özeti
- ✅ **Kullan:** React arayüzünde birkaç etkileşimi cam efektiyle vurgulamak istiyorsan.
- ❌ **Kullanma:** Vue desteği veya yalnızca CSS ile çizim gerekiyorsa.
