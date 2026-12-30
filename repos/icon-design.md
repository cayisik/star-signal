# icon-design — Mevcut arayüze uygun SVG ikonlar çizen ajan becerisi

**Repo:** https://github.com/Jaksenc/icon-design · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
icon-design, kodlama ajanının ürününe uygun SVG simgeler çizmesine yardım eden bir beceridir. Önce projedeki ikon paketini ve komşu simgeleri inceler, yeni çizimi aynı kalınlık ve boşlukla hazırlar. Sonra simgeyi gerçek boyutta, metin yanında ve açık-koyu zeminde kontrol eder. Hazır ikon klasöründeki sorunları bulan küçük bir Python aracı da var.

İş, "bana güzel bir simge çiz" isteğiyle başlamaz. Beceri önce projenin hangi ikon paketini kullandığına, simgelerin hangi boyutta göründüğüne ve komşularının çizgi kalınlığına bakar. Pakette uygun simge varsa yenisini çizmez. Yoksa çevredeki örneklere uyan bir taslak hazırlar, onu metnin yanında ve gerçek boyutta kontrol eder.

Boş bir projede ise hazır başlangıç ölçüleri vardır: 16 piksel için 1,25, 24 piksel için 1,5 piksel çizgi. Aynı simgenin iki boyu yalnız büyütülüp küçültülmez; küçük boyda daha az ayrıntı gerekebilir.

## Kullanım alanları
- Lucide setinde bulunmayan özel bir simge üretmek.
- Araç çubuğunda ortasız görünen simgeyi düzeltmek.
- SVG klasöründe farklı çizgi kalınlıklarını bulmak.
- Menü simgelerinin dolu etkin hâlini hazırlamak.
- Kaba çizimi temiz SVG'ye dönüştürmek.
- Eski bir arayüzdeki paylaşma simgesinin anlaşılır olup olmadığını tartışmak.
- Tasarımcının kâğıt taslağını düzgün çizgi ve boşluklarla SVG'ye taşımak.
- Koyu temada beyaz kutuyla görünen simgeleri bulmak.

## Avantajlar
- **Önce var olanı arar:** kitaplıkta uygun ikon varsa yeniden çizmek yerine kullanır.
- **Küçük boyuta bakar:** 16 ve 24 piksel için ayrı çizgi ayarları var.
- **Sorunları somut denetler:** opak kesik, kimlik çakışması ve çizgi farkını buluyor.
- **Hafif araç:** denetleyici Python 3.10+ dışında paket istemiyor.
- **MIT lisanslı** ve Claude Code, Codex, Cursor için hazır.
- **Karşılaştırma sayfası veriyor:** `gallery` komutu adayı komşu simgelerin yanına koyuyor. Açık ve koyu zemini değiştirip bulanıklaştırarak hangisinin göze fazla ağır geldiğini görebiliyorsun.
- **Denetim ajansız çalışıyor:** Python betiği klasörü model kullanmadan tarıyor. Bu yüzden ikon üretmeyecek olsan bile eski setindeki hataları bulmak için yararlı.
- **Sınav dosyaları görülebiliyor:** depoda görevler, puanlama ölçütleri ve sonuçlar için ayrı bir klasör var; becerinin neye göre değerlendirildiğini okuyabiliyorsun.
- **Birkaç kurulum yolu var:** tek projeye, bütün kullanıcı hesabına veya ekip eklentisi olarak eklenebiliyor. Önce tek projede denemek genel ajan ayarını bozmaz.

