# Cloud Lab — WebGL 2 ile tarayıcıda hacimsel bulut çizimi

**Repo:** https://github.com/lovisdotio/cloud-lab · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Cloud Lab, tarayıcıda içine girilebilen üç boyutlu bulutlar çizen küçük bir WebGL 2 motorudur. Sekiz bulut türünü yedi ışık düzeniyle birleştirebilir, aynı şekli koruyup yalnız ışığı değiştirebilirsin. Rüzgâr ve kamera hareketini uygulaman yönetir. Derleme veya npm paketi gerektirmeden bir web sayfasına kopyalanabilir.

Motor bir fotoğraf düzlemini hareket ettirmez. Ekrandaki her nokta için bulut yoğunluğunun içinden örnek alır, ışığın ne kadar geçtiğini hesaplar ve sonuçları birleştirir. Önce sınırlı sayıda elips kaba biçimi verir; sonra gürültüyle kenarlar aşındırılır. Kesit kipinde bu ara biçimleri görmek, neden bazı görüntülerin yavaş olduğunu anlamayı kolaylaştırır.

`cloud`, `lighting` ve `seed` ayrı ayarlardır. Bu yüzden aynı şekli koruyup gece ve gün batımını kıyaslayabilirsin. Hareketi durdurmak için zamanı ilerletmemen yeterlidir.

## Kullanım alanları
- Web sayfasına hareketli bir gökyüzü eklemek.
- Bulutun içinden geçen kısa tanıtım sahnesi hazırlamak.
- Aynı buluta gün batımı ve ay ışığı uygulamak.
- Hacimsel çizim tekniğini kesitlerle öğretmek.
- Three.js sahnesine ayrı bir gökyüzü dokusu vermek.
- Film ekibine gökyüzü rengi ve kamera yolunu önceden göstermek.
- Kullanıcının sürüklediği ışığın buluttaki etkisini derste anlatmak.
- Statik kapak görseli için aynı sahneden seçilmiş bir kare almak.

## Avantajlar
- **Kolay taşınır:** motor klasörü kopyalanıyor, paket ve derleme adımı yok.
- **Tekrarlanabilir şekil:** aynı tohum aynı bulutu üretir.
- **Işık ve biçim ayrı:** görünümü değiştirirken kompozisyon korunur.
- **Öğretici:** yoğunluk, ışık ve başlangıç şekilleri ayrı görünümlerde incelenebilir.
- **Lisans netleşmiş:** eski "lisans yok" kaydı açık kalsa da repoda MIT dosyası var.
- **Hazır hareketler var:** altı oluşum için kamera ve rüzgâr eşleştirmeleri, örnekten kendi sahnene geçişi kolaylaştırıyor.
- **Kaynak yolu izlenebilir:** kapak yazısı, temel ışık denklemlerinin hangi çalışmadan esinlendiğini açıklıyor; yalnız güzel görünen bir sayı karışımı bırakmıyor.
- **Testler tarayıcıdan bağımsız başlıyor:** geometri ve kamera denetimleri Node ile çalışıyor. Ayrı ışık testi ise gerçek WebGL penceresi istiyor.
- **Sahiplik sınırı net:** motor kendi canvas bağlamını yönetiyor, bitince `dispose()` çağırman gerekiyor. Uzun açık bir sitede kaynak kaçağını azaltmak için önemli.
- **Küçük depo öğrenmeyi kolaylaştırıyor:** yalnız 22 dosya var. Şekil, örnekleme ve görüntüleme adlarının ayrı tutulması, büyük bir oyun motorunun içinde kaybolmadan yöntemi izletiyor.

