# GCPU — Modeli ve ajan çalışma alanlarını aynı GPU’da çalıştıran sistem

**Repo:** https://github.com/Generated-Computers/GCPU · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
GCPU, dil modelini ve ajanların çalışma alanını aynı NVIDIA ekran kartında tutan deneysel bir sistemdir. Ajan bir test çalıştırıp dosya değiştirirken işlemci ile kart arasında gidip gelmeyi azaltmayı hedefler. Kart üzerinde `bash`, Git, Python ve SQLite benzeri araçlar çalışır. Ağ veya gerçek süreç isteyen işler sınırlı bir ana makine işçisine gönderilebilir.

Alışılmış düzende ajan bir komut istediğinde metin ekran kartından işlemciye, oradan kapsayıcıya gider ve sonuç aynı yolu geri döner. GCPU bu gidiş gelişi kaldırmaya çalışır. İşlemci başlangıçta modeli yükler, sonra ana süreç durdurulur; sıralama, düşünme ve bazı komutlar kart üzerinde sürer. Bu, sıradan bir uygulamayı hızlandıran eklenti değil, bütün çalışma biçimini değiştiren bir deneydir.

Her ajanın GPU belleğinde kendi dosya alanı vardır. Kopya alınca ortak dosyalar yeniden yazılmaz, yalnız değişen bölüm ayrılır. Çok sayıda küçük dal açan testlerde yararlı olabilir. Ağa çıkan veya gerçek Linux süreci isteyen komut ise ayrı işçiye gider ya da seçtiğin kipte reddedilir.

## Kullanım alanları
- Çok sayıda kısa ajan görevinin gecikmesini ölçmek.
- Aynı projeden hızlı çalışma dalları açmak.
- Model sunucusunun işlemci kullanımını araştırmak.
- GPU üzerindeki işletim ortamlarını incelemek.
- Aynı hatayı onlarca küçük ajan dalında denemenin gecikmesini görmek.
- Araç çağrıları arasında model belleğini koruma fikrini incelemek.
- Kod ajanı sunucusunda hangi adımın asıl beklemeyi yarattığını karşılaştırmak.

## Avantajlar
- **Farklı bir mimari:** model, dosya ve araç aynı yerde kalıyor.
- **Çatallama ucuz:** değişmeyen dosya ve bağlam ortak kullanılıyor.
- **Bağımsız H100 sonucu paylaşılmış;** yalnız iyi A100 sayıları gösterilmiyor.
- **Yalnız GPU kipi:** ana makineye ihtiyaç duyan komut reddedilebiliyor; lisans Apache 2.0.
- **Zayıf tarafı da aynı bölümde:** yoğun kullanımda sonraki sözcüklerin aralığının dalgalandığı, hızlı ilk yanıt sayısının yanında belirtiliyor.
- **Yaygın istemciler düşünülmüş:** Claude Code veya Cursor ile bağlantı anlatılıyor; bütün ajan arayüzünü yeniden yazmak gerekmeyebilir.
- **Araç politikası var:** kart üzerindeki `agentd`, isteği çalıştırmadan önce belirlenen kurala göre denetliyor.
- **Bellek paylaşımı ölçülmüş:** çatallama ve bin küçük araç turu ayrı süreyle veriliyor; yalnız bir demo videosuna dayanmıyor.