## Dezavantajlar
- **Ajanın çizim yeteneğine bağlı:** beceri aynı kaliteyi her modelde garanti etmez.
- **Güzel olması anlaşılır olduğu anlamına gelmez:** kullanıcının simgeyi doğru okuduğunu ayrıca sınamalısın.
- **Karışık ikon setinde zorlanır:** hangi komşu simgenin örnek alınacağını seçmen gerekir.
- **Marka riski sürer:** bilinen logo veya özgün simgeye fazla benzeyen çizimi sen kontrol etmelisin.
- **Otomatik denetim sınırlı:** SVG kusurunu bulur, gerçek arayüzdeki her hizalama sorununu bulamaz.
- **Bakım görülmüyor:** açıldığı günden sonra kod değişmemiş.
- **Komşu simge kötüyse hata sürer:** uyum aramak, eski setteki ağır veya anlaşılmaz çizgiyi yeni simgeye de taşıyabilir. Önce iyi örneği insan seçmelidir.
- **Küçük piksel farkı uzun sürebilir:** her simge için birkaç boy, dolu hâl ve tema denersen sade bir istek onlarca küçük karara dönüşür.
- **Lisans yalnız araç için açık:** ekran görüntüsünden veya markadan çizilen simgenin kullanım hakkı MIT lisansıyla sana geçmez.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.196** · Fork: **66** · Açık issue/PR: **3** · Son commit: [2026-12-09](https://github.com/Jaksenc/icon-design/commit/da41f91f2d72e467571eb4332a8c0d113279b795) · Son sürüm: [v0.2.0](https://github.com/Jaksenc/icon-design/releases/tag/v0.2.0) (2026-12-09) · Son push: 2026-12-09 · Arşiv: hayır · [GitHub](https://github.com/Jaksenc/icon-design)
- Değerlendirme (2026-12-30): **durgun ama kullanılabilir** — 9 Aralık 2026'da açıldı ve son değişiklik aynı gün. Küçük kapsamı nedeniyle hâlâ yararlı olabilir. Belgeler incelendi, ikon üretilmedi.

## Best practices
- **Senaryo:** Özel simge → **Nasıl kullanılır:** Ajana üç komşu ikon, kullanım boyutu ve tek cümlelik anlam ver; iki farklı taslak iste.
- **Senaryo:** Küçük boy → **Nasıl kullanılır:** 16 pikselde ekrana koy, iç boşlukların kapanıp kapanmadığını büyütmeden kontrol et.
- **Senaryo:** Klasör denetimi → **Nasıl kullanılır:** Önce yalnız `audit` çalıştır, toplu düzeltmeden önce değişecek dosyaları gör.
- **Senaryo:** Erişilebilirlik → **Nasıl kullanılır:** Tek başına ikonlu düğmeye görünür etiket veya erişilebilir ad ekle ve birkaç kullanıcıya anlamını sor.
- **Senaryo:** Yeni simge → **Nasıl kullanılır:** Anlamı tek cümle yaz: "vardiyayı teslim et" gibi. Ok, saat veya kişi seçimini ajandan üç kaba yönle iste, sonra yalnız birini temizletip bitirt.
- **Senaryo:** Ortalamak → **Nasıl kullanılır:** SVG kutusunun ortasına bakmakla yetinme. Oynat üçgenini düğme içinde, normal ekran uzaklığından incele; görsel ağırlık geometrik ortadan farklı olabilir.
- **Senaryo:** Ekip teslimi → **Nasıl kullanılır:** SVG'nin yanında kullanım boyunu, renk değişkenini ve dolu hâlini yaz. Sonraki kişi dosyayı kopyalarken sabit siyah renk eklemesin.
- **Senaryo:** Toplu tarama → **Nasıl kullanılır:** Denetleyicinin ilk beş bulgusunu elle kontrol et. Kasıtlı beyaz parça hata sayılıyorsa bütün klasörü otomatik değiştirme.
- **Senaryo:** Anlam testi → **Nasıl kullanılır:** Simgeyi metinsiz olarak beş kişiye göster. Üçü başka işlem söylüyorsa çizimi süslemek yerine etiketi görünür yap.
- **Senaryo:** Dolu hâl → **Nasıl kullanılır:** Etkin simgeyi yalnız içini boyayarak yapma. İnce ayrıntıları kapat, dış biçimi koru ve iki hâli aynı menüde art arda açıp geçişin sıçrayıp sıçramadığını gör.

## Alternatifler
- **Lucide** — Hazır, tutarlı ve geniş bir ikon seti yetiyorsa.
- **sketch-svg-match** — Çizerek var olan simgeleri aramak istiyorsan.
- **Inkscape** — SVG eğrilerini elle düzenleyeceksen.
- **Heroicons** — Tailwind arayüzünde yaygın işlemler için hazır simgeler yeterliyse.
- **Phosphor Icons** — Aynı simgenin birkaç çizgi ağırlığını hazır almak istiyorsan.

## Karar özeti
- ✅ **Kullan:** Ürünündeki ikon ailesine uyan birkaç özel simgeyi ajanla hazırlamak istiyorsan.
- ❌ **Kullanma:** Hazır set işini görüyorsa, marka logosu tasarlatacaksan veya sonucu gözle denetlemeyeceksen.
