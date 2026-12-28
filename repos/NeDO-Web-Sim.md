# NeDO-Web-Sim — WebGPU ile kumaş ve yumuşak cisim simülasyonu

**Repo:** https://github.com/scottstts/NeDO-Web-Sim · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
Önceden eğitilmiş NeDO modelleriyle nesnelerin temas altında nasıl şekil değiştirdiğini hesaplar. Three.js bağlantısı sonucu görünür modele aktarır.

## Kullanım alanları
- Bir karakterin omzuna pelerin oturtmak.
- Sürüklenen bir yüzeyin gerilmesini göstermek.

## Avantajlar
- Çekirdek Three.js gerektirmez.
- Ara adımlarda karakter hareketini hesaplayarak hızlı poz değişimlerini yumuşatabilir.

## Dezavantajlar
- Hedef cihazda WebGPU gerekir.
- Hacimsel esneme için dört yüzlü elemanlardan oluşan bir ağ hazırlamak gerekir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **254** · Fork: **28** · Açık issue/PR: **1** · Son commit: [2026-12-22](https://github.com/scottstts/NeDO-Web-Sim/commit/c212dd2e7b111f5761053e7db6a81b5aaef56c4c) · Son sürüm: yok · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/scottstts/NeDO-Web-Sim)
- Değerlendirme (2026-12-28): Yakın zamanda güncellendi. GitHub sürümü olmadığı için denediğiniz commit’i kaydedin.

## Best practices
- **Senaryo:** Performans → **Nasıl kullanılır:** Önce düşük çözünürlüklü kumaşla kare süresini ölçün.
- **Senaryo:** Temas → **Nasıl kullanılır:** Hızlı kol hareketinde kumaşın modelin içine girip girmediğini kare kare inceleyin.

## Alternatifler
- **Rapier** — katı cisimler için.
- **Blender** — önceden hesaplanan kumaş animasyonu için.

## Karar özeti
- ✅ **Kullan:** WebGPU destekli bir sahnede kumaşın kullanıcıya anında tepki vermesi gerekiyorsa.
- ❌ **Kullanma:** WebGPU olmayan cihazlarda aynı simülasyon zorunluysa.
