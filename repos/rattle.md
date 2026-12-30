# rattle — Program doğruluğu kanıtlarını makine koduna taşıyan deneysel sistem dili

**Repo:** https://github.com/anthropics/rattle · **Dil:** Rust · **Lisans:** Apache-2.0

## Ne işe yarar?
Rattle işlevlerin ön ve son koşullarını ara gösterim (MIR) üzerinde kanıt yükümlülüklerine dönüştürür. Örneğin bir diziye erişen çağıran kod, indisin sınırlar içinde kaldığını kanıtlar.

Rattle rehberi kanıt eklemeden bir paket kurma adımını sözleşmelerden ayırıyor. AnTT girişindeki beş komuta geçtiğinizde önce hangi ifadenin dil düzeyinde yazıldığını, hangisinin kanıt ortamına ait olduğunu ayırt edin. Başarıyla derlenen ilk paket henüz bütün yükümlülüklerin sağlandığını göstermez. İlgili dosyalar — [rattle/docs/GUIDE.md](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/docs/GUIDE.md) ve [antt/docs/primer.md](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/antt/docs/primer.md).

**Depo yapısı.** [İncelenen sürümde](https://github.com/anthropics/rattle/tree/3237c1496bb7566637d2bacf51c67d8c984d4e56) GitHub’ın kısaltılmış ağaç yanıtında görülebilen 49.412 dosyanın 5 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `rattle/` (25377) ve `antt/` (24030). `rattle/` altında en sık görülen uzantıların dağılımı 17572 `.antt`, 5564 `.rt` ve 1089 `.bazel`. Test adlandırmasına uyan 625 kaynak dosyası arasında [rattle/bazel/run_tests.sh](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/bazel/run_tests.sh) ve [rattle/compiler/lemmas_test.sh](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/rattle/compiler/lemmas_test.sh) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor.

Kaynak kodda requires çağrıdan önce doğru olması gereken koşulu, ensures ise çağrı döndüğünde elde edilecek güvenceyi ifade ediyor. Bir indisin sınır içinde kalması erişimin geçerli olduğunu açıklayabilir. Dönen değerin gerçekten istenen konumdaki öğe olması ise ayrıca ifade edilmesi gereken bir özelliktir. Bu ayrım bellek güvenliğiyle işlevin amacına uygun davranması arasındaki mesafeyi gösterir. Projedeki x86-model dizini işlemciyle Linux süreçlerini hem Lean hem AnTT içinde tarif ediyor. Dolayısıyla bir ispatı değerlendirirken makinenin davranışına ilişkin hangi kabullerin kullanıldığını da sorabilirsiniz. README’de geçen Rust’a göre on kat hızlı hata ayıklama derlemesi ve yüz milisaniyenin altında artımlı derleme ifadeleri proje hedefleridir. Bu rakamları kendi kod tabanınızda elde edeceğiniz ölçümler gibi kullanmayın. Bakımın durduğu bir araştırma sürümünde derleyiciyi kurma ve örnekleri çalıştırma maliyetini de dönem planınıza ekleyin.

İspatın hangi koşullara bağlı olduğunu görünür kılmak için çağıranın yükümlülüğünü, işlevin verdiği güvenceyi ve derleyicinin kabul edilen davranışını üç ayrı not olarak tutun. Bunlardan yalnız sonuncusu değiştiğinde eski kanıtın ne söylediğini yeniden değerlendirin.

## Kullanım alanları
- İşlev sözleşmelerini incelemek
- Derleyici doğrulamasını öğrenmek
- x86 modelini okumak
- Yorumlayıcıyla derleyici sonuçlarını karşılaştırmak

## Avantajlar
- Rust benzeri sözdizimi
- Açık ortam varsayımları
- Biçimsel MIR tanımı
- Kanıtlı örnek derleyici

## Dezavantajlar
- Kaynak koddan MIR’a çevirinin doğruluğu varsayılır
- Kanıt yazmak uzmanlık ister
- Güvenlik denetimi yapılmamış
- Katkı kabul edilmiyor

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **34.008** · Fork: **2.916** · Açık issue/PR: **742** · Son commit: [2026-12-17](https://github.com/anthropics/rattle/commit/3237c1496bb7566637d2bacf51c67d8c984d4e56) · Son sürüm: yok · Son push: 2026-12-17 · Arşiv: hayır · [GitHub](https://github.com/anthropics/rattle)
- Değerlendirme (2026-12-28): Bakımı durdurulmuş araştırma önizlemesi. Proje güvenilmeyen kod için kullanılmamasını istiyor.

**Geliştirme geçmişi.** [İncelenen dal](https://github.com/anthropics/rattle/commit/3237c1496bb7566637d2bacf51c67d8c984d4e56) yalnızca 2026-12-17 tarihli ilk yayını gösteriyor. Kaynak ağacı incelenebilir ancak aynı örneğin iki sürüm arasında nasıl değiştiğine dair bir geçmiş yok. Bir düzeltmeye bağımlı olacaksanız bunu üstlenebilecek birini belirleyin.

GitHub dosya listesinin tamamını döndürmediği için dizin ve test sayıları yalnızca görünen bölümle sınırlı.

## Best practices

**Dil davranışını nasıl sınarsınız?**

Rattle örneğinde kabul ölçütü olarak işlev sözleşmesini, gözlem için de küçük bir çağıran programı kullanabilirsiniz. Bir örnek programın değerlendirmesini üç sütuna ayırın. İlkine kaynak düzeyinde beklediğiniz değeri yazın. İkincisine programın hangi koşullarda kabul edildiğini, üçüncüsüne çalıştırıldığı zaman gözlenen sonucu koyun. Bir program derleme aşamasında reddediliyorsa üçüncü sütun boş kalır. Bu durumu çalışma sırasında yanlış değer dönmesiyle aynı hata sınıfına koymak hangi katmanı inceleyeceğinizi belirsizleştirir.

Bir önkoşulu zayıflattığınızda önce hangi çağrıların kolaylaştığını inceleyin. Sonra işlev gövdesinin hâlâ yeterli bilgiye sahip olup olmadığını sorun. Ters yönde, gereğinden güçlü bir önkoşul doğru çalışan bazı girdileri dışarıda bırakabilir. Sözleşmeyi yalnız ispatın tamamlanmasına bakarak değerlendirmek bu sorunu gizler. Boş dizi, tek elemanlı dizi ve birden çok elemanlı dizi için kabul edilmesi beklenen çağrıları önceden yazın. Son olarak makine düzeyine kadar hangi dönüşümlerin sözleşmeye dayandığını ve kaynak çevirisindeki kabulün nerede devreye girdiğini işaretleyin.

- **Senaryo:** Başlangıç → **Nasıl kullanılır:** Vec örneğinde indis koşulunu izleyin.
- **Senaryo:** Derleyici dersi → **Nasıl kullanılır:** exprc teoremini yorumlayıcıyla karşılaştırın.
- **Senaryo:** İnceleme → **Nasıl kullanılır:** Kanıtın dayandığı Linux varsayımlarını listeleyin.

**Uygulama örneği.** Üç elemanlı bir dizide 2 geçerli son indis, 3 ise uzunluktur. Çağıranın yalnızca indisin uzunluktan büyük olmadığını gösterdiği bir sözleşme yazdığınızı düşünün. Eşitlik durumu açık kaldığı için okuma hâlâ gerekçesizdir. Şimdi sınırı sıkılaştırın ve yükümlülüğün hangi çağrı noktasına taşındığını kâğıt üzerinde izleyin. Boş dizide sözleşmeyi sağlayan bir indis bulunamaması da bu örneğin önemli bir sonucudur.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/anthropics/rattle/blob/3237c1496bb7566637d2bacf51c67d8c984d4e56/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık.

## Alternatifler
Verus seçildiğinde üzerinde çalışılan ürünün Rust koduyla bağını korumak daha kolaydır. Lean ile ise programlama dilinden bağımsız bir teorem kurabilirsiniz. Rattle’ın öğretici yanı tek bir örneğin sözleşmeden düşük seviyeli makine modeline kadar farklı katmanlarda nasıl temsil edildiğini gösterebilmesidir. Bir dönem projesi için kapsamı tek işlev ve tek çevre varsayımıyla sınırlamak tartışmayı somut tutar.

- Verus — Rust kodu üzerinde kanıt için
- Lean — genel teorem ispatı için

## Karar özeti
- ✅ **Kullan:** Güvendiğiniz örneklerde derleyici kanıtlarını araştırıyorsanız.
- ❌ **Kullanma:** Üretim desteği veya güvenilmeyen kodun doğrulanması gerekiyorsa.
