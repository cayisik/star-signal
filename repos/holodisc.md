# holodisc — Optik diske ışıkla renk değiştiren desenler yazdırır

**Repo:** https://github.com/blosmo/holodisc · **Dil:** Swift · **Lisans:** Apache-2.0

## Ne işe yarar?
HoloDisc, boş optik diskin yüzeyine ışıkta görünen desen yazmayı deneyen masaüstü uygulamasıdır; macOS, Windows ve Linux paketleri var. Seçtiğin görseli diskteki veri izlerine çevirir ve USB yazıcıyla yazar. Çıkan şey havada duran gerçek hologram değildir; ışığın açısına göre beliren kırınım desenidir.

Disk normalde veriyi sarmal bir izde saklar. Bu izdeki çok küçük tekrarlar ışığı renklerine ayırır. HoloDisc, resmin parlak bölümlerine belirli veri desenleri yerleştirerek hangi yerin parlayacağını yönetmeye çalışır. Bunun için diskin başlangıç yarıçapı ve sürücünün yazma biçimi çok doğru bilinmelidir; küçük kayma görüntüyü bütün diske dağıtabilir.

İki göze farklı desen göndererek derinlik hissi de oluşturulabilir. Bu, havada dolaşabileceğin üç boyutlu cisim değildir. En keskin sonuç için tek katmanlı BD-R HTL önerilir; DVD daha yumuşak, CD ise düz çizgi çizim için uygun görülüyor.

## Kullanım alanları
- Diske logo veya basit çizim yazmak.
- Işık kırınımını derste göstermek.
- Sergi için optik nesne denemek.
- Yazıcı ve disk türlerini karşılaştırmak.
- Etkinlik misafirlerine kısa seri ışıklı disk hazırlamak.
- Aynı desenin BD-R ile DVD'deki renk ayrımını göstermek.
- Yazıcı ve disk ailesine ait ölçü raporu paylaşmak.

## Avantajlar
- **Sıradan donanım kullanır:** uyumlu USB Blu-ray yazıcı yeterli olabilir.
- **Yazmadan önce tasarım yapılır:** görsel ve ayarlar uygulamada hazırlanıyor.
- **Disk önerisi açık:** 25 GB HTL BD-R en iyi seçenek olarak yazılmış.
- **Kod incelenebilir:** depo Apache-2.0 lisanslı.
- **Üç masaüstü sistemi var:** Intel ve Apple silicon Mac yanında Windows ve Linux paketleri bulunuyor. Komut satırı ortak çekirdeği kullanıyor.
- **Sonuç kaydı dürüst tutuluyor:** başarılı yazma ile görünen resim ayrı alanlarda; "disk tamamlandı" sözü optik başarı sayılmıyor.
- **Sıra hazırlanabiliyor:** birkaç tasarımı kuyruğa koyup yeni disk takınca başlatabilirsin. On saniyelik vazgeçme süresi var ve otomatik kip baştan kapalı.
- **Derinlik yerelde hesaplanabilir:** uygun Apple silicon Mac'te resimden derinlik çıkaran model cihazda çalışıyor.

