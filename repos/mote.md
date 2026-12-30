# mote — Yoğunluk alanından WebGPU ile gezegen arazisi üreten motor

**Repo:** https://github.com/3merillon/mote · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
mote, tarayıcıda Dünya boyutunda bir gezegen çizen deneysel WebGPU motorudur. Uzaydan yere inebilir, kayaların yanından geçebilir ve 138 kilometre yüksekliğindeki taş ağaçta yürüyebilirsin. Arazi hazır fotoğraf veya üçgen modelden değil, hareket ettikçe ekran kartının ürettiği küçük renkli noktalardan oluşur. Kaya türlerini ve ışığı değiştirebilirsin.

Sıradan oyun arazisi önceden hazırlanmış üçgenlerden oluşur. mote ise "burada taş var mı?" sorusuna cevap veren matematiksel bir alan kullanır. Ekran kartı, bulunduğun yere göre küçük bölümleri kurar ve onları yönü, rengi, pürüzü olan minik lekelerle çizer. Yaklaştıkça sekiz alt bölüm daha ince ayrıntı ekler; bu yüzden gökyüzünden çakıl taşına kesintisiz inebilirsin.

Turda on hazır durak var. `F` ile yürür, `L` basılı tutarak güneşi kaydırır, `Y` ile mevsimin geçişini izlersin. Büyük Dünya Ağacı kapatılabildiği için yalnız arazi yükünü ayrıca ölçmek de mümkün.

## Kullanım alanları
- Büyük ölçekli prosedürel arazi tekniğini incelemek.
- WebGPU ve WGSL öğrenmek.
- Tarayıcı ekran kartını gerçek bir yükle sınamak.
- Bilim kurgu gezegeni için görsel fikir üretmek.
- Gauss lekeleriyle üçgen kullanmadan sahne kurmayı araştırmak.
- Mevsim, kar ve ışığın aynı kaya üstündeki etkisini göstermek.
- Ekran kartı sürücüsünün WebGPU desteğini gerçek sahnede denemek.

## Avantajlar
- **Yörüngeden çakıla tek dünya:** farklı ölçeklerde kesintisiz gezilebiliyor.
- **Tutarlı yüzey:** yürüme, gölge ve görünüm aynı alanı kullanıyor.
- **Değiştirilebilir:** kaya özellikleri tarayıcı konsolundan denenebiliyor.
- **Ölçüm aracı var:** aynı rota üzerinde kare süresi alınabiliyor; lisans MIT.
- **On altı malzeme değiştirilebilir:** kumtaşının rengini ve aşınmasını konsoldan verip birkaç saniye sonra yeni araziyi görebiliyorsun. 32 yerin 16'sı kendi kaya türün için boş.
- **Büyük sayı sorunu düşünülmüş:** 6.371 kilometre yarıçapta küçük ayrıntının titrememesi için konum tam adım ve kalan olarak saklanıyor; yöntem belgede açıklanıyor.
- **Eğitim adımı yok:** Gauss lekeleri fotoğraf koleksiyonundan öğrenilmiyor. Sahne her bilgisayarda aynı kurallardan yeniden üretildiği için dev görüntü dosyası taşınmıyor.
- **Yavaş kareler de veriliyor:** yalnız ortanca değil, yüzde 95'lik 8,51 ms değeri de yazıyor. Takılmayı görmek için ortalamadan daha dürüst bir ölçüt.

