# PaperDraw — LaTeX makaleleri için şekil ve tablo hazırlayan ajan iş akışı

**Repo:** https://github.com/xzx34/PaperDraw · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
PaperDraw, LaTeX ile yazılan akademik makaleye şekil ve tablo hazırlayan bir ajan iş akışıdır. Makalenin ilk ana şekli için dört ayrı çizer bağımsız taslak yapar, sen birini seçersin. Seçilen taslak düzeltilir, bir kez denetlenir ve makaleye yerleştirilir. Kalan grafik ve tablolar aynı renk ve yazı düzenine uyar. Claude Code ve Codex ile çalışır.

Akış önce bütün makaleyi değil, ana şekli kesinleştirir. Dört çizer aynı metin ve veriyi alır, birbirlerinin taslağını görmez. Bir taslak seçildikten sonra kalan grafikler onun yazı ve renk düzenine göre planlanır. Böylece birinci şeklin süslü, ikinci grafiğin ise başka bir dergiden alınmış gibi durması azaltılır.

Web sayfası, Python betiği veya LaTeX tablosu çizim için kullanılabilir. Seçimin yalnız ekranda değil, makaledeki gerçek basım genişliğinde yapılması istenir. Bu ayrıntı küçük harfleri büyük önizlemede kaçırmamak için önemlidir.

## Kullanım alanları
- Yöntemi anlatan ana şekli hazırlamak.
- Deney sonuçlarını grafik veya tabloya dönüştürmek.
- Bütün makalede ortak renk ve yazı kullanmak.
- Ek bölümündeki dağınık görselleri düzenlemek.
- Farklı modellerin tasarım önerilerini karşılaştırmak.
- İki yöntemin ölçüm sonuçlarını aynı eksende gösterecek şekli tartışmak.
- Aynı verinin tabloya mı grafiğe mi daha uygun olduğunu görmek.
- Eski makalede tekrar eden grafik türlerini temizlemek.

## Avantajlar
- **Son seçim insanda:** ajan tek tasarımı dayatmak yerine dört seçenek gösteriyor.
- **Makaleyi bütün görür:** şekiller ayrı ayrı güzel olmak yerine birlikte planlanıyor.
- **Görevler ayrılmış:** çizim, kontrol ve yerleştirme farklı çağrılarda yapılıyor.
- **Zevk ayarlanabilir:** renk, yazı ve yoğunluk kurallarını değiştirebilirsin.
- **Apache 2.0 lisanslı.**
- **Taslaklar bağımsız:** ajanlar birbirini kopyalamadan farklı içerik ve düzen önerebiliyor. İnsan seçimi, yalnız en parlak renkten daha geniş bir karara dönüşüyor.
- **Kaynak komutu saklanıyor:** şekli yeniden oluşturan komut, resimle ve açıklama metniyle birlikte LaTeX dosyasına yerleşiyor.
- **Düzeltme kapsamı belli:** seçilen çizim önce yazar notuyla, sonra renk, katman ve ayrıntı görevleriyle ayrı ayrı geliştirilebiliyor.
- **Ek bölümü yalın tutuluyor:** bütün görseller için aynı dört çizer maliyeti istenmiyor; ek şekiller daha kısa yoldan hazırlanabiliyor.
- **Yazarla konuşma ayrı tutuluyor:** ana sohbet görsellerin karar geçmişini saklarken çizen ajan yalnız gerekli metni alıyor. Uzun düzeltmelerde eski, alakasız çizim komutlarının yeni resme karışması azalıyor.

