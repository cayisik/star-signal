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
- Son commit: [2026-12-27](https://github.com/sc117-labs/plinth/commit/2f19d79eca17af3ed2adffccd5f8def3a7af3b6a) · Yıldız: **242** · Fork: 9 · Açık issue/PR: 35 · Son sürüm: [v0.2.3](https://github.com/sc117-labs/plinth/releases/tag/v0.2.3) (2026-12-25)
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
