# NeDO-Web-Sim — WebGPU ile kumaş ve yumuşak cisim simülasyonu

**Repo:** https://github.com/scottstts/NeDO-Web-Sim · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
NeDO Web Sim, kumaş, yumuşak cisim ve katı cisim hareketini tarayıcıda WebGPU ile hesaplar. Pelerin karakterin omzuna oturabilir, yumuşak nesne sıkışınca biçim değiştirebilir. Çekirdek belirli bir 3B motora bağlı değildir; Three.js ve düz WebGPU örnekleri bulunur. Hesaplarda önceden eğitilmiş NeDO modeli kullanılır.

Kumaş küçük noktalar ve bunları bağlayan üçgenler olarak düşünülebilir. Her karede noktanın nereye gideceği, kumaşın ne kadar uzayacağı ve başka yüzeyin içine girip girmeyeceği hesaplanır. Sıradan yöntem bu sorunu birçok küçük tekrar ile çözer. NeDO ise önceden eğitilmiş bir ağdan gelen adımı kullanarak daha iyi başlangıç yönü bulmayı hedefler.

Araç yalnız serbest bez değildir. Hareketli karakterin yüzeyi de dar kemer veya giysi altında esneyebilir. Hacimli yastık için iç bölümü de küçük dört yüzlülere ayırmak gerekir. Hazırladığın görünür model bu iç ağı kendiliğinden taşımaz.

## Kullanım alanları
- Web sahnesinde etkileşimli kumaş kullanmak.
- Karakterin kıyafetine temas hareketi eklemek.
- Yumuşak oyuncak veya yastık benzetimi yapmak.
- WebGPU fizik yöntemlerini araştırmak.
- Çevrimiçi mağazada giysinin kısa hareketini etkileşimli göstermek.
- Oyunda kapıdan geçen bayrağı karaktere tepki verecek biçimde kullanmak.
- Klasik kumaş çözümüyle öğrenilmiş yöntemin farkını incelemek.

## Avantajlar
- **Kumaş ve yumuşak cisim birlikte;** hareketli karakter de çarpışmaya katılabiliyor.
- **Bağımsız çekirdek:** Three.js veya makine öğrenmesi kitaplığı şart değil.
- **Yaygın WebGPU sınırına göre yazılmış:** özel yüksek depolama yuvası istemiyor.
- **Apache 2.0 lisansı** ve doğrudan kullanılabilir örnekler var.
- **Çizim motorunu sen seçersin:** çekirdek Three.js veya sayfa öğelerini tanımıyor. Kendi WebGPU çizim kodun varsa fizik bölümünü ayrı kullanabilirsin.
- **Bozulmaya karşı ek denetimler var:** hatalı sayı, içe dönmüş hacim ve aşırı uzama için ayrı korumalar yazılmış; güzel örnek dışında sınır durumlar da düşünülmüş.
- **Uyuyan nesne işi azaltabiliyor:** ayrı duran ve hareket etmeyen parçaların bir bölümünü atlayarak gereksiz çarpışma hesabını düşürmeyi amaçlıyor.
- **Farklı görüntü yolları mümkün:** fizik WebGPU'da kalırken sonuç Three.js'in WebGL çizicisine de aktarılabiliyor.