## Dezavantajlar
- **Hiç görüntü çıkmayabilir:** farklı yazıcı ve disklerle üç ayrı bildirim açık (#2, #3, [#6](https://github.com/blosmo/holodisc/issues/6)).
- **Her deneme disk harcar:** tek yazımlık BD-R'de hata geri alınamaz.
- **Disk seçimi hassas:** LTH, BD-RE ve çift katmanlı diskler önerilmiyor.
- **Üretim partisi sonucu değiştirir:** iz yarıçapı aynı markada bile farklı olabilir; ölçü ayarı gerekir.
- **DVD-R daha bulanık,** CD ise zayıf sonuç verir; DVD-R'de oturum hatası da bildirilmiş (#4).
- **Aynı ürün adı farklı disk olabilir:** kutudaki marka yeterli değil. Göbekteki tam parti kodu ölçü seçimini değiştiriyor.
- **Çevre ışığı sonucu belirler:** dağınık salon ışığında silik görünen desen, tek beyaz LED altında ortaya çıkabilir; fotoğraf çekmek de zordur.
- **Kullanılmış disk düzeltilemez:** yazılmış BD-R'yi temizleyip yeni görüntü denemesi yapamazsın. Hata bütçesine sürücü yanında boş diski de koymalısın.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **195** · Fork: **15** · Açık issue/PR: **10** · Son commit: [2026-12-28](https://github.com/blosmo/holodisc/commit/e6e3f777420de3d9be2eb6182a433d52602ae79f) · Son sürüm: [v2.3.7](https://github.com/blosmo/holodisc/releases/tag/v2.3.7) (2026-12-28) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/blosmo/holodisc)
- Değerlendirme (2026-12-30): **etkin** — v2.3.7 yayımlanmış. Belgeler ve kullanıcı bildirimleri incelendi, disk yazılmadı.

## Best practices
- **Senaryo:** İlk disk → **Nasıl kullanılır:** Belgedeki uyumlu yazıcı ve 25 GB HTL BD-R ile yalnız test çizgisi yaz.
- **Senaryo:** Ayar → **Nasıl kullanılır:** Yazıcı, disk partisi, hız ve yarıçapı her deneme için not et.
- **Senaryo:** Görüntü kontrolü → **Nasıl kullanılır:** Karanlık odada tek noktalı ışık kullanıp diski yavaşça döndür.
- **Senaryo:** Disk almak → **Nasıl kullanılır:** Satıcıya HTL olup olmadığını ve parti kodunu sor. Kodu belgedeki raporla tam eşleştir; yalnız "Verbatim 25 GB" yazısına güvenme.
- **Senaryo:** Test deseni → **Nasıl kullanılır:** Bir çizgi, iki daire ve küçük harf içeren sade tasarım kullan. Fotoğrafla başlarsan ölçü hatasıyla karmaşık resmi ayıramazsın.
- **Senaryo:** Yazma → **Nasıl kullanılır:** Bilgisayarı uykudan çıkar, sürücüyü doğrudan USB'ye tak ve başka disk işini kapat. Önerilen hız ve sürücü sürümünü yaz.
- **Senaryo:** Kontrol → **Nasıl kullanılır:** Telefon ekranı yerine küçük beyaz LED kullan. Diski 30, 45 ve 60 derece çevirip önce ayrı renk şeridi ara.
- **Senaryo:** Rapor → **Nasıl kullanılır:** Tam disk kodu, sürücü yazılımı, hız ve iki fotoğraf ekle. "Olmadı" yazısı başka kullanıcıya hangi ayarı deneyeceğini söylemez.
- **Senaryo:** Sergi → **Nasıl kullanılır:** Ziyaretçiye diski sallatma. Sabit ışık altında yavaş dönen küçük tabla, aynı görünümü güvenli ve tekrar edilebilir yapar.

## Alternatifler
- **LightScribe** — Eski, uyumlu yazıcı ve özel disklerle etiket çizmek istiyorsan.
- **Lazer kazıma** — Kalıcı ve tekrarlanabilir yüzey görseli gerekiyorsa.
- **Hazır kırınım filmi** — Yalnız ışık etkisini göstermek yeterliyse.
- **Discjuggler** — Resim değil, diske özel veri yapısı yazma araçlarını araştırıyorsan.
- **Lenticular baskı** — Bakış açısına göre değişen görüntüyü büyük afişte göstermek istiyorsan.

## Karar özeti
- ✅ **Kullan:** Uyumlu yazıcın var ve birkaç diski deneme için harcamaya hazırsan.
- ❌ **Kullanma:** İlk diskte kesin sonuç, gerçek 3B hologram veya veri saklama çözümü bekliyorsan.