## Dezavantajlar
- **WebGL 2 ve iyi ekran kartı gerekir;** boş gökyüzünde bile örnekleme sürüyor.
- **Bilinen ışık ve titreme sorunları:** düzeltmeler henüz birleşmemiş [PR #7](https://github.com/lovisdotio/cloud-lab/pull/7)'de.
- **Akışkan simülasyonu değil:** hareket görsel bir yaklaşım, hava tahmini üretmez.
- **Dosyalar birlikte sunulmalı:** gölgelendirici ve gürültü verisi eksikse çalışmaz; yerelde HTTP sunucusu gerekir.
- **Ton eşleme iki kez uygulanabilir:** başka çizim motoruna doku olarak verirken renkler bozulabilir.
- **Bakım yavaşlamış:** ana dal 14 Aralık'tan beri değişmemiş.
- **Koyu ince kenarlar titreyebilir:** hareket eden bulutta bir karenin iyi olması yetmez. Bekleyen düzeltme özellikle bu geçişleri hedefliyor.
- **Three.js nesnesi değildir:** doğrudan ışıklarını ve gölgelerini paylaşmaz. Ayrı canvas, renk ve şeffaflık uyumunu elle ayarlaman gerekir.
- **Her cihazın bellek sınırı farklıdır:** büyük üç boyutlu doku, masaüstünde çalışırken telefonda açılmayabilir veya tarayıcı sekmesini kapatabilir.
- **Dosya yolu hatası boş ekran gibi görünür:** gölgelendirici, gürültü verisi ve modüller birlikte gelmezse bulut hiç çıkmayabilir. Tarayıcı ağ panelindeki 404 kaydı, ışık ayarından önce kontrol edilmelidir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.066** · Fork: **109** · Açık issue/PR: **6** · Son commit: [2026-12-14](https://github.com/lovisdotio/cloud-lab/commit/ca81df11147cdfc32b9a65cac83fc8c7dc6e5ba3) · Son sürüm: yok · Son push: 2026-12-14 · Arşiv: hayır · [GitHub](https://github.com/lovisdotio/cloud-lab)
- Değerlendirme (2026-12-30): **durgun** — 12 Aralık 2026'da açıldı. Güzel bir başlangıç motoru, ama yararlı düzeltmeler PR'larda bekliyor. Belgeler incelendi, kare hızı ölçülmedi.

## Best practices
- **Senaryo:** Web arka planı → **Nasıl kullanılır:** Önce sabit kamera ve küçük çözünürlük kullan, sekme gizlenince çizimi durdur.
- **Senaryo:** Karşılaştırma → **Nasıl kullanılır:** Tohum, zaman ve kamerayı sabitle, yalnız ışık adını değiştir.
- **Senaryo:** Three.js → **Nasıl kullanılır:** Ayrı canvas'ı doku yap ve ton eşlemeyi tek tarafta bırak.
- **Senaryo:** Yayın → **Nasıl kullanılır:** Orta seviye telefonda ısınma ve kare hızını ölç; hareketi azalt ayarında sabit görsel göster.
- **Senaryo:** Uygun başlangıç → **Nasıl kullanılır:** Önce hazır `cumulus` ve `gold` örneğini aç. Şekil düzgün olduktan sonra tek seferde yalnız rüzgâr veya kamera değerini değiştir.
- **Senaryo:** Hareket kontrolü → **Nasıl kullanılır:** Aynı tohumla on saniye kaydet. Kenarın titrediği kareyi bul, sonra zamanı durdurup sorunun hareketten mi ışıktan mı geldiğini ayır.
- **Senaryo:** Mobil koruma → **Nasıl kullanılır:** Ekran küçükse çizim boyutunu düşür ve düşük güç modunda video göster. Yalnız masaüstü tarayıcı penceresini daraltmak gerçek telefon testi değildir.
- **Senaryo:** Ders kullanımı → **Nasıl kullanılır:** Kesit ve doğrudan ışık görünümünü yan yana göster. Öğrencinin renkten önce yoğunluk ve ışık yolunu anlamasına yardımcı ol.
- **Senaryo:** Sayfaya ekleme → **Nasıl kullanılır:** Sekme gizlenince çizimi durdur, geri gelince zamanı kaldığı yerden sürdür. Arkada gereksiz çalışan bulut, pil süresini görünmeden azaltır.
- **Senaryo:** Güncelleme → **Nasıl kullanılır:** Ana dal bekleyen düzeltmeyi almadıysa PR #7'yi doğrudan yayına kopyalama. Aynı kamerada iki sürümü kaydet, parlaklık ve titreme farkını gördükten sonra yamayı not et.

## Alternatifler
- **Three.js Sky** — Yalnız atmosfer ve güneş yetiyorsa.
- **Blender Cycles** — Gerçek zamanlı olmayan, yüksek kaliteli bulut gerekiyorsa.
- **Hazır video veya görsel** — Kullanıcı kamerayı oynatmayacaksa.
- **@takram/three-clouds** — Büyük yeryüzü ve atmosfer sahnesinde Three.js bulutu istiyorsan.
- **Spline** — Kod yazmadan küçük bir web 3B sahnesi yayımlaman yeterliyse.

## Karar özeti
- ✅ **Kullan:** Tarayıcıda etkileşimli bir bulut sahnesi kurmak veya hacimsel çizimi öğrenmek istiyorsan.
- ❌ **Kullanma:** Zayıf telefonlar ana hedefinse, hava simülasyonu gerekiyorsa veya bakım güvencesi arıyorsan.
