# Plinth — Yerel dil modelinin bilgisayara sığıp sığmayacağını indirmeden tahmin eder

**Repo:** https://github.com/sc117-labs/plinth · **Dil:** Rust · **Lisans:** Apache-2.0

## Ne işe yarar?
Plinth model dosyasının başlığını okur, gereksinimleri ekran kartı belleği, RAM ve boş disk alanıyla karşılaştırır. Seçtiğiniz modeli indirip yerel bir API üzerinden sunar.

## Kullanım alanları
- Aynı modelin farklı sıkıştırma düzeylerini karşılaştırmak.
- Cline ve Open WebUI ile aynı yerel modeli kullanmak.

## Avantajlar
- Model değişince istemci adresi sabit kalır. OpenAI ve Anthropic biçimlerini destekler.
- Motor güncellemesini önce sınar ve eski sürüme dönüş sağlar.

## Dezavantajlar
- Windows ve Linux ile sınırlı.
- Bellek ve hız tahminleri iş yükünüze göre değişebilir. Motor dönüşümü için ek disk gerekebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **248** · Fork: **9** · Açık issue/PR: **38** · Son commit: [2026-12-28](https://github.com/sc117-labs/plinth/commit/d7a4ae62e2d790112cb0335de1fe8f6d01325206) · Son sürüm: [v0.2.4](https://github.com/sc117-labs/plinth/releases/tag/v0.2.4) (2026-12-28) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/sc117-labs/plinth)
- Değerlendirme (2026-12-28): Aktif bir 0.2 serisi. Motor uyumunu kendi kartınızda sınayın.

## Best practices
- **Senaryo:** Model seçimi → **Nasıl kullanılır:** En uzun belgenizle bellek tüketimini ölçün.
- **Senaryo:** Motor değişimi → **Nasıl kullanılır:** Aynı istemi iki motorda deneyip ilk yanıt süresini karşılaştırın.

## Alternatifler
- **LM Studio** — masaüstünde model denemek için.
- **llama.cpp** — sunucu ayarlarını doğrudan yönetmek için.

## Karar özeti
- ✅ **Kullan:** Büyük bir indirmeden önce seçenekleri daraltmak istiyorsanız.
- ❌ **Kullanma:** macOS desteği veya kesin hız garantisi gerekiyorsa.
