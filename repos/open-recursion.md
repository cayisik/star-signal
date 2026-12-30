# open-recursion — deney sonuçlarındaki iyileşme iddialarını denetleme

**Repo:** https://github.com/DeepNeuron/open-recursion · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
Open Recursion, yapay zekâ araştırmalarındaki sonuç iddialarını deney kayıtlarıyla denetlemeye çalışan açık bir girişimdir. Örnek araç, "yüzde 40 iyileşme" sözünde hangi denemelerin sayılmadığını gösterir. Zaman aşımı başarısız sayılınca sonuç değişebilir. Depoda araştırma ilkeleri, etkileşimli hesaplar ve geniş gelecek hedefleri birlikte bulunur; kendi kendini geliştiren bir zekâ sistemi değildir.

Depoyu iki ayrı bölüm gibi okumak kolaylaştırır. İlki bugün kullanılabilen küçük denetimdir: raporda kaç deneme planlandığını, kaçının geri geldiğini ve başarısızların nasıl sayıldığını gösterir. İkincisi ise zekâ, yönetim ve insan-yapay zekâ ilişkisi üzerine uzun vadeli düşünce metinleridir. Büyük hedefi okumak, çalışan bir üstün zekâ sistemi bulunduğu sonucunu vermez.

Örnek basittir. Yüz denemenin yirmisi zaman aşımına uğramışsa kalan 80'in 56'sını başarılı saymak yüzde 70 gösterir. Plan zaman aşımını hata sayıyorsa gerçek oran yüzde 56 olur. Aynı veriden iki farklı başlık çıkabileceğini böyle anlatır.

## Kullanım alanları
- Bir kıyaslama raporunda eksik denemeyi sorgulamak.
- Göreli ve mutlak artış farkını öğretmek.
- İki değerlendirmecinin kararını karşılaştırmak.
- Araştırma sonucunu izlenebilir kayıtla yayımlamak.
- Şirket sunumundaki "yüzde artış" cümlesini gerçek deneme sayısıyla karşılaştırmak.
- Öğrencilere iki kişinin aynı görüşte olmasının yeni ölçüm olmadığını göstermek.
- Kaydedilmiş oyun oturumunda başarı anını kare kare bulmak.

## Avantajlar
- **Somut örnek:** puanlama kuralını değiştirip sonucun nasıl kaydığını görürsün.
- **Tarayıcıda yerel deneme** yapılabiliyor.
- **Olumsuz sonuca yer veriyor;** belirsizlik ve itiraz ilkeleri açık.
- **Topluluk katkısı ve Apache 2.0 lisansı** var.
- **Küçük demolar tarayıcıda kalıyor:** kargo testi, fiyat kaynağı ve formül örneklerinde tek varsayımı değiştirip sonucu yerelde görebiliyorsun.
- **Kendi çalıştırmadığını saklamıyor:** Craftax örneğinin model değil kayıt olduğunu, eylemlerin rastgele veya betikli geldiğini açıkça yazıyor.
- **Beceri tek başına alınabiliyor:** bütün felsefe metnini kurmadan `claim-audit` bölümünü uygun ajana ekleyebilirsin.
- **Başka veri kaynağı düşünülmüş:** aynı zaman aşımı örneğinin BigQuery üzerinden denetlenebildiği ayrı bir servis yolu var.