## Dezavantajlar
- **Güçlü masaüstü ister:** yalnız uyumlu Chrome veya Edge 157+; telefon, Safari ve Firefox desteklenmiyor.
- **Yaklaşık 4,18 GB ekran belleği kullanıyor;** ilk açılışta gölgelendirici derlemesi beklenir.
- **Hazır oyun motoru değil:** fizik, içerik düzenleme ve dağıtım araçları sınırlı.
- **Ana sürümde okyanus, orman ve bulut yok;** topluluk dalında deneniyor.
- **Hız tek örnekten:** RTX 3080'de 6,79 ms ortanca değer başka kartlara genellenemez.
- **Fiziksel kar henüz kapalı:** kar görünümü renk ve parlaklığı değiştiriyor; Physical snow düğmesi kullanılamıyor. Görüntüye bakıp birikme simülasyonu olduğunu düşünme.
- **Gezegen gerçek yer değildir:** harita koordinatı, şehir veya yükseklik verisi taşımaz. Coğrafya dersinde yalnız ölçek ve yüzey fikri verebilir.
- **Bir ekip oyunu için eksik çok:** karakter, görev, kayıt ve çok oyunculu bağlantı motorun parçası değil; bunları ayrı kurmak gerekir.
- **Konsol değişikliği kalıcı değildir:** beğendiğin kaya ayarını kaynak dosyaya veya nota taşımazsan sayfa yenilenince kaybolur.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **470** · Fork: **52** · Açık issue/PR: **0** · Son commit: [2026-12-29](https://github.com/3merillon/mote/commit/c1b024094695a64382b2f29a1a66534f7f07f42d) · Son sürüm: yok · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/3merillon/mote)
- Değerlendirme (2026-12-30): **genç** — 19 Aralık 2026'da açıldı, son değişiklik 29 Aralık. Belgeler incelendi, motor bilgisayarda çalıştırılmadı.

## Best practices
- **Senaryo:** Uyumluluk → **Nasıl kullanılır:** Önce canlı sayfayı aç; hata olursa çalışma grubu belleğinin 25 KB desteğini kontrol et.
- **Senaryo:** Hız → **Nasıl kullanılır:** Aynı pencere boyutunda hazır ölçümü üç kez çalıştır, sekmeyi açık tut.
- **Senaryo:** Bellek azsa → **Nasıl kullanılır:** `?room=1` ile arazi payını düşür ve görüntüde eksik bölge olup olmadığına bak.
- **Senaryo:** İlk gezi → **Nasıl kullanılır:** Boulder meadow gibi alçak duraktan başla, sonra Edge of space'e çık. Sekme donarsa büyük ekran yerine küçük pencerede yeniden dene.
- **Senaryo:** Karşılaştırmalı ölçüm → **Nasıl kullanılır:** World tree açık ve kapalı iki koşu al. Aynı çözünürlük, tarayıcı ve güç kipini koru; dizüstünde şarj aletinin takılı olduğunu yaz.
- **Senaryo:** Malzeme denemesi → **Nasıl kullanılır:** Değişiklikten önce `mote.rock()` sonucunu sakla. Tek seferde yalnız renk veya aşınma değiştir ve aynı duraktan ekran görüntüsü al.
- **Senaryo:** Kodu okumak → **Nasıl kullanılır:** Önce ışığın veya tek kaya türünün rehberini izle. Bütün WGSL dosyalarını birden okumak yerine bir karenin hangi adımlardan geçtiğini çiz.
- **Senaryo:** Sergi → **Nasıl kullanılır:** İlk derlemeyi açılıştan önce bitir ve sekmeyi kapatma. Ziyaretçi bilgisayarında çalışacağını varsaymak yerine yanında kısa video yedeği bulundur.
- **Senaryo:** Ürün fikri → **Nasıl kullanılır:** Okyanus ve orman istiyorsan topluluk dalını ayrı bir proje olarak değerlendir. Ana sürümün testini ve bakımını o dal için geçerli sayma.

## Alternatifler
- **CesiumJS** — Gerçek dünya haritası ve koordinat gerekiyorsa.
- **Three.js** — Farklı cihazlarda çalışan genel 3B sahne istiyorsan.
- **terrabanana** — Renkli eskizden arazi fikri çıkarmak yetiyorsa.
- **Outerra** — Büyük ölçekli Dünya arazisini hazır masaüstü motorunda incelemek istiyorsan.
- **Babylon.js** — WebGPU ile daha geniş tarayıcı oyunu araçları gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** Güçlü masaüstünde yeni nesil arazi çizimini öğrenmek veya göstermek istiyorsan.
- ❌ **Kullanma:** Mobil ziyaretçiler, gerçek coğrafya veya hazır oyun geliştirme araçları gerekiyorsa.
