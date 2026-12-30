# DiskShelf — Windows’ta disk kullanımını karşılaştıran ve dosya düzenlemeyi kolaylaştıran araç

**Repo:** https://github.com/shark2385/DiskShelf · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
DiskShelf, Windows'ta diski dolduran klasörleri gösteren ve dosyaları önizlemeyle düzenleyen uygulamadır. İki taramayı karşılaştırıp nerenin büyüdüğünü bulur. Büyük dosyaları, kopyaları ve düşük alan uyarılarını da listeler. Tarama dosya silmez; değişiklik için onay ister.

Treemap, klasörleri büyüklüklerine göre kutular hâlinde çizer. Büyük kutu çok yer kaplayan klasörü gösterir; ada, tarihe, türe veya boyuta göre daraltabilirsin. İlk tarama bugünkü durumu anlatır. Asıl yararlı bilgi ikinci taramada gelir, çünkü eski sonuçla karşılaştırınca son haftada hangi klasörün büyüdüğünü görürsün.

Disk Weather adı hava durumu gibi görünse de disk doluluk eğilimini gösterir. Diskin bozulacağını haber vermez. Kopya bulma ise dosyaları gruplar ve hangisinin kalacağını sana sorar. Her grubun önizlenmesi yavaş gelebilir, fakat yanlış fotoğraf sürümünü taşımaktan daha güvenlidir.

`Verified Copy`, dosyayı başka diske kopyalar ve hedefi kontrol eder; eskisini silmez. Bu yüzden işlem bitince iki kopya olur ve ilk diskte hâlâ yer açılmaz. Güvenli yol, yeni diskteki dosyayı gerçekten açmak, ardından eskiyi Windows'ta bilerek silmektir. Aradaki bu ek adım zahmetli görünse de yanlış diskin seçildiğini fark etmene zaman tanır.

## Kullanım alanları
- Dolan diskte büyük klasörü bulmak.
- İndirilenler klasörünü kurallarla ayırmak.
- Doğrulanmış kopya dosyaları incelemek.
- Dosyayı başka diske kontrol ederek kopyalamak.
- Oyun veya video klasörünün haftalık büyümesini izlemek.
- Çok sayıda dosyanın adını kuralla ve önizleyerek değiştirmek.
- Yol bilgisi gizlenmiş disk raporunu destek kişisine göndermek.

## Avantajlar
- **Önce gösterir:** toplu taşıma ve ad değişikliği uygulanmadan görülüyor.
- **Artışı karşılaştırır:** iki tarama arasındaki büyüme bulunabiliyor.
- **Kaynağı korur:** `Verified Copy` hedefi doğrularken eski dosyayı yerinde bırakıyor.
- **Raporu gizler:** CSV ve JSON çıktısında kişisel yolları örtme varsayılan açık.
- **İptal edilen tarama eskiyi bozmuyor:** yenileme yarıda kalırsa son tamamlanan sonuç kullanılmaya devam ediyor.
- **Ad çakışması ezilmiyor:** hedefte aynı ad varsa dosya atlanabiliyor veya numara ekleniyor.
- **Kurtarma ekranı var:** uygun karantina dosyalarını tek tek ya da toplu olarak eski yerine döndürebiliyorsun.
- **Paylaşım kartı daha sade:** disk kimliğini çıkarıyor. Raporlarda ise yol gizleme ayarı ayrıca açık geliyor.

