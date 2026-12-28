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
- **Veri tarihi 2026-12-28:** Yıldız: **312** · Fork: **28** · Açık issue/PR: **1** · Son commit: [2026-12-28](https://github.com/Baylel-Games/susuki/commit/d68c1d9093112b049121bd8db80f5a70a1e65a8d) · Son sürüm: [v0.2.1](https://github.com/Baylel-Games/susuki/releases/tag/v0.2.1) (2026-12-28) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/Baylel-Games/susuki)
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
