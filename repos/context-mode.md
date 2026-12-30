# context-mode — Kodlama ajanları için araç çıktılarını yerelde indeksleyen eklenti

**Repo:** https://github.com/mksglu/context-mode · **Dil:** JavaScript · **Lisans:** Elastic License 2.0

## Ne işe yarar?
Context Mode uzun komut çıktılarını proje başına bir SQLite veritabanında tutar. Ajan, örneğin tüm test günlüğünü okumak yerine hata adını arayıp ilgili satırları alabilir.

Araç rehberinde ctx_execute ile toplu çalışma yolu ayrılıyor. Kıyas belgesinde kayıtlı girdilerle çevrimdışı tekrar ve canlı ajan denemeleri de ayrı. İlki aynı yükte çıktı hacmini karşılaştırmaya, ikincisi ajanın ne zaman arama yapmaya karar verdiğini görmeye daha uygun. İlgili dosyalar — [docs/tools.md](https://github.com/mksglu/context-mode/blob/e50fccc267e9628b595dedbc66704bd542ac12c8/docs/tools.md) ve [bench/RESULTS.md](https://github.com/mksglu/context-mode/blob/e50fccc267e9628b595dedbc66704bd542ac12c8/bench/RESULTS.md).

**Kurulum notu.** [package.json](https://github.com/mksglu/context-mode/blob/e50fccc267e9628b595dedbc66704bd542ac12c8/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `node >=24.15.0`. Paketin tanımladığı betikler arasında `build`, `build:release` ve `typecheck` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/mksglu/context-mode/tree/e50fccc267e9628b595dedbc66704bd542ac12c8) GitHub tarafından listelenen 896 dosyanın 11 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `e2e/` (252), `bench/` (177) ve `src/` (149). `e2e/` altında en sık görülen uzantıların dağılımı 160 `.json`, 76 `.mjs` ve 15 `.txt`. Test adlandırmasına uyan 48 kaynak dosyası arasında [tests/0019-cli.test.mjs](https://github.com/mksglu/context-mode/blob/e50fccc267e9628b595dedbc66704bd542ac12c8/tests/0019-cli.test.mjs) ve [tests/0002-store.test.mjs](https://github.com/mksglu/context-mode/blob/e50fccc267e9628b595dedbc66704bd542ac12c8/tests/0002-store.test.mjs) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 6 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/mksglu/context-mode/blob/e50fccc267e9628b595dedbc66704bd542ac12c8/.github/workflows/ci.yml) ve [.github/workflows/weekly.yml](https://github.com/mksglu/context-mode/blob/e50fccc267e9628b595dedbc66704bd542ac12c8/.github/workflows/weekly.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

Uzun bir iş için zaman aşımının çağrıya mı, o çağrıyı başlatan dış araca mı ait olduğunu ayırın. Bir katmanda bekleme süresini uzatmak, üst katmandaki istemcinin daha erken vazgeçmesini engellemeyebilir.

Aynı oturumda iki ayrı projenin günlüklerini arıyorsanız sonuçlarda çalışma dizinini göstermek yararlı olur. İki kod tabanında aynı isimli bir hata sınıfının bulunması çok olağandır.

## Kullanım alanları
- Başarısız testleri hata türüne göre saymak.
- Bir API yanıtından yalnızca değişen alanları çıkarmak.
- Aynı belgeyi farklı sorular için tekrar taramak.

## Avantajlar
- FTS5 araması kurulumdan sonra çevrimdışı çalışır.
- Code Mode ile ajan veriyi işleyip yalnızca hesapladığı sonucu yazdırabilir.
- Proje başına ayrı indeks arama kapsamını daraltır.

## Dezavantajlar
- Node.js 24.15.0 veya üzeri gerekir.
- Ham çıktılar diskte kalır. Günlüklerdeki sırlar da indekse girebilir.
- Eklentinin ölçtüğü bayt azalması toplam token maliyetindeki tasarrufu göstermez.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **44.960** · Fork: **2.960** · Açık issue/PR: **51** · Son commit: [2026-12-28](https://github.com/mksglu/context-mode/commit/7477d88f8c48c28bf9e672254bc431e60c1d8717) · Son sürüm: [v2.2.25](https://github.com/mksglu/context-mode/releases/tag/v2.2.25) (2026-12-25) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/mksglu/context-mode)
- Değerlendirme (2026-12-28): Sık güncelleniyor. Kullandığınız ajanla uyumu örnek bir oturumda ölçün.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/mksglu/context-mode/commits/e50fccc267e9628b595dedbc66704bd542ac12c8/) 2026-12-26 ile 2026-12-30 arasındaki 5 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-30 · e50fccc](https://github.com/mksglu/context-mode/commit/e50fccc267e9628b595dedbc66704bd542ac12c8) — 22 dosyada 58 satır eklenmiş, 31 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `e2e/golden/GP4/timeout-line-names-a-route-that-returns-the-output.json` ve `docs/architecture/modules/04-tools-exec.md`.

- [2026-12-30 · dfc1097](https://github.com/mksglu/context-mode/commit/dfc10970495a5baf1966015ab75ea8c49e6e1c1a) — 2 dosyada 53 satır eklenmiş, 0 satır silinmiş. Değişen dosyalar — `tests/prd9-sandbox.test.mjs` ve `e2e/cases/GP4-execute.e2e.mjs`.

- [2026-12-30 · a83ffa2](https://github.com/mksglu/context-mode/commit/a83ffa2990c9edf24938900ad706f21929f4cdfa) — 8 dosyada 6 satır eklenmiş, 6 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `stats.json` ve `README.md`.

## Best practices

**Arama sonucunu kaynakla karşılaştırma**

context-mode için derleme günlüğüyle önceki çalıştırmanın test özetini aynı sorgu grubuna alın. Küçük bir doğrulama kümesine üç farklı soru koyun. Birinin yanıtı yalnız tek bir yerde bulunsun. İkinci soruda aynı sözcük iki farklı anlamda geçsin. Üçüncü sorunun yanıtı kaynakta hiç bulunmasın. Son örnek özellikle değerlidir. Her isteğe mutlaka bir sonuç veren bir sistem, en yakın metni doğru yanıt gibi gösterebilir. Beklenen boş sonucu da baştan kaydedin.

Bir hata düzeldikten sonra aynı komutu yeniden çalıştırıp eski hata satırının yeni çıktı sanılmadığını doğrulayın. İndeks içinde iki çalışmayı ayıracak bir tarih veya görev etiketi bulunması burada yararlıdır. Uzun bir oturumun sonunda yalnız en son çalıştırmaya ilişkin bir soru sorun. Eski yanıt doğru sözcükleri içerse bile zaman açısından yanlış olabilir. Özellikle raporu başka bir ajana devrediyorsanız kullandığınız kaynakla birlikte çalıştırma sırasını da ekleyin.

- **Senaryo:** Hata ayıklama → **Nasıl kullanılır:** İlk hatayı bulup öncesindeki uyarıları da inceleyin.
- **Senaryo:** Değerlendirme → **Nasıl kullanılır:** Aynı görevi eklenti açık ve kapalıyken deneyip toplam token sayısını karşılaştırın.

**Uygulama örneği.** Bin satırlık bir derleme günlüğünde ilk hata ile en sonda görünen özet farklı dosyalara işaret edebilir. İlk hatayı, hemen önceki komutu ve çıkış kodunu ayrı sorularla aratın. Her yanıtın satırını asıl dosyada bulun. Ajanın bağlamına çok az metin gelmesi ancak bu üç bilgi birlikte geri alınabiliyorsa değerlidir. İkinci bir derlemede aynı hata adını kullanarak eski kaydın karışıp karışmadığını da sınayın.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/mksglu/context-mode/blob/e50fccc267e9628b595dedbc66704bd542ac12c8/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CONTRIBUTING.md](https://github.com/mksglu/context-mode/blob/e50fccc267e9628b595dedbc66704bd542ac12c8/CONTRIBUTING.md) ve [install.md](https://github.com/mksglu/context-mode/blob/e50fccc267e9628b595dedbc66704bd542ac12c8/install.md).

## Alternatifler
Aradığınız hata kodu baştan belliyse ripgrep, JSON alanları sabitse jq doğrudan sonuç verir. Sorunun ikinci ve üçüncü adımlarında hangi terimi arayacağınızı henüz bilmiyorsanız indeksin değeri artar. İlk kayıt maliyetini yalnız ilk sorguya yüklemekle oturum boyunca yapılan aramalara bölmek farklı sonuç verir.

- **ripgrep** — tek seferlik metin aramaları için.
- **jq** — yapısı bilinen JSON verisini süzmek için.

## Karar özeti
- ✅ **Kullan:** Ajanın aynı büyük çıktıya defalarca dönüyorsa.
- ❌ **Kullanma:** Ham çıktıların yerelde saklanması yasaksa.
