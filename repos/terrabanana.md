# terrabanana — renkli eskizlerden üç boyutlu arazi üretimi

**Repo:** https://github.com/xikhar/terrabanana · **Dil:** JavaScript · **Lisans:** Belirtilmemiş — depoda ana lisans dosyası yok

## Ne işe yarar?
Terrabanana, renkle çizdiğin haritadan 3B arazi taslağı çıkaran tarayıcı uygulamasıdır. Beyazı kar, griyi kaya, maviyi su gibi kullanırsın. fal üzerinden uydu görünümü, derinlik, yüzey yönü ve su haritası üretilir; tarayıcı bunları yükseklik ve erozyonla birleştirir. Dört hazır arazi API anahtarı olmadan açılır.

## Kullanım alanları
- Oyun adası veya bölüm fikri hazırlamak.
- Farklı dağ ve kıyı düzenlerini denemek.
- Yükseklik haritasını oyun motoruna taşımak.
- Erozyonun taslakta etkisini görmek.

## Avantajlar
- **Boyayarak başlanır:** karmaşık arazi ayarı bilmek gerekmiyor.
- **Hazır örnekler anahtarsız** açılıyor.
- **Kullanışlı çıktı:** GLB, 16 bit yükseklik ve malzeme maskeleri alınabiliyor.
- **Projeler tarayıcıda saklanıyor;** ayrı uygulama sunucusu yok.

## Dezavantajlar
- **Lisans belirtilmemiş:** kaynağı kopyalama ve ticari kullanım iznini varsayma.
- **Yeni arazi dört dış çağrı yapar;** fal anahtarı ve ücret gerekir, çizim fal'a gider.
- **Gerçek harita değildir:** yükseklik ve nehirler yapay tahmindir.
- **Tarayıcı verisi silinirse proje kaybolabilir;** çıktıyı düzenli dışa aktar.
- **Bakım tek günlük:** 10 Aralık'tan beri değişmemiş ve sürüm yok.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **208** · Fork: **20** · Açık issue/PR: **1** · Son commit: [2026-12-10](https://github.com/xikhar/terrabanana/commit/baceade1312bd01b35d8603d64c758dc02891444) · Son sürüm: yok · Son push: 2026-12-10 · Arşiv: hayır · [GitHub](https://github.com/xikhar/terrabanana)
- Değerlendirme (2026-12-30): **durgun demo** — 10 Aralık 2026'da açıldı ve aynı gün son kez değişti. Belgeler incelendi, yeni arazi üretilmedi.

## Best practices
- **Senaryo:** Ücretsiz bakış → **Nasıl kullanılır:** Önce dört örnekte GLB ve yükseklik çıktısını hedef programda aç.
- **Senaryo:** Kendi haritan → **Nasıl kullanılır:** Geniş renk alanları kullan, denizi ve ana dağları netleştirmeden küçük ayrıntı çizme.
- **Senaryo:** Oyun aktarımı → **Nasıl kullanılır:** Karakter boyuyla ölçeği ayarla, su çizgisi ve yürünebilir eğimi motorda düzelt.

## Alternatifler
- **Gaea** — Kurallı ve ayrıntılı oyun arazisi hazırlayacaksan.
- **mote** — Büyük prosedürel gezegen kodunu inceleyeceksen.
- **QGIS** — Gerçek yükseklik ve coğrafi veri kullanacaksan.

## Karar özeti
- ✅ **Kullan:** Oyun arazisi fikrini renkli krokiden hızlıca denemek ve kaynak lisansını ayrıca netleştirmek istiyorsan.
- ❌ **Kullanma:** Gerçek rakım, yerel üretim, ücretsiz sınırsız deneme veya açık ticari lisans gerekiyorsa.
