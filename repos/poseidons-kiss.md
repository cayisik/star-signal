# poseidons-kiss — Klozette su sıçramasını inceleyen iki boyutlu simülasyon

**Repo:** https://github.com/noclipepe/poseidons-kiss · **Dil:** Python · **Lisans:** Yok — depoda lisans dosyası bulunmuyor

## Ne işe yarar?
Bu proje, klozette suyun sıçramasını azaltacak biçimi bilgisayarda arar. İki boyutlu simülasyonda 54 klozet kesiti ve 40 kâğıt yerleşimi, toplam 2.568 düşüşle denenmiş. En iyi sonuç iki bağlı kâğıt yaprağında çıkmış: sıçrama 150 denemenin 115'inde azalmış.

Deney iki sorudan oluşur. İlkinde arama programı klozetin tabanını ve duvarını değiştirip yüksek sıçramayı azaltmaya çalışır. İkincisinde ise su üstüne bir veya iki kâğıt yaprağı bırakır. Bir yaprak neredeyse eşit sayıda iyi ve kötü sonuç verir; iki bağlı yaprak daha sık düşürür. Bu farkın yalnız aynı bilgisayar koşulunda bulunduğunu unutmamalısın.

Çalışma "poseidon kiss" adıyla eğlenceli anlatılsa da asıl ders sonuç ayırmaktır. Arama sırasında seçilen düşüşlerle son sınavdaki düşüşler farklıdır. Dört derleyici ayarıyla yeniden çalıştırınca iki yapraklı sonuç kalır, tek yapraklı karar değişir. Bir küçük kod ayarının bilimsel görünen sonucu nasıl oynatabildiğini gösterir.

Arama ilk bölümde 888, ikinci bölümde 1.680 benzetim çalıştırır. Altı tanıdık ve 48 yeni klozet biçimi karşılaştırılır. En iyi tabanda yüksek sıçrama 120 denemede 17'den 8'e inse de p değeri 0,09'dur; yani bu küçük sayıyla şans ihtimali rahatça dışlanamaz. Ortadaki sonuç ise neredeyse aynı kalır.

## Kullanım alanları
- Basit akışkan simülasyonunu öğrenmek.
- Tasarım adaylarını otomatik taramak.
- Deney sonucunu eleştirel okumak.
- Yapılacak fiziksel deneye başlangıç fikri bulmak.
- Keşif sınavı ile son sınavın farkını gerçek bir örnekte öğretmek.
- Bir simülasyonun başka derleyici seçeneğinde değişip değişmediğini görmek.
- Nesnenin kütlesi veya yönü değişince sonucu yeniden sorgulamak.

## Avantajlar
- **Sayılar açık:** deneme sayısı ve başarısız sonuçlar paylaşılmış.
- **Tek yaprak öyküsü abartılmıyor:** 150'de 76 sonuç yazı turaya yakın diye belirtiliyor.
- **Kayıtlar yeniden incelenebiliyor:** dışarıdan biri simetri hatasını aynı veriden bulmuş.
- **Sınırları yazıyor:** gerçek klozet deneyi olmadığı saklanmıyor.
- **Yeni kontrol verisi ayrılmış:** en iyi şekil, seçiminde kullanılmayan 120 veya 150 düşüşte yeniden denenmiş; aynı sınavla kendini övmüyor.
- **P değeri ve ham oran birlikte:** 53 yüzde azalma yanında 17'den 8'e inen sayı da var. Küçük örnek payı gözden kaçmıyor.
- **Dört derleme yapılmış:** iki yaprak sonucu farklı derleyici ayarında da sürüyor. Bir yaprağın sonucu ise güvenilmez diye açıkça ayrılıyor.
- **Dış inceleme kabul edilmiş:** kütle, sürükleme ve kaldırma gibi ayarlara eleştiri depoda duruyor; sonucu tartışmaya kapatmıyor.