## Dezavantajlar
- **Yükleyici imzasız:** Windows uyarı verebilir; indirdiğin dosyanın SHA256 özetini karşılaştır.
- **Karantina yer açmaz:** aynı diskte bekleyen dosya alan kaplamaya devam eder, kalıcı silme de yok.
- **Tahmin sınırlı:** Disk Weather en az beş farklı gün ve 84 saatlik veri ister; disk arızasını tahmin etmez.
- **Kapalıyken tarama yok:** zamanlanmış iş uygulama tamamen kapanınca duruyor.
- **Windows 10 ve büyük disk belirsiz:** uyumluluk (#8) ve milyonlarca dosyada bellek kullanımı (#7) soruları açık.
- **Kalıcı temizlik bitmiyor:** taşınan dosya aynı diskteyse boş alan değişmez. Son silme adımını Windows'ta senin yapman gerekir.
- **Gizleme kapatılabilir:** açık yollar içeren rapor, kullanıcı adını ve proje klasörlerini gösterebilir.
- **Yeni proje geniş dosya yetkisi kullanıyor:** toplu taşıma öncesinde ayrı yedek gerekir; geri alma ekranı yedeğin yerini tutmaz.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **113** · Fork: **9** · Açık issue/PR: **5** · Son commit: [2026-12-19](https://github.com/shark2385/DiskShelf/commit/97748ca82b7b22dbfa6dc4868ef3eba5a2121d38) · Son sürüm: yok · Son push: 2026-12-19 · Arşiv: hayır · [GitHub](https://github.com/shark2385/DiskShelf)
- Değerlendirme (2026-12-30): **durgun** — v1.0.3 indirilebiliyor, son değişiklik 19 Aralık 2026'da. Belgeler ve kayıtlar incelendi, uygulama kurulmadı.

## Best practices
- **Senaryo:** İlk tarama → **Nasıl kullanılır:** `Ctrl+O` ile yalnız İndirilenler klasörünü seç, süreyi ve belleği izle.
- **Senaryo:** Yer açma → **Nasıl kullanılır:** Karantinaya güvenmeden dosyayı doğrulanmış yedeğe al, sonra Windows'ta kendin sil.
- **Senaryo:** Kaldırma → **Nasıl kullanılır:** Uygulamayı silmeden önce karantinadaki gerekli dosyaları geri yükle.
- **Senaryo:** İndirme → **Nasıl kullanılır:** Kurulum dosyasını aynı sürümdeki `SHA256SUMS.txt` ile karşılaştır. Uyuşmuyorsa imzasız uygulama uyarısını geçme.
- **Senaryo:** Paket seçimi → **Nasıl kullanılır:** Setup ve MSI'ın yalnız birini kur. WebView2 yoksa Setup dosyası onu indirebildiği için ilk kullanımda daha kolaydır.
- **Senaryo:** Kopyalar → **Nasıl kullanılır:** Aynı görünen iki fotoğrafın çekim bilgisini ve klasörünü kontrol et. Yedek klasöründeki tek kopyayı gereksiz sanma.
- **Senaryo:** Kurallı taşıma → **Nasıl kullanılır:** Önce on örnek dosyada hedefi ve yeni adı incele. Sonuç doğruysa seçimi genişlet, bütün diski ilk işte düzenleme.
- **Senaryo:** Eğilim → **Nasıl kullanılır:** Büyük oyun indirdiğin günü not et. Beş günlük tahmin bu tek artışı sürekli büyüme gibi gösterebilir.
- **Senaryo:** Rapor → **Nasıl kullanılır:** Göndermeden önce CSV'yi aç; kullanıcı adı, müşteri klasörü ve disk adı aratıp kalmadığını gör.
- **Senaryo:** Zamanlama → **Nasıl kullanılır:** Taramayı bilgisayar açık ve uygulama çalışırken yapılacak saate koy. Uygulamayı bütünüyle kapattığında işin çalıştığını varsayma; ertesi gün son tarama saatini kontrol et.
- **Senaryo:** Büyük arşiv → **Nasıl kullanılır:** Bütün diski taramadan önce 10 bin dosyalı klasörde bellek kullanımını ölç. Milyonlarca dosya sorusu açık olduğu için küçük klasör sonucunu bütün diske taşıma.
- **Senaryo:** Karantina → **Nasıl kullanılır:** Taşınan dosyayla çalışan programı aç ve eksik dosya uyarısı olup olmadığını gör. Bir hafta kullanılmayan her dosya gereksiz değildir.

## Alternatifler
- **WizTree** — NTFS diskte büyük dosyayı hızlı bulmak istiyorsan.
- **WinDirStat** — Uzun süredir kullanılan açık kaynak disk haritası yeterliyse.
- **dupeGuru** — Asıl işin yalnız kopya dosyaları ayırmaksa.
- **SpaceSniffer** — Windows'ta yalnız kutulu disk haritası ve hızlı inceleme yeterliyse.
- **TreeSize Free** — Klasör boyutlarını daha bilinen ve düzenli bir listede görmek istiyorsan.

## Karar özeti
- ✅ **Kullan:** Windows'ta alan artışını izleyip taşıma işlerini tek tek onaylamak istiyorsan.
- ❌ **Kullanma:** İmzalı kurulum, tek tuşla kalıcı temizlik veya uygulama kapalıyken tarama gerekiyorsa.