## Dezavantajlar
- **Çok model çağrısı:** dört taslak ve düzeltmeler kotayı veya API ücretini artırır.
- **Tek kontrol yetmeyebilir:** yanlış eksen, ters ok veya hatalı sayı gözden kaçabilir.
- **Hazır makale bekler:** yöntem ve sonuçlar belirsizse şekil yalnız belirsizliği süsler.
- **Kurulum ister:** Python 3.10+, Chrome/Chromium ve çalışan LaTeX düzeni gerekir.
- **Tekrar üretim güçleşebilir:** ajan çizimi her çalıştırmada farklı olabilir; veri grafiğinde kaynak kodu saklamak önemli.
- **Dergi kuralı garantisi yok:** yazı boyu, renk ve yapay zekâ bildirim koşullarını sen kontrol etmelisin.
- **Dört taslak dört kez aynı hatayı verebilir:** farklı renkler, hepsinin yanlış veri birimini okuduğunu gizleyebilir. Bağımsız çizim gerçek kontrol değildir.
- **Örnek görsellerin hakkı önemli:** referans şekli stil öğrenmek için kullanırken başka makalenin çizimini birebir taşımamalısın. Yayıncı izni ayrı konu olabilir.
- **Son dakikada çalıştırmak pahalıdır:** yöntem metni değişince ana şekil, tablo ve açıklama birlikte eskir. Teslim gününde yeni yöntem eklemekle iyi sonuç beklenmez.
- **Tek seçilen stil tekrar edebilir:** ana şekilden alınan renkler, doğru grafik türünü seçmenin yerine geçmez. Çizgi, çubuk ve tablo aynı görünsün diye okunabilirlikten vazgeçme.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.327** · Fork: **72** · Açık issue/PR: **1** · Son commit: [2026-12-23](https://github.com/xzx34/PaperDraw/commit/a35dad39ad33a7f6e1b14fcfeea69d45e2c4a09d) · Son sürüm: [v1.1](https://github.com/xzx34/PaperDraw/releases/tag/v1.1) (2026-12-23) · Son push: 2026-12-23 · Arşiv: hayır · [GitHub](https://github.com/xzx34/PaperDraw)
- Değerlendirme (2026-12-30): **aktif, küçük ekip** — 16 Aralık 2026'da açıldı, 1.1 yayımlandı, son değişiklik 23 Aralık. README incelendi, makale üzerinde denenmedi.

## Best practices
- **Senaryo:** Ana şekil → **Nasıl kullanılır:** Dört taslağı makaledeki gerçek genişlikte ve siyah-beyaz çıktıda karşılaştır.
- **Senaryo:** Deney grafiği → **Nasıl kullanılır:** Her sayıyı ve ekseni özgün CSV ile ikinci bir kişiye kontrol ettir; çizim kodunu da sakla.
- **Senaryo:** Bütçe → **Nasıl kullanılır:** Önce tek şekille dene ve harcamayı ölç, sonra tüm makaleyi planlat.
- **Senaryo:** Teslim → **Nasıl kullanılır:** Temiz bir LaTeX derlemesi yap, şekil atıflarını ve derginin yapay zekâ kuralını kontrol et.
- **Senaryo:** Hazırlık → **Nasıl kullanılır:** Tek sayfalık şekil planında iddia, veri, ölçü birimi ve okuyucunun birinci olarak fark etmesi gereken sonucu yaz. Ajanlara aynı belgeyi ver.
- **Senaryo:** Taslak seçimi → **Nasıl kullanılır:** Dört çizimi yalnız renklerine göre puanlama. Makalede bir paragraf okumadan şeklin yöntemi doğru anlatıp anlatmadığını bağımsız okura sor.
- **Senaryo:** Veri grafiği → **Nasıl kullanılır:** Uç değer, belirsizlik ve sıfır noktasını yazdır. Aynı grafiği CSV'den yeniden oluşturup gözle çizilmiş sayı bulunmadığını doğrula.
- **Senaryo:** Son basım → **Nasıl kullanılır:** PDF'yi normal boyutta ve siyah-beyaz çıktıda aç. Atıf, tablo açıklaması ve eksen birimlerini ayrı kişi tekrar okusun.
- **Senaryo:** Hata notu → **Nasıl kullanılır:** "Daha güzel yap" yerine hangi yargının yanlış anlaşıldığını ve hangi verinin görünmediğini yaz. Çizim tasarımını ajanın seçmesine izin verirken doğruluk ölçüsünü sen belirle.

## Alternatifler
- **Matplotlib** — Veri grafiğini kodla ve birebir yeniden üretmek istiyorsan.
- **PGFPlots** — Grafiğin doğrudan LaTeX içinde kalmasını istiyorsan.
- **Inkscape** — Şemayı kendin, tam denetimle çizeceksen.
- **Figma** — Grafiği tamamen insan seçimiyle ve adım adım çizmek istiyorsan.
- **TikZ** — Makale içi şemanın kaynağını LaTeX'te tutmak ve elle ayarlamak yeterliyse.

## Karar özeti
- ✅ **Kullan:** Bitmeye yakın bir LaTeX makalesinde görsel bütünlük istiyor ve taslakları kendin seçeceksen.
- ❌ **Kullanma:** Yalnız bir grafik gerekiyorsa, model ücreti istemiyorsan veya sayıları denetleyecek zamanın yoksa.
