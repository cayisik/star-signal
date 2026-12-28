# Hover — Sesli veya yazılı komutlarla masaüstünü yöneten kayan kontrol çubuğu

**Repo:** https://github.com/promptadvisers/hover · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Hover komutu seçtiğiniz modele iletir ve ekrandaki hedefi bulur. Rust katmanı eylemi denetler, ardından uygulama neyin değiştiğini gösterir.

## Kullanım alanları
- Klavye kullanmadan Notlar’ı açmak.
- Etkin pencerenin içeriğini okutmak.
- Uzun bir belgede sesle ilerlemek.

## Avantajlar
- Check Hover izinleri ve model bağlantısını birlikte sınar.
- Ollama ve LM Studio gibi yerel seçenekler sunar.
- Safety modunda ekran okuma isteğini onaydan önce inceleyebilirsiniz.

## Dezavantajlar
- Ana test platformu macOS 14 ve üzeridir.
- Windows yükleyicileri imzasızdır ve metin girişi sınırlıdır.
- Linux önizlemesi Hyprland gerektirir.
- Bulut özellikleri kendi hesabınızı gerektirir ve ek maliyet doğurabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **184** · Fork: **69** · Açık issue/PR: **0** · Son commit: [2026-12-27](https://github.com/promptadvisers/hover/commit/e39af411376a65ddb8f9081ce1bfd93d9dba1163) · Son sürüm: [v0.9.18](https://github.com/promptadvisers/hover/releases/tag/v0.9.18) (2026-12-27) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/promptadvisers/hover)
- Değerlendirme (2026-12-27): aktif. Platformlar arasında özellik farkları sürüyor.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Connections altında Check Hover çalıştırıp metin yanıtını doğrulayın.
- **Senaryo:** Ekran okuma → **Nasıl kullanılır:** Safety modunda Read screen komutundan sonra pencere başlığını kontrol edin.
- **Senaryo:** Ses denemesi → **Nasıl kullanılır:** Önce boş bir belgede yazılı komutu sınayın, sonra sesle tekrarlayın.

## Alternatifler
- **Skyfall** — uyumlu Mac’te modelin yerel çalışması zorunluysa.
- **Voice Control** — Mac’te sabit ses komutları yeterliyse.

## Karar özeti
- ✅ **Kullan:** Mac’te modelini seçip masaüstü komutlarını gözetim altında çalıştırmak istiyorsan.
- ❌ **Kullanma:** Üç işletim sisteminde aynı özellikleri veya imzalı Windows paketini bekliyorsan.
