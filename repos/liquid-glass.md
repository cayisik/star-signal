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
- Son commit: [2026-12-25](https://github.com/bilalgursen/liquid-glass/commit/2107a389cc0afecacc98e94c3ebb935123eea4d9) · Yıldız: **8233** · Fork: 465 · Açık issue/PR: 12 · Son sürüm: yok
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
