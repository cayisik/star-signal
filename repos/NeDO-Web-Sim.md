# NeDO-Web-Sim — WebGPU ile kumaş ve yumuşak cisim simülasyonu

**Repo:** https://github.com/scottstts/NeDO-Web-Sim · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
NeDO Web Sim, kumaş, yumuşak cisim ve katı cisim hareketini tarayıcıda WebGPU ile hesaplar. Pelerin karakterin omzuna oturabilir, yumuşak nesne sıkışınca biçim değiştirebilir. Çekirdek belirli bir 3B motora bağlı değildir; Three.js ve düz WebGPU örnekleri bulunur. Hesaplarda önceden eğitilmiş NeDO modeli kullanılır.

## Kullanım alanları
- Web sahnesinde etkileşimli kumaş kullanmak.
- Karakterin kıyafetine temas hareketi eklemek.
- Yumuşak oyuncak veya yastık benzetimi yapmak.
- WebGPU fizik yöntemlerini araştırmak.

## Avantajlar
- **Kumaş ve yumuşak cisim birlikte;** hareketli karakter de çarpışmaya katılabiliyor.
- **Bağımsız çekirdek:** Three.js veya makine öğrenmesi kitaplığı şart değil.
- **Yaygın WebGPU sınırına göre yazılmış:** özel yüksek depolama yuvası istemiyor.
- **Apache 2.0 lisansı** ve doğrudan kullanılabilir örnekler var.

## Dezavantajlar
- **Quest 3'te ciddi hata açık:** varsayılan fp32 kipinde kumaş kontrolden çıkabiliyor; bildirime göre f16 yolu çalışıyor ([#27](https://github.com/scottstts/NeDO-Web-Sim/issues/27)).
- **WebGPU gerekir;** WebGL yalnız çizim tarafında kullanılabiliyor, fizik motorunun yerine geçmiyor.
- **Hacimli cisim özel ağ ister:** tetrahedral model hazırlamak gerekir.
- **Belge çok teknik ve uzun:** küçük efekt için fazla ayar içeriyor.
- **Gerçekçi görünüm üretim ölçüsü değildir;** kumaş dayanımı veya mühendislik kararı vermez.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **260** · Fork: **28** · Açık issue/PR: **1** · Son commit: [2026-12-22](https://github.com/scottstts/NeDO-Web-Sim/commit/c212dd2e7b111f5761053e7db6a81b5aaef56c4c) · Son sürüm: yok · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/scottstts/NeDO-Web-Sim)
- Değerlendirme (2026-12-30): **aktif araştırma kitaplığı** — 7 Aralık 2026'da açıldı, son değişiklik 22 Aralık, sürüm yok. Belgeler ve kayıt incelendi, benzetim çalıştırılmadı.

## Best practices
- **Senaryo:** İlk sahne → **Nasıl kullanılır:** Düşük noktalı tek kumaşla başla, sabit zaman adımı ve basit küre çarpışması kullan.
- **Senaryo:** Kıyafet → **Nasıl kullanılır:** Kolu hızlı oynat, kumaşın gövdeye girdiği kareleri ve zemin temasını kontrol et.
- **Senaryo:** Quest 3 → **Nasıl kullanılır:** fp32'yi yayına alma; f16 ile aynı sahneyi cihazda uzun süre dene.

## Alternatifler
- **Rapier** — Yalnız kutu, araç ve katı cisim fiziği gerekiyorsa.
- **Physika** — Hareketi Blender'da önceden hesaplayacaksan.
- **Önceden hazırlanmış animasyon** — Kumaş kullanıcıya tepki vermeyecekse.

## Karar özeti
- ✅ **Kullan:** Masaüstü WebGPU sahnesinde gerçek zamanlı kumaş veya yumuşak cisim araştırıyorsan.
- ❌ **Kullanma:** Quest'te kararlı fp32, WebGPU'suz cihaz veya mühendislik doğruluğu gerekiyorsa.
