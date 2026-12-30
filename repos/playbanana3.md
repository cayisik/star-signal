# playbanana3 — fotoğraf ve derinlik haritasından tarayıcıda 3B sahne

**Repo:** https://github.com/xikhar/playbanana3 · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
playbanana3, tek fotoğrafı derinlik haritasıyla birleştirip tarayıcıda gezilebilen bir 3B sahneye çevirir. Kamerayı oynatabilir, ışığı değiştirebilir, sahneye top veya boya atabilir ve GLB dosyası alabilirsin. Derinliği kendisi üretmez; Nano Banana 3 gibi bir modelden önceden alman gerekir. Görüntüleme sırasında sunucu veya yapay zekâ çağrısı yoktur.

## Kullanım alanları
- Oda fotoğrafında ışık yönünü denemek.
- Tek görselden kısa kamera hareketi hazırlamak.
- Blender için kaba bir GLB başlangıcı almak.
- Derinlik ve normal haritalarının işini öğretmek.

## Avantajlar
- **Hemen denenir:** canlı demo ve 12 örnek sahne var.
- **Görüntüleme yerel:** harita hazırsa fotoğraf tekrar sunucuya gitmez.
- **Etkileşimli ışık:** güneş, el feneri ve sekiz renkli ışık kullanılabiliyor.
- **Eksik yüzeyi azaltabilir:** ayrı arka plan ve derinliği verilince boşlukların bir kısmını doldurur; lisans MIT.

## Dezavantajlar
- **Fotoğraf tek başına yetmez:** renk ve derinlik haritası zorunlu, normal haritası yararlı.
- **Arka taraf yoktur:** kamera fazla dönünce kenarlar yırtılır.
- **Gerçek ölçü sayma:** modelin derinliği hatalı olabilir.
- **Geniş manzara zayıf:** oda ve koridor daha iyi sonuç veriyor.
- **Bakım yok:** 9 Aralık'tan beri değişmemiş; örnek haritaları üretmek ücretli hizmet isteyebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **478** · Fork: **51** · Açık issue/PR: **0** · Son commit: [2026-12-09](https://github.com/xikhar/playbanana3/commit/1a67d7073330ab672b8b3acebbeb9b16fbbd3458) · Son sürüm: yok · Son push: 2026-12-09 · Arşiv: hayır · [GitHub](https://github.com/xikhar/playbanana3)
- Değerlendirme (2026-12-30): **tamamlanmış küçük deneme** — 8 Aralık 2026'da açıldı ve ertesi gün son kez değişti. Belgeler incelendi, kendi fotoğrafımızla denenmedi.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Hazır oda örneğini kullan, kamerayı küçük açıyla oynat ve yırtılmayı gör.
- **Senaryo:** Kendi görselin → **Nasıl kullanılır:** Renk ve derinlik kenarlarını üst üste kontrol et; önce kapalı oda seç.
- **Senaryo:** Blender → **Nasıl kullanılır:** GLB'yi kaba taslak say, delikleri ve ölçeği elle düzelt.

## Alternatifler
- **blender-anything** — Videodan daha ölçülü ve düzenlenebilir sahne istiyorsan.
- **Meshroom** — Aynı nesnenin çok sayıda fotoğrafı varsa.
- **Blender** — Bütün geometriyi elle kuracaksan.

## Karar özeti
- ✅ **Kullan:** Tek fotoğrafla etkileşimli ışık ve küçük kamera hareketi denemek istiyorsan.
- ❌ **Kullanma:** Tam 3B model, gerçek ölçü veya fotoğraftan tek tuşla derinlik bekliyorsan.
