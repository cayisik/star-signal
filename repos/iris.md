# iris — Bilimsel grafik ve çizimler için 17 ajan becerisi

**Repo:** https://github.com/JLSteenwyk/iris · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Iris, bilimsel grafik, anatomik çizim ve görsel özet hazırlamak için 17 beceriden oluşan ajan paketidir. Claude Code, Codex, OpenCode ve başka ajanlarla çalışır. Her örnekte kullanılan istem, kaynak veri ve tekrar edilebilir kontrol bulunur. İstersen "eşleşmiş ölçümlerde açık renk çizgi kullan" gibi tercihlerini saklayıp yeni figürlerde uygulatabilirsin.

Grafik hazırlamadan önce hangi sorunun sorulduğunu ayırmak gerekir. Aynı 342 penguen kaydı birlikte çizilince görünen eğim, türlere ayrılınca tersine dönebilir. Iris bunu yalnız "güzel renk" örneği değil, yanlış yorum örneği olarak kullanıyor. Kaynak kayıt, işaretlenen gözlem ve yeniden çizilen resim aynı sayfada izlenebiliyor.

Iris Memory, bir defalık "çizgiyi inceltin" isteğini laboratuvar kuralından ayırır. Kişisel tercih onaylanırsa sonraki grafiğe geçebilir; tek figürde değiştirdiğin ayarın her yere yayılması gerekmez. Ortak klasör kullanıyorsan bu ayrımı hangi kullanıcının onayladığını da görmelisin.

## Kullanım alanları
- Araştırma tablosundan dağılım grafiği hazırlamak.
- Bir makale panelini açık veriyle yeniden çizmek.
- Anatomik ölçüyü şema üzerinde göstermek.
- Renk körlüğüne uygun figür hazırlamak.
- Araştırma ekibinde renk ve etiket kuralını iki makaleye taşımak.
- Panelde çıkarılan bir gözlemin genel sonucu nasıl değiştirdiğini göstermek.
- Üç boyutlu biçimi kitapta kullanılabilecek etiketli çizime dönüştürmek.

## Avantajlar
- **Örnekler doğrulanabilir:** özgün panel, sayı ve düzenlenebilir dosya karşılaştırılıyor.
- **Parça parça kurulabilir;** yalnız gereken beceriyi alabilirsin.
- **Tercih yerel dosyada:** Iris Memory varsayılan olarak kendi bilgisayarında tutuluyor.
- **Yanlış yorumu öğretiyor:** penguen örneği toplu grafikte yönün nasıl tersine döndüğünü gösteriyor; lisans MIT.
- **Yayımlanmış veri geri takip edilebiliyor:** Cell, Nature ve Science örneklerinde özgün panel, sayı ve düzenlenebilir çıktı karşılaştırılıyor.
- **Unutma sınanıyor:** hafıza örneği yalnız kaydetmeyi değil, silinen tercihin ilgisiz figürde geri gelmemesini de denetliyor.
- **Düzenlenebilir çalışma kalıyor:** yalnız PNG vermek yerine 22 proje, renk ve etiketini sonradan değiştirmek isteyen araştırmacıya kaynak veriyor.
- **Çevrimdışı kaynak düşünülmüş:** depo yerelde tutulunca örnek veri, istem ve görselleri başka bir sayfaya bağlı olmadan görebiliyorsun.

