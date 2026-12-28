# OpenUltron — Windows ve Android için sesli asistan ve ekran kontrolü

**Repo:** https://github.com/codeWithNitish01/OpenUltron · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
OpenUltron sesli soruları yanıtlar. Pilot modunda bilgisayarda fareyi, telefonda dokunmatik arayüzü kullanarak hesap makinesine işlem girebilir.

## Kullanım alanları
- Eller doluyken hatırlatıcı oluşturmak.
- Bir uygulamada sesle gezinmeyi denemek.

## Avantajlar
- Windows’ta Ollama, Android’de Gemma ile yerel çalışma seçeneği var.
- Pilot hassas adımlarda onay isteyebilir.

## Dezavantajlar
- Ekran kontrolü yanlış düğmeye basabilir.
- Bulut modeli seçilirse çevrimdışı ses tanıma tek başına gizlilik sağlamaz.

## Repo sağlığı
- Son commit: [2026-12-27](https://github.com/codeWithNitish01/OpenUltron/commit/f12c11e88ab3e01795600067a89ef9bc11c7724f) · Yıldız: **5389** · Fork: 847 · Açık issue/PR: 147 · Son sürüm: [android-v1.0.7-test](https://github.com/codeWithNitish01/OpenUltron/releases/tag/android-v1.0.7-test) (2026-12-26)
- Değerlendirme (2026-12-28): Aktif. Android 1.0.7 bir test sürümü.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Hesap makinesinde 12 ile 30’u toplatıp sonucu kontrol edin.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Yerel modeli kurduktan sonra bağlantıyı kesip aynı soruyu tekrarlayın.

## Alternatifler
- **Windows Voice Access** — masaüstü komutları için.
- **Android Voice Access** — telefonda sesli gezinme için.

## Karar özeti
- ✅ **Kullan:** Ekrandaki işlemleri izleyerek sesli kontrolü denemek istiyorsan.
- ❌ **Kullanma:** Kritik işlemleri gözetimsiz yaptırman gerekiyorsa.
