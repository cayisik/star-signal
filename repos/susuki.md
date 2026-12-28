# susuki — Piksel çizimlerini katmanlardan oluşturan Rust oyun motoru

**Repo:** https://github.com/Baylel-Games/susuki · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Susuki düz çizimleri yüksekliklerine göre üst üste koyar. Kamera döndüğünde nesnenin farklı yüzleri görünür. Aynı oyun masaüstünde ve WebGPU destekli tarayıcıda çalışabilir.

## Kullanım alanları
- Dönen araç çizmek
- Orman sahnesi kurmak
- Tarayıcı demosu hazırlamak
- Görsel regresyon testi yapmak

## Avantajlar
- Tam sayı ölçekleme pikselleri korur
- Dekor katmanları paylaşılabilir
- Sahneler metinle düzenlenir
- Penceresiz görüntü alınabilir

## Dezavantajlar
- Tarayıcı WebGPU ister
- Görsel editör yok
- Her nesneyi dilimlere ayırmak emek ister
- Yoğun sahnelerde GPU maliyeti ölçülmeli

## Repo sağlığı
- Son commit: [2026-12-24](https://github.com/Baylel-Games/susuki/commit/4b40e352591ca3d91838be70042d02cac02f7b17) · Yıldız: **308** · Fork: 27 · Açık issue/PR: 1 · Son sürüm: [v0.2.0](https://github.com/Baylel-Games/susuki/releases/tag/v0.2.0) (2026-12-24)
- Değerlendirme (2026-12-28): Aktif, v0.2.0 erken bir sürüm.

## Best practices
- **Senaryo:** Araç → **Nasıl kullanılır:** Dört açıdan silueti kontrol edin.
- **Senaryo:** Orman → **Nasıl kullanılır:** Aynı ağaç katmanlarını paylaşın.
- **Senaryo:** Test → **Nasıl kullanılır:** Sabit kamerayla önce ve sonra karelerini karşılaştırın.

## Alternatifler
- Godot — görsel sahne düzenleme için
- Bevy — genel amaçlı Rust oyunları için

## Karar özeti
- ✅ **Kullan:** Piksel dünyasını kodla kurup otomatik test etmek istiyorsanız.
- ❌ **Kullanma:** Ekibiniz sürükle bırak editörüne ihtiyaç duyuyorsa.
