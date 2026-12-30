# Cloud Lab — WebGL 2 ile tarayıcıda hacimsel bulut çizimi

**Repo:** https://github.com/lovisdotio/cloud-lab · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Cloud Lab, tarayıcıda içine girilebilen üç boyutlu bulutlar çizen küçük bir WebGL 2 motorudur. Sekiz bulut türünü yedi ışık düzeniyle birleştirebilir, aynı şekli koruyup yalnız ışığı değiştirebilirsin. Rüzgâr ve kamera hareketini uygulaman yönetir. Derleme veya npm paketi gerektirmeden bir web sayfasına kopyalanabilir.

## Kullanım alanları
- Web sayfasına hareketli bir gökyüzü eklemek.
- Bulutun içinden geçen kısa tanıtım sahnesi hazırlamak.
- Aynı buluta gün batımı ve ay ışığı uygulamak.
- Hacimsel çizim tekniğini kesitlerle öğretmek.
- Three.js sahnesine ayrı bir gökyüzü dokusu vermek.

## Avantajlar
- **Kolay taşınır:** motor klasörü kopyalanıyor, paket ve derleme adımı yok.
- **Tekrarlanabilir şekil:** aynı tohum aynı bulutu üretir.
- **Işık ve biçim ayrı:** görünümü değiştirirken kompozisyon korunur.
- **Öğretici:** yoğunluk, ışık ve başlangıç şekilleri ayrı görünümlerde incelenebilir.
- **Lisans netleşmiş:** eski "lisans yok" kaydı açık kalsa da repoda MIT dosyası var.

## Dezavantajlar
- **WebGL 2 ve iyi ekran kartı gerekir;** boş gökyüzünde bile örnekleme sürüyor.
- **Bilinen ışık ve titreme sorunları:** düzeltmeler henüz birleşmemiş [PR #7](https://github.com/lovisdotio/cloud-lab/pull/7)'de.
- **Akışkan simülasyonu değil:** hareket görsel bir yaklaşım, hava tahmini üretmez.
- **Dosyalar birlikte sunulmalı:** gölgelendirici ve gürültü verisi eksikse çalışmaz; yerelde HTTP sunucusu gerekir.
- **Ton eşleme iki kez uygulanabilir:** başka çizim motoruna doku olarak verirken renkler bozulabilir.
- **Bakım yavaşlamış:** ana dal 14 Aralık'tan beri değişmemiş.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.066** · Fork: **109** · Açık issue/PR: **6** · Son commit: [2026-12-14](https://github.com/lovisdotio/cloud-lab/commit/ca81df11147cdfc32b9a65cac83fc8c7dc6e5ba3) · Son sürüm: yok · Son push: 2026-12-14 · Arşiv: hayır · [GitHub](https://github.com/lovisdotio/cloud-lab)
- Değerlendirme (2026-12-30): **durgun** — 12 Aralık 2026'da açıldı. Güzel bir başlangıç motoru, ama yararlı düzeltmeler PR'larda bekliyor. Belgeler incelendi, kare hızı ölçülmedi.

## Best practices
- **Senaryo:** Web arka planı → **Nasıl kullanılır:** Önce sabit kamera ve küçük çözünürlük kullan, sekme gizlenince çizimi durdur.
- **Senaryo:** Karşılaştırma → **Nasıl kullanılır:** Tohum, zaman ve kamerayı sabitle, yalnız ışık adını değiştir.
- **Senaryo:** Three.js → **Nasıl kullanılır:** Ayrı canvas'ı doku yap ve ton eşlemeyi tek tarafta bırak.
- **Senaryo:** Yayın → **Nasıl kullanılır:** Orta seviye telefonda ısınma ve kare hızını ölç; hareketi azalt ayarında sabit görsel göster.

## Alternatifler
- **Three.js Sky** — Yalnız atmosfer ve güneş yetiyorsa.
- **Blender Cycles** — Gerçek zamanlı olmayan, yüksek kaliteli bulut gerekiyorsa.
- **Hazır video veya görsel** — Kullanıcı kamerayı oynatmayacaksa.

## Karar özeti
- ✅ **Kullan:** Tarayıcıda etkileşimli bir bulut sahnesi kurmak veya hacimsel çizimi öğrenmek istiyorsan.
- ❌ **Kullanma:** Zayıf telefonlar ana hedefinse, hava simülasyonu gerekiyorsa veya bakım güvencesi arıyorsan.