## Dezavantajlar
- **Quest 3'te ciddi hata açık:** varsayılan fp32 kipinde kumaş kontrolden çıkabiliyor; bildirime göre f16 yolu çalışıyor ([#27](https://github.com/scottstts/NeDO-Web-Sim/issues/27)).
- **WebGPU gerekir;** WebGL yalnız çizim tarafında kullanılabiliyor, fizik motorunun yerine geçmiyor.
- **Hacimli cisim özel ağ ister:** tetrahedral model hazırlamak gerekir.
- **Belge çok teknik ve uzun:** küçük efekt için fazla ayar içeriyor.
- **Gerçekçi görünüm üretim ölçüsü değildir;** kumaş dayanımı veya mühendislik kararı vermez.
- **Çok sayıda ayar seçimi zorlaştırır:** sertlik, sönüm, kalınlık, zaman adımı ve çarpışma birlikte değişir. Tek değerin adını bilmek doğal kumaş üretmeye yetmez.
- **Eğitilmiş yöntem her durumda daha iyi değildir:** küçük tek perde için basit yay çözümü daha hızlı ve anlaşılır olabilir.
- **Sürücü farkı görünümü bozabilir:** Quest kaydı, aynı kodun farklı ekran kartında başka sonuç verebildiğini gösteriyor. Masaüstü kontrolü yeterli değildir.
- **Paket sürümü yayımlanmamış:** projede kullandığın commit'i sabitlemezsen sonraki ayar veya dosya yolu işini bozabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **260** · Fork: **28** · Açık issue/PR: **1** · Son commit: [2026-12-22](https://github.com/scottstts/NeDO-Web-Sim/commit/c212dd2e7b111f5761053e7db6a81b5aaef56c4c) · Son sürüm: yok · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/scottstts/NeDO-Web-Sim)
- Değerlendirme (2026-12-30): **aktif araştırma kitaplığı** — 7 Aralık 2026'da açıldı, son değişiklik 22 Aralık, sürüm yok. Belgeler ve kayıt incelendi, benzetim çalıştırılmadı.

## Best practices
- **Senaryo:** İlk sahne → **Nasıl kullanılır:** Düşük noktalı tek kumaşla başla, sabit zaman adımı ve basit küre çarpışması kullan.
- **Senaryo:** Kıyafet → **Nasıl kullanılır:** Kolu hızlı oynat, kumaşın gövdeye girdiği kareleri ve zemin temasını kontrol et.
- **Senaryo:** Quest 3 → **Nasıl kullanılır:** fp32'yi yayına alma; f16 ile aynı sahneyi cihazda uzun süre dene.
- **Senaryo:** Ölçü birimi → **Nasıl kullanılır:** Karakteri metre cinsinden getir ve yer çekimini doğrula. Santimetreyi metre sayarsan kumaş çok hafif veya aşırı sert görünür.
- **Senaryo:** Basit karşılaştırma → **Nasıl kullanılır:** Aynı mendili düşük, orta ve yüksek noktayla çalıştır. Gözle fark kalmadığı noktadan sonra yoğunluğu artırma.
- **Senaryo:** Çarpışma → **Nasıl kullanılır:** Önce tek küre, sonra gövde, en son kol ekle. Kumaşın geçtiği ilk aşama, hangi yüzeyin sorun yarattığını daha hızlı gösterir.
- **Senaryo:** Zorlu hareket → **Nasıl kullanılır:** Işınlanma, çok hızlı dönüş ve sekmenin arka plana gitmesini ayrı dene. Geri dönünce çözümü sıfırlayıp sıfırlamayacağını önceden seç.
- **Senaryo:** Cihaz listesi → **Nasıl kullanılır:** En az iki ekran kartı ailesi ve hedef telefonda beş dakika çalıştır. NaN uyarısı veya aşırı ısı görülürse sabit animasyona dön.
- **Senaryo:** Teslim → **Nasıl kullanılır:** Ağ dosyaları, WGSL, kütüphane commit'i ve ayarları birlikte paketle. Kullanıcıya WebGPU yoksa boş canvas yerine video göster.

## Alternatifler
- **Rapier** — Yalnız kutu, araç ve katı cisim fiziği gerekiyorsa.
- **Physika** — Hareketi Blender'da önceden hesaplayacaksan.
- **Önceden hazırlanmış animasyon** — Kumaş kullanıcıya tepki vermeyecekse.
- **ammo.js** — Daha eski ve yaygın tarayıcı fizik çözümüyle basit yumuşak cisim gerekiyorsa.
- **Cannon-es** — Kumaş olmadan küçük Three.js oyununa hafif çarpışma eklemek yeterliyse.

## Karar özeti
- ✅ **Kullan:** Masaüstü WebGPU sahnesinde gerçek zamanlı kumaş veya yumuşak cisim araştırıyorsan.
- ❌ **Kullanma:** Quest'te kararlı fp32, WebGPU'suz cihaz veya mühendislik doğruluğu gerekiyorsa.