## Dezavantajlar
- **Güzel grafik doğru analiz değildir:** test seçimi, sebep-sonuç ve örnekleme kararını denetlemez.
- **Kurulum gerekir:** Python kütüphaneleri, bazı işlerde R ayrıca lazım.
- **Örnek verilerin lisansı değişir;** yayımlanmış görseli yeniden kullanırken izin kontrol et.
- **Anatomik çizim uzman kontrolü ister;** ajan yapıyı yanlış gösterebilir.
- **Ortak tercih karışabilir:** aynı profili kullanan ajanlar kayıtlı stili görebilir; yeni proje için ayrı klasör kullan.
- **Hafıza yanlış tercihi de büyütebilir:** ilk grafikte yapılan kötü eksen seçimi kural sayılırsa sonraki beş figüre yayılır. Onay ekranını gerçekten okumalısın.
- **Dergi biçimi değişebilir:** ölçü, yazı tipi ve renk yayıncının güncel kuralına bağlı; güzel örnek kabul edileceğinin garantisi değildir.
- **Nokta gizlemek hâlâ mümkündür:** çok sayıda gözlem üst üste binince şık çizim, belirsizliği veya yoğunluğu okutmayabilir.
- **Otomatik sayısal kontrol her sonucu kapsamaz:** başka analiz seçimiyle hazırlanan tablo doğru sayıları içerse de araştırma sorusuna yanıt vermeyebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **309** · Fork: **10** · Açık issue/PR: **0** · Son commit: [2026-12-29](https://github.com/JLSteenwyk/iris/commit/893cf1bdb83708a56e788ed7a5b46e806cbc55fa) · Son sürüm: [v2.2.1](https://github.com/JLSteenwyk/iris/releases/tag/v2.2.1) (2026-12-29) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/JLSteenwyk/iris)
- Değerlendirme (2026-12-30): **aktif** — 18 Aralık 2026'da açıldı, 2.2.1 yayımlandı ve açık kayıt görünmüyor. Belgeler incelendi, figür üretilmedi.

## Best practices
- **Senaryo:** Makale grafiği → **Nasıl kullanılır:** Ham kayıt sayısı, eksik veri ve eksenleri önce tabloyla karşılaştır, sonra stili seç.
- **Senaryo:** Renk → **Nasıl kullanılır:** Renkle birlikte nokta şekli veya doğrudan etiket kullan, siyah-beyaz çıktı al.
- **Senaryo:** Hafıza → **Nasıl kullanılır:** `IRIS_MEMORY_DIR` ile proje klasörü ayır, laboratuvar kararını iki örnekte sınamadan paylaşma.
- **Senaryo:** Veri anlatımı → **Nasıl kullanılır:** Grafik istemeden önce satır sayısı, birim, tekrarlar ve bağımsız örnek sayısını yaz. Tekrar edilmiş ölçümü ayrı kişi gibi çizdirme.
- **Senaryo:** Panel planı → **Nasıl kullanılır:** Bir iddia için tek figür seç. Yalnız çizgi yeterliyse anatomi ve süsü ayrı panele taşı; okuyucunun hangi değeri karşılaştıracağını söyle.
- **Senaryo:** Hafıza testi → **Nasıl kullanılır:** Yeni klasörde "çizgiler hafif" tercihini kaydet, ikinci grafikte kullan ve sonra unut. Üçüncü grafikte görünmemesini kontrol et.
- **Senaryo:** Kaynak kontrolü → **Nasıl kullanılır:** Yeniden çizilen paneldeki her sayı için özgün tablo ve satırı aç. Yalnız resme bakıp yaklaşık okunan değerle analiz yapma.
- **Senaryo:** Erişilebilir çıktı → **Nasıl kullanılır:** Kırmızı-yeşil ayrımını renk benzetimi, siyah-beyaz baskı ve ekran okuyucu metniyle sına. Efsaneyi yalnız küçük renk kutusuna bırakma.
- **Senaryo:** Uzman onayı → **Nasıl kullanılır:** Anatomi veya hastalık grafiğini alan araştırmacısına göster. Ajanın doğru organ biçimini seçtiğini, yalnız ekranda hoş durduğunu değil denetlet.

## Alternatifler
- **ggplot2** — R'de grafiğin her katmanını kendin yazacaksan.
- **Matplotlib** — Python veri akışında tam tekrar üretim istiyorsan.
- **PaperDraw** — LaTeX makalesinin bütün figürlerini birlikte planlayacaksan.
- **Plotly** — Bilimsel grafikte noktayı seçip web üzerinde etkileşimli keşif istiyorsan.
- **BioRender** — Hazır biyoloji parçalarıyla kod yazmadan şema hazırlamak yeterliyse.

## Karar özeti
- ✅ **Kullan:** Bilimsel figürü kaynak ve kontrol adımıyla birlikte hazırlamak istiyorsan.
- ❌ **Kullanma:** İstatistik danışmanı, tek tuşla yayın onayı veya uzman kontrolsüz anatomik çizim arıyorsan.