## Dezavantajlar
- **Fiziksel test yok:** sonuç gerçek tuvalette aynı oranda çalışacağını kanıtlamaz.
- **Model basit:** iki boyutlu; yüzey gerilimi ve hava hesaba katılmıyor.
- **Simetri beklenen kadar tutmuyor:** 64 aynalı çiftin 8'inde yüksek sıçrama sonucu değişiyor ([#4](https://github.com/noclipepe/poseidons-kiss/issues/4)).
- **Lisans yok:** kodu yeniden dağıtma veya ürüne katma izni belirtilmemiş.
- **Tek günlük çalışma:** 20 Aralık'tan sonra değişiklik yok, dış inceleme kaydı açık (#2).
- **Yuvarlak nesne gerçek dışkıya benzemez:** 32-64 milimetrelik daire, farklı kütle, biçim ve yumuşaklığın suya girişini taşımayabilir.
- **Sıhhi tesisat değerlendirilmedi:** iki yaprağın sıçramayı azaltması, tıkanma, boru veya fazla kâğıt kullanımı açısından daha iyi olduğunu göstermez.
- **Şekil önerisi üretilebilir olmayabilir:** dar taban ve dışa açılan duvar, temizlik, erişilebilirlik ve seramik üretimi için ayrıca denenmelidir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **148** · Fork: **10** · Açık issue/PR: **8** · Son commit: [2026-12-20](https://github.com/noclipepe/poseidons-kiss/commit/9c4248d94d42259cb5ef2a7fac4f95da7d5c60f5) · Son sürüm: yok · Son push: 2026-12-20 · Arşiv: hayır · [GitHub](https://github.com/noclipepe/poseidons-kiss)
- Değerlendirme (2026-12-30): **durgun** — 20 Aralık 2026'da açıldı ve aynı gün son kez değişti. Belgeler ve kayıtlar incelendi, simülasyon çalıştırılmadı.

## Best practices
- **Senaryo:** Sonucu okuma → **Nasıl kullanılır:** 115/150 oranını yalnız bu simülasyon koşulları için kullan.
- **Senaryo:** Yeniden deneme → **Nasıl kullanılır:** Aynı düşüşü sol ve sağdan çalıştırıp farkı ölç.
- **Senaryo:** Fiziksel sınama → **Nasıl kullanılır:** Temiz su ve aynı ağırlıkta güvenli bir nesneyle, kamera karşısında en az 30 tekrar yap.
- **Senaryo:** Sonucu öğretmek → **Nasıl kullanılır:** 115/150 ile 76/150'nin yanına güven aralığı ve deney türünü yaz. "Artık sıçrama yok" demek veriyi yanlış aktarır.
- **Senaryo:** Yeni parametre → **Nasıl kullanılır:** Kütleyi ve düşme noktasını ayrı değiştir. Bir seferde ikisini birden değiştirirsen fark bulsan bile nedenini bilemezsin.
- **Senaryo:** Aynı tohum → **Nasıl kullanılır:** Sol ve sağ çarpmayı aynı başlangıç dışında ayrı tohumlarla çalıştır. 64 çiftin sekizinde sonuç değiştiği için tek görüntüye bağlanma.
- **Senaryo:** Fiziksel deney → **Nasıl kullanılır:** Temiz su, silinebilir hedef ve küçük biyolojik olmayan nesne kullan. Damla yüksekliğini aynı kamera ve cetvelle işaretle.
- **Senaryo:** Yayın → **Nasıl kullanılır:** Bilgisayar sonucu ile gerçek deneyi iki farklı grafiğe koy. Gerçek test yoksa yalnız simülasyon etiketini büyük yaz.
- **Senaryo:** Kod kullanımı → **Nasıl kullanılır:** Lisans verilmediğini ekip arkadaşına söyle. Yeni klozet ürünü yapmadan önce yöntemi kendi özgün kodunla veya izinle kur.
- **Senaryo:** Sayıyı okuma → **Nasıl kullanılır:** "Yüzde 53 azaldı" cümlesini "120 denemede 17 yerine 8" diye yaz. Okuyan kişi hem farkı hem denemenin küçüklüğünü aynı anda görür.
- **Senaryo:** Varsayım listesi → **Nasıl kullanılır:** Yüzey gerilimi ve sıvının koyuluğu önemsiz sayılmış. Küçük damla inceleyeceksen bu kararı olduğu gibi alma; küçük ölçekte etkileri artabilir.

## Alternatifler
- **OpenFOAM** — Üç boyutlu ve daha ayrıntılı akışkan çözümü gerekiyorsa.
- **PySPH** — Parçacık tabanlı akışkan yöntemini Python ile öğrenmek istiyorsan.
- **Gerçek su deneyi** — Tek amacın hangi kâğıt düzeninin işe yaradığını görmekse.
- **DualSPHysics** — Üç boyutlu su ve hareketli katı cisim benzetimini araştırmak istiyorsan.
- **COMSOL** — Laboratuvarda ölçümle doğrulanacak yüzey gerilimi ve çok fazlı akış gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** Basit simülasyonla tasarım taramasını ve sonuç sınırlarını öğrenmek istiyorsan.
- ❌ **Kullanma:** Sağlık, ürün veya fiziksel sıçrama hakkında kanıtlanmış karar verecek veri arıyorsan.