## Dezavantajlar
- **Büyük hedef gerçekleşmiş değil:** proje üstün zekâyı uzun vadeli ve tartışmalı amaç olarak tanımlıyor.
- **Kapsam dağınık:** felsefe, deney, yönetim ve araçlar aynı depoda; başlangıç zor.
- **Kayıt doğrulama hakikat garantisi değildir:** yanlış veya eksik kaynak dosya da düzenli saklanabilir.
- **Bazı gösterimler model çalıştırmaz:** Craftax örneğindeki eylemler rastgele veya betikli.
- **Hazır denetim standardı yok:** araştırma ekibin kuralı baştan yazmalı.
- **Örnek doğru olunca raporun tamamı doğru olmaz:** verinin toplandığı yer, seçilen kullanıcılar veya ölçüm hatası ayrıca bozuk olabilir.
- **Terimler teknik işi gölgeliyor:** yeni katılımcı, küçük Python kontrolünü bulmadan önce uzun vizyon metnine girebilir.
- **Kendiliğinden araştıran sistem yok:** otonom araştırma adı geçse de proje kendisini kuruluş ve belge aşamasında tanımlıyor.
- **Bekleyen katkılar farklı düzeyde:** matematik, felsefe ve sudoku deneyleri aynı listede; hangisinin bağımsız incelemeden geçtiğini tek tek kontrol etmelisin.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **323** · Fork: **61** · Açık issue/PR: **7** · Son commit: [2026-12-30](https://github.com/DeepNeuron/open-recursion/commit/f5574146dc0473eeeccf1494fc7fb4c251ef277f) · Son sürüm: yok · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/DeepNeuron/open-recursion)
- Değerlendirme (2026-12-30): **aktif topluluk projesi** — 9 Aralık 2026'da açıldı, sürüm yok; çok sayıda araştırma PR'ı bekliyor. Belgeler incelendi, bütün deneyler doğrulanmadı.

## Best practices
- **Senaryo:** Rapor okumak → **Nasıl kullanılır:** Planlanan bütün denemeleri payda yaz, zaman aşımı ve hatayı gizleme.
- **Senaryo:** Karşılaştırma → **Nasıl kullanılır:** Mutlak puan artışı, göreli artış ve güven aralığını yan yana göster.
- **Senaryo:** Katkı → **Nasıl kullanılır:** Önce tek iddia ve ham veriyi seç, geniş felsefe metninden ayrı incelet.
- **Senaryo:** Önce plan → **Nasıl kullanılır:** Deneme sayısını, zaman aşımını, durma kuralını ve başarı puanını çalıştırmadan yaz. Sonuç gelince paydaki işi değiştirme.
- **Senaryo:** Şirket raporu → **Nasıl kullanılır:** "Yüzde 40 daha iyi" yanında 50/100 ve 70/100 gibi ham sayıları göster. Hem 20 puanlık farkı hem göreli artışı açıkla.
- **Senaryo:** Eksik kayıt → **Nasıl kullanılır:** Geri dönmeyen işi otomatik çıkarma. Ağ kesintisi, model hatası ve kullanıcının durdurmasını ayrı nedenlerle listele.
- **Senaryo:** İkinci değerlendirme → **Nasıl kullanılır:** İki kişinin aynı çıktıyı okuması ile deneyi yeniden çalıştırmasını ayır. İlk durum görüş birliği, ikinci durum yeni kanıttır.
- **Senaryo:** Veri gizliliği → **Nasıl kullanılır:** Kendi raporunu yerel sayfada denemeden önce müşteri adını sil. BigQuery kullanıyorsan hangi satırların servise gittiğini hesap sahibiyle kontrol et.
- **Senaryo:** Katkı → **Nasıl kullanılır:** Tek hesap, ham tablo ve beklenen sonuç gönder. Yeni geniş ilke yazmak, düzeltmek istediğin puanlama hatasının incelenmesini zorlaştırabilir.

## Alternatifler
- **MLflow** — Kendi model deneylerini düzenli kaydetmek istiyorsan.
- **DVC** — Veri ve sonuç sürümünü saklayacaksan.
- **OpenML** — Paylaşılan görev ve deney karşılaştırması arıyorsan.
- **Quarto** — Deney, kod ve yazılı raporu yeniden üretilebilir belgede tutmak istiyorsan.
- **Great Expectations** — Rapor öncesinde veri tablosunun eksik ve hatalı değerlerini denetleyeceksen.

## Karar özeti
- ✅ **Kullan:** Araştırma iddialarında eksik deneme ve puanlama etkisini öğretmek veya incelemek istiyorsan.
- ❌ **Kullanma:** Çalışan üstün zekâ, hazır model eğitimi veya bağlayıcı bir denetim sertifikası arıyorsan.
