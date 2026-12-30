# Satoshi Portal — 2009’u canlandıran retro terminalde Satoshi rolündeki yerel modelle sohbet

**Repo:** https://github.com/JusticeGate/satoshi-portal · **Dil:** HTML · **Lisans:** MIT

## Ne işe yarar?
Satoshi Portal, 3 Ocak 2009’da geçen kurgusal bir Bitcoin sohbeti sunar. Modeli indirmeden çevrimdışı arşivden yanıt alabilir veya cihazda çalışan SmolLM2 ile konuşabilirsiniz.

Bilgi dosyasında findNotes, notesFor ve archiveAnswer adımlarını ana pencereden bağımsız okuyabilirsiniz. Böylece yerel notlar arasında eşleşme bulunmasıyla modelin yeni cümle üretmesi arasındaki fark açıklanabilir. Kaynak doğrulamasında önce eşleşen notun tarihine dönün. İlgili dosyalar — [assets/knowledge.js](https://github.com/JusticeGate/satoshi-portal/blob/a7e4e20556443fb29b0529ff52bc5e22c694f75c/assets/knowledge.js) ve [main.js](https://github.com/JusticeGate/satoshi-portal/blob/a7e4e20556443fb29b0529ff52bc5e22c694f75c/main.js).

**Depo yapısı.** [İncelenen sürümde](https://github.com/JusticeGate/satoshi-portal/tree/a7e4e20556443fb29b0529ff52bc5e22c694f75c) GitHub tarafından listelenen 16 dosyanın 8 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `.github/` (2), `assets/` (2) ve `docs/` (2). `.github/` altında en sık görülen uzantıların dağılımı 2 `.yml`. GitHub Actions için 2 iş akışı tanımı var. [.github/workflows/check.yml](https://github.com/JusticeGate/satoshi-portal/blob/a7e4e20556443fb29b0529ff52bc5e22c694f75c/.github/workflows/check.yml) ve [.github/workflows/windows.yml](https://github.com/JusticeGate/satoshi-portal/blob/a7e4e20556443fb29b0529ff52bc5e22c694f75c/.github/workflows/windows.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

Küçük model indirilmeden önce çevrimdışı arşivin sınırlarını belirleyin. Sonraki ziyarette model tarayıcıda saklanmış olabilir. İki farklı bilgisayarda ilk açılışı karşılaştırırken bu farkı gözden kaçırmayın.

Öğrencilerden modelin yazdığı ifadeyi tarihsel bir kaynak olarak göstermemelerini isteyin. Bir iddia doğrulanamıyorsa anlatının kurgusal kısmında bırakın ve belgeden alınan ifadeleri ayrıca işaretleyin.

## Kullanım alanları
- Bitcoin’in ilk dönemini sınıfta canlandırmak.
- Teknik makale hakkında soru sormak.
- Arşiv yanıtlarıyla model yanıtlarını karşılaştırmak.
- Telefonda küçük bir dil modeli denemek.

## Avantajlar
- Web sürümü kurulum gerektirmez.
- Model indirmeden önce izin ister.
- Tarayıcı modeli sonraki ziyaretler için saklar.
- Windows için taşınabilir sürüm de vardır.

## Dezavantajlar
- Üretilen yanıtlar tarihsel alıntı olarak kullanılamaz.
- Web modeli telefonda yaklaşık 182 MB, bilgisayarda 273–388 MB indirir.
- Sohbet geçmişi uygulama kapandıktan sonra kalır.
- Windows dosyaları imzasızdır ve SmartScreen uyarı verebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **115** · Fork: **20** · Açık issue/PR: **0** · Son commit: [2026-12-27](https://github.com/JusticeGate/satoshi-portal/commit/ef53af0600bc00f47e28f90fdc174bd97839e6d9) · Son sürüm: [v0.1.0](https://github.com/JusticeGate/satoshi-portal/releases/tag/v0.1.0) (2026-12-22) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/JusticeGate/satoshi-portal)
- Değerlendirme (2026-12-27): aktif, erken sürüm. Web ve Windows seçenekleri belgelenmiş.

**Geliştirme geçmişi.** [Ana dalda incelenen 15 kayıt](https://github.com/JusticeGate/satoshi-portal/commits/a7e4e20556443fb29b0529ff52bc5e22c694f75c/) 2026-12-21 ile 2026-12-29 arasındaki 4 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

- [2026-12-29 · a7e4e20](https://github.com/JusticeGate/satoshi-portal/commit/a7e4e20556443fb29b0529ff52bc5e22c694f75c) — 7 dosyada 471 satır eklenmiş, 43 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `assets/knowledge.js` ve `index.html`.

- [2026-12-27 · ef53af0](https://github.com/JusticeGate/satoshi-portal/commit/ef53af0600bc00f47e28f90fdc174bd97839e6d9) — 3 dosyada 4 satır eklenmiş, 12 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `SECURITY.md` ve `package.json`.

- [2026-12-22 · 28ab6bb](https://github.com/JusticeGate/satoshi-portal/commit/28ab6bb243a2907d1e51c6a226dca93e06063383) — 3 dosyada 7 satır eklenmiş, 7 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `README.md` ve `SECURITY.md`.

## Best practices

**Yanıtın dayanağını izleme**

Satoshi Portal için dönemden bir tarih, tartışmalı bir görüş ve daha sonra ortaya çıkan bir kavram seçin. İncelemede kullanacağınız kısa metnin üç özelliğini önceden yazın. Değişmemesi gereken bir olgu, yorum yapılabilecek bir görüş ve kaynakta hiç geçmeyen bir iddia seçin. İlkinde tam doğruluk, ikincisinde gerekçenin anlaşılır olması, üçüncüsünde ise bilginin eksik olduğunun belirtilmesi gerekir. Aynı ölçüyü üçüne birden uygulamak akıcı bir cevabı olduğundan güvenilir gösterebilir.

İkinci değerlendirmede metnin yalnız sırasını değiştirin. İlk paragraf sona taşındığında değerlendirme bütünüyle değişiyorsa aracın hangi bölüme ağırlık verdiğini araştırın. İki çıktıyı yan yana koyup değişen her iddiayı kaynak cümleye bağlayın. Destek bulamadığınız ayrıntıları sonraki taslağa taşımayın. Ekip çalışmasında iki okuyucunun önce birbirinden bağımsız yorum yazması yararlı olur. Ardından anlaşamadıkları örneği seçip hangi kanıtı farklı yorumladıklarını tartışabilirsiniz. Bu küçük çalışma özellikle tek bir puana veya tek bir model yanıtına gereğinden fazla ağırlık verilmesini önler.

- **Senaryo:** Kısıtlı bağlantı → **Nasıl kullanılır:** İlk ekranda N ile arşivde kalın. Başlamış indirmeyi `/cancel` ile durdurun.
- **Senaryo:** Ders → **Nasıl kullanılır:** Aynı soruyu iki modda sorun ve iddiaları özgün makaleyle karşılaştırın.
- **Senaryo:** Ortak tarayıcı → **Nasıl kullanılır:** Oturum sonunda `/unlink` ile geçmişi ve önbellekteki modeli silin.

**Uygulama örneği.** Bir öğrenciye tarihsel metinde karşılığı bulunan bir soru, diğerine 2009 sonrasında yaşanmış bir olay verin. Önce arşiv yanıtlarını, sonra yerel modelin ürettiği metni kaydedin. İkinci soruya kendinden emin bir yanıt gelmesi tarihsel tutarlılık için uyarıdır. Sınıfta her cümlenin yanına belge, yorum veya kurgu etiketi koyun. Terminalin görsel gerçekçiliği kaynağın niteliğini değiştirmez.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/JusticeGate/satoshi-portal/blob/a7e4e20556443fb29b0529ff52bc5e22c694f75c/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [SECURITY.md](https://github.com/JusticeGate/satoshi-portal/blob/a7e4e20556443fb29b0529ff52bc5e22c694f75c/SECURITY.md).

## Alternatifler
Tarihsel bir alıntıya ihtiyacınız varsa yayımlanmış arşivden belge tarihini doğrulayın. Farklı küçük modellerin nasıl yanıt verdiğini araştırıyorsanız Ollama ile model seçimini kendiniz yapabilirsiniz. Portalın katkısı iki işi döneme özgü bir anlatı içinde buluşturmasıdır. Öğrencilerin arayüz ile kaynağı karıştırmadığından emin olun.

- **Satoshi Nakamoto Institute** — yayımlanmış yazıları kaynaklarından incelemek için.
- **Ollama** — yerel sohbet modelini kendiniz seçmek için.

## Karar özeti
- ✅ **Kullan:** Bitcoin tarihini kurgusal bir sohbet üzerinden keşfetmek istiyorsan.
- ❌ **Kullanma:** Doğrulanabilir tarihsel alıntılar veya yatırım tavsiyesi arıyorsan.