## Dezavantajlar
- **Başlıktaki hızlar genel değil:** 2,4 ve 130 kat gibi sonuçlar belirli A100 deneylerinden. A100'deki tek akış artışı H100'de tekrarlanmamış.
- **Windows sürücülerinde kilitlenme bildirilmiş:** açık test kaydı bazı kartlarda grafiğin durduğunu gösteriyor ([#5](https://github.com/Generated-Computers/GCPU/issues/5)).
- **Tam Linux değil:** yerel Git ve C derleyicisi deneysel; büyük `cargo` ve `npm` işleri için uygun değil.
- **Tek markaya bağlı:** NVIDIA CUDA ve yeterli ekran belleği gerekir.
- **Ağır yükte bekleme değişebilir:** 16 kullanıcıda sonraki parçaların gecikmesi vLLM'den daha dalgalı.
- **"Kasa gibi güvenli" sonucu çıkarma:** düz verinin işlemci belleğine çıkmadığı söylense de sürücü, kart yazılımı ve erişim kurallarını bağımsız denetimle görmek gerekir.
- **Karşılaştırmanın işi küçük:** bin yalıtılmış araç turu, uzun derleme veya paket indirme işinin 130 kat hızlanacağını göstermez.
- **Destek ekibi daha özel bilgi ister:** kart üzerindeki süreç takıldığında normal Linux günlükleri ve hata ayıklayıcıları yeterli olmayabilir.
- **Kartı iş paylaşır:** dosya, araç ve model aynı sınırlı bellekte durur. Büyük proje açıldığında modele ayrılan alan küçülebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **376** · Fork: **44** · Açık issue/PR: **3** · Son commit: [2026-12-29](https://github.com/Generated-Computers/GCPU/commit/2587f8f8bdcc8f9240a2d1fc78649dea21313e57) · Son sürüm: [python-3.12-sm80-3](https://github.com/Generated-Computers/GCPU/releases/tag/python-3.12-sm80-3) (2026-12-18) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/Generated-Computers/GCPU)
- Değerlendirme (2026-12-30): **deneysel ve aktif** — 9 Aralık 2026'da açıldı, son değişiklik 29 Aralık. Belgeler ve sınır notları incelendi, donanımda denenmedi.

## Best practices
- **Senaryo:** Pilot → **Nasıl kullanılır:** Kendi kartın ve sürücün için önce #5'teki uyumluluk sonuçlarını kontrol et.
- **Senaryo:** Ölçüm → **Nasıl kullanılır:** Aynı model, istem ve ajan sayısıyla ilk yanıtı, sonraki dalgalanmayı ve belleği birlikte karşılaştır.
- **Senaryo:** Güvenlik → **Nasıl kullanılır:** Ağ gerektirmeyen görevde yalnız GPU kipini kullan, işlemler reddedildiğinde kapsamı sessizce genişletme.
- **Senaryo:** Donanım kontrolü → **Nasıl kullanılır:** Kart, sürücü, CUDA ve işletim sistemini belgedeki satırla eşleştir. "NVIDIA yeterli" diyerek Windows iş istasyonunu canlı denemeye açma.
- **Senaryo:** Basit başlangıç → **Nasıl kullanılır:** Hazır örnekte tek ajan ve üç küçük komut kullan. Önce sonucun normal Linux kabuğuyla aynı olduğunu kontrol et, sonra hızını ölç.
- **Senaryo:** Araç listesi → **Nasıl kullanılır:** Projenin gerçekten kullandığı komutları say. Çoğu ağ, paket veya gerçek süreç istiyorsa GPU içindeki kabuğun kazancı kaybolabilir.
- **Senaryo:** Adil test → **Nasıl kullanılır:** vLLM ile aynı model ağırlığı, bağlam ve kullanıcı sayısını kullan. İlk kelime, son kelime ve bütün görevin bitişini ayrı yaz.
- **Senaryo:** Ret davranışı → **Nasıl kullanılır:** Yalnız GPU kipinde `curl` ve yerel derleme gibi iki yasak iş dene. Açık ret vermeli; sessizce ana makineye çıkmamalı.
- **Senaryo:** Yedek düzen → **Nasıl kullanılır:** Üretim denemesinde normal model sunucusu ve kapsayıcıyı hazır tut. Kart grafiği durursa bütün oturumların nasıl kapanacağını önceden sına.

## Alternatifler
- **vLLM** — Yalnız dil modeli sunucusu gerekiyorsa.
- **Docker** — Bütün Linux araçları ve yaygın yalıtım istiyorsan.
- **Uzak geçici sanal makine** — Ajan işlerini kartından ayırman daha önemliyse.
- **SGLang** — Çok turlu modelde ön bağlamı yeniden kullanmak asıl ihtiyacınsa.
- **Firecracker** — Ajan komutları için küçük ve ayrı sanal makineler istiyorsan.

## Karar özeti
- ✅ **Kullan:** Uygun NVIDIA sunucun varsa ve kısa ajan işlerinin mimari maliyetini araştırıyorsan.
- ❌ **Kullanma:** Üretimde kararlı hizmet, tam Linux geliştirme ortamı veya farklı ekran kartı desteği gerekiyorsa.
