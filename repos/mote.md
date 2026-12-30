# mote — Yoğunluk alanından WebGPU ile gezegen arazisi üreten motor

**Repo:** https://github.com/3merillon/mote · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
mote, tarayıcıda Dünya boyutunda bir gezegen çizen deneysel WebGPU motorudur. Uzaydan yere inebilir, kayaların yanından geçebilir ve 138 kilometre yüksekliğindeki taş ağaçta yürüyebilirsin. Arazi hazır fotoğraf veya üçgen modelden değil, hareket ettikçe ekran kartının ürettiği küçük renkli noktalardan oluşur. Kaya türlerini ve ışığı değiştirebilirsin.

## Kullanım alanları
- Büyük ölçekli prosedürel arazi tekniğini incelemek.
- WebGPU ve WGSL öğrenmek.
- Tarayıcı ekran kartını gerçek bir yükle sınamak.
- Bilim kurgu gezegeni için görsel fikir üretmek.

## Avantajlar
- **Yörüngeden çakıla tek dünya:** farklı ölçeklerde kesintisiz gezilebiliyor.
- **Tutarlı yüzey:** yürüme, gölge ve görünüm aynı alanı kullanıyor.
- **Değiştirilebilir:** kaya özellikleri tarayıcı konsolundan denenebiliyor.
- **Ölçüm aracı var:** aynı rota üzerinde kare süresi alınabiliyor; lisans MIT.

## Dezavantajlar
- **Güçlü masaüstü ister:** yalnız uyumlu Chrome veya Edge 157+; telefon, Safari ve Firefox desteklenmiyor.
- **Yaklaşık 4,18 GB ekran belleği kullanıyor;** ilk açılışta gölgelendirici derlemesi beklenir.
- **Hazır oyun motoru değil:** fizik, içerik düzenleme ve dağıtım araçları sınırlı.
- **Ana sürümde okyanus, orman ve bulut yok;** topluluk dalında deneniyor.
- **Hız tek örnekten:** RTX 3080'de 6,79 ms ortanca değer başka kartlara genellenemez.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **470** · Fork: **52** · Açık issue/PR: **0** · Son commit: [2026-12-29](https://github.com/3merillon/mote/commit/c1b024094695a64382b2f29a1a66534f7f07f42d) · Son sürüm: yok · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/3merillon/mote)
- Değerlendirme (2026-12-30): **genç** — 19 Aralık 2026'da açıldı, son değişiklik 29 Aralık. Belgeler incelendi, motor bilgisayarda çalıştırılmadı.

## Best practices
- **Senaryo:** Uyumluluk → **Nasıl kullanılır:** Önce canlı sayfayı aç; hata olursa çalışma grubu belleğinin 25 KB desteğini kontrol et.
- **Senaryo:** Hız → **Nasıl kullanılır:** Aynı pencere boyutunda hazır ölçümü üç kez çalıştır, sekmeyi açık tut.
- **Senaryo:** Bellek azsa → **Nasıl kullanılır:** `?room=1` ile arazi payını düşür ve görüntüde eksik bölge olup olmadığına bak.

## Alternatifler
- **CesiumJS** — Gerçek dünya haritası ve koordinat gerekiyorsa.
- **Three.js** — Farklı cihazlarda çalışan genel 3B sahne istiyorsan.
- **terrabanana** — Renkli eskizden arazi fikri çıkarmak yetiyorsa.

## Karar özeti
- ✅ **Kullan:** Güçlü masaüstünde yeni nesil arazi çizimini öğrenmek veya göstermek istiyorsan.
- ❌ **Kullanma:** Mobil ziyaretçiler, gerçek coğrafya veya hazır oyun geliştirme araçları gerekiyorsa.
