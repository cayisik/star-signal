# proxy-server — Herkese açık vekil sunucu listelerinin erişilebilirliğini izleyen Python projesi

**Repo:** https://github.com/samiahraf/proxy-server · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Proje farklı listelerdeki yinelenen kayıtları ayıklar ve bağlantı sonuçlarını SQLite’ta saklar. Panel erişilebilirliği gösterir. Başarılı bir yanıt, sunucu işletmecisinin güvenilirliğini kanıtlamaz.

Kaynakları zamana göre ele alan kodla filtreleme mantığı farklı dosyalarda. Bir kaydın raporda görünmemesi bu yüzden tek başına çevrimdışı olduğunu göstermez. Kapsam dışı bırakılan, henüz gözlem yapılmayan ve gözlem sonucu olumsuz olan kayıtları farklı kategorilerde tutun. İlgili dosyalar — [filters.py](https://github.com/samiahraf/proxy-server/blob/b268b7419313b83d1b26f473ab478b2e54b5b63d/filters.py) ve [scheduler.py](https://github.com/samiahraf/proxy-server/blob/b268b7419313b83d1b26f473ab478b2e54b5b63d/scheduler.py).

**Depo yapısı.** [İncelenen sürümde](https://github.com/samiahraf/proxy-server/tree/b268b7419313b83d1b26f473ab478b2e54b5b63d) GitHub tarafından listelenen 26 dosyanın 16 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `console/` (9) ve `data/` (1). `console/` altında en sık görülen uzantıların dağılımı 2 `.md`, 2 `.json` ve 2 `.tsx`.

Ders için üç hayalî satır oluşturun. İlk satırda son kontrol geçen hafta yapılmış olsun. İkincisinde tarih bugünü göstersin ancak sonuç alanı boş kalsın. Üçüncü satırda ise olumlu gözlem bulunsun ve kurum onayı verilmemiş olsun. Bu örnekler güncellik, ölçüm sonucu ve kullanım izninin neden ayrı sütunlar gerektirdiğini gösterir. Son satırı yeşil renkte göstermek okuyucuda onaylanmış olduğu izlenimini yaratabilir. Raporu renkler olmadan okuduğunuzda da üç durumun ayırt edilebildiğini sınayın. Gerçek uç noktaların adreslerini veya kullanıcı isteklerini örnek dosyaya eklemeyin.

Bir veri kaynağı rapordan tamamen çıktığında geçmiş gözlemleri geriye dönük silmek önceki haftaların oranını değiştirir. Tarihsel karşılaştırma için o haftanın kapsamını özetle birlikte saklayın.

## Kullanım alanları
- Bir ağ güvenliği dersinde erişim ile güven arasındaki farkı göstermek.
- Kaynaklardan gelen mükerrer kayıtları incelemek.
- İzinli laboratuvar verilerinde durum değişimlerini değerlendirmek.

## Avantajlar
- Python çekirdeği standart kütüphaneyle çalışır.
- Bağlantı ve HTTP yanıtı ayrı aşamalarda değerlendirilir.
- Panel kaynak takvimini ve etkinlik geçmişini gösterir.

## Dezavantajlar
- Harici listelerdeki kayıtlar hızla eskir.
- Kontroller veri gizliliğini doğrulamaz.
- Harici ağ istekleri kurum politikalarıyla çelişebilir.
- Ayrı React arayüzü ek derleme araçları gerektirir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **170** · Fork: **69** · Açık issue/PR: **4** · Son commit: [2026-12-21](https://github.com/samiahraf/proxy-server/commit/b268b7419313b83d1b26f473ab478b2e54b5b63d) · Son sürüm: yok · Son push: 2026-12-21 · Arşiv: hayır · [GitHub](https://github.com/samiahraf/proxy-server)
- Değerlendirme (2026-12-27): yakın zamanda güncellendi. Henüz yayımlanmış sürüm yok.

**Geliştirme geçmişi.** [Ana dalda incelenen 6 kayıt](https://github.com/samiahraf/proxy-server/commits/b268b7419313b83d1b26f473ab478b2e54b5b63d/) aynı güne (2026-12-21) ait. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. İlk yükleme sırasında yapılan düzeltmeler, kullanıcıların daha sonra bildireceği hatalara ne kadar hızlı yanıt verileceğini göstermiyor.

- [2026-12-21 · b268b74](https://github.com/samiahraf/proxy-server/commit/b268b7419313b83d1b26f473ab478b2e54b5b63d) — 4 dosyada 415 satır eklenmiş, 0 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `README.md` ve `DEPLOY.md`.

- [2026-12-21 · dd1f9ab](https://github.com/samiahraf/proxy-server/commit/dd1f9ab0a6ce93fb202675fe731d4f75616e5739) — 9 dosyada 2222 satır eklenmiş, 0 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `console/src/App.tsx` ve `console/src/index.css`.

- [2026-12-21 · 5b5013f](https://github.com/samiahraf/proxy-server/commit/5b5013f85181d705d0247003ef5107ee35c642eb) — 5 dosyada 1644 satır eklenmiş, 0 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `data/sample_1000.txt` ve `sources_extra.txt`.

## Best practices

**Ortak kaynakların etkisi**

Vekil sunucu raporlamasında listeyi yayımlayan kaynağın kimliği, kaydın hangi dönemde görüldüğünü açıklamaya yardımcı olur. İki ayrı kaynaktan gelen kayıtları tek görünümde birleştirirken başlangıç kimliğini koruyun. Aynı adla görünen iki satırın aynı işi temsil ettiğini varsaymayın. Tersine, iki ayrı adın aynı temel kaynağa işaret etmesi de mümkündür. Bir olayın iki kez sayılması günlük toplamı artırır ve sorunun hangi kaynaktan geldiğini belirlemeyi zorlaştırır. Kaynak başına ayrı özetle birleştirilmiş özeti yan yana tutun.

Kayıtlar arasında bir zaman farkı varsa önce tarih dilimini ve kullanılan saat kaynağını kontrol edin. Aynı dakika içinde başlayıp farklı zamanlarda tamamlanan iki işin sürelerini toplamak, kullanıcının gerçekten beklediği süreyi olduğundan uzun gösterir. Örneğin tam olarak aynı anda başlayan beş ve sekiz dakikalık iki işin toplam emeği on üç dakika, ikisinin bitmesine kadar geçen süre sekiz dakikadır. Bu ayrımı rapora koyduğunuzda hangi işin diğerini beklettiğini ve hangi kaynağın tekrar kullanıldığını tartışmak kolaylaşır.

- **Senaryo:** Eğitim → **Nasıl kullanılır:** Kurgusal bir tabloda erişilebilirlik ve onay durumunu ayrı sütunlarda gösterin.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** İncelemeyi sentetik kayıtlarla sınırlayın ve gerçek kullanıcı trafiğini dışarıda tutun.
- **Senaryo:** Raporlama → **Nasıl kullanılır:** Durum özetlerine ölçüm tarihini ekleyip eski sonuçları işaretleyin.

**Uygulama örneği.** Yalnızca önceden kaydedilmiş örnek raporlar üzerinden düşünün. Bir kayıtta zaman aşımı, diğerinde boş sonuç varsa bunları aynı hata türüne yazmak kaynak kalitesini yanlış gösterir. Aynı adresin birden çok listede görünmesi de bağımsız doğrulama sayılmaz. Tarih ve veri kaynağı korunmadan hesaplanan toplamın hangi dönemi temsil ettiği belirsiz kalır. Hiçbir erişilebilirlik sonucu gizlilik veya güvenilirlik garantisi sağlamaz.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/samiahraf/proxy-server/blob/b268b7419313b83d1b26f473ab478b2e54b5b63d/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık.

## Alternatifler
Kendi hizmetleriniz için bir kesinti bildirimi gerekiyorsa Uptime Kuma gibi bir izleyicide sorumlu kişi ve bildirim kanalı tanımlamak daha doğrudan olur. Blackbox Exporter mevcut ölçüm altyapısına uygundur. Buradaki listelerin üçüncü taraflarca değiştirilebilmesi uzun dönemli hizmet düzeyi ölçümünü belirsizleştirir.

- **Uptime Kuma** — kendi hizmetleriniz için kesinti bildirimi istiyorsanız.
- **Prometheus Blackbox Exporter** — onaylı uç noktaları mevcut izleme sistemine bağlamak için.

## Karar özeti
- ✅ **Kullan:** İzinli bir laboratuvarda liste kalitesini ve erişilebilirlik ölçümlerini inceliyorsan.
- ❌ **Kullanma:** Hassas trafik için güvenilir bir çıkış noktası veya anonimlik garantisi arıyorsan.
