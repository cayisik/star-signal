# SpannerCG — kod ajanlarına ekipçe paylaşılan bir kod grafiği sunan Spanner aracı

**Repo:** https://github.com/cloudspannerecosystem/spannercg · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
SpannerCG, bir fonksiyonu kimin çağırdığını ve bir değişikliğin hangi dosyaları etkileyebileceğini kod ajanlarının sorgulayabileceği bir grafikte tutar. Platform ekibi her repoyu bir kez indeksler. Geliştiriciler aynı grafiği eklenti veya MCP üzerinden sorgular. Yetkileri varsa bilgisayarlarına indirmedikleri repolardaki kaynak kodu da görebilirler.

Depo yönetimi belgesi ortak örneğe proje eklemeyi anlatıyor. Kullanım belgesi ise ajanın grafiği nasıl okuduğuna odaklanıyor. Bir geliştiricinin soru sorabilmesi için gereken erişimle yeni depo ekleyecek kişinin yetkilerini ayrı planlayın. İlgili dosyalar — [repo-management.md](https://github.com/cloudspannerecosystem/spannercg/blob/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc/repo-management.md) ve [using-spannercg.md](https://github.com/cloudspannerecosystem/spannercg/blob/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc/using-spannercg.md).

**Kurulum notu.** [package.json](https://github.com/cloudspannerecosystem/spannercg/blob/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `node ^22.16.0 || >=24.0.0`. Bağımlılık bildiriminde `@clack/prompts`, `@google-cloud/spanner`, `commander`, `fast-string-width` ve `fast-wrap-ansi` yer alıyor. Paketin tanımladığı betikler arasında `build`, `dev`, `build:kernel` ve `test` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/cloudspannerecosystem/spannercg/tree/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc) GitHub tarafından listelenen 652 dosyanın 14 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `__tests__/` (275), `src/` (250) ve `codegraph-kernel/` (51). `__tests__/` altında en sık görülen uzantıların dağılımı 236 `.ts`, 8 `.scala` ve 7 `.dart`. Test adlandırmasına uyan 237 kaynak dosyası arasında [__tests__/sync.test.ts](https://github.com/cloudspannerecosystem/spannercg/blob/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc/__tests__/sync.test.ts) ve [__tests__/graph.test.ts](https://github.com/cloudspannerecosystem/spannercg/blob/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc/__tests__/graph.test.ts) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 4 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/cloudspannerecosystem/spannercg/blob/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc/.github/workflows/ci.yml) ve [.github/workflows/terraform.yml](https://github.com/cloudspannerecosystem/spannercg/blob/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc/.github/workflows/terraform.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Ortak bir kütüphanenin API'sini değiştirmeden önce eski imzayı kullanan çağrıları bulmak.
- Ekibe yeni katılan bir geliştiriciye isteğin giriş noktasından veri katmanına giden yolu göstermek.
- Birden çok dil içeren bir projede tanımları ve referansları aynı yerde incelemek.

## Avantajlar
- İndeksleme yükünü her geliştiricinin makinesinde tekrarlamaya gerek kalmaz.
- Desteklenen dillerde SCIP dosyaları derleyicinin doğruladığı referansları grafiğe ekler.
- Tek makinede Spanner Omni ile deneme yapılabilir. Paylaşımlı kurulum için Terraform örnekleri bulunur.

## Dezavantajlar
- Node.js 22.16 veya üstü ve bir Spanner kurulumu gerekir. Bulut seçeneği bütçe ve erişim yönetimi gerektirir.
- Dil desteği ile referans doğruluğu farklıdır. Örneğin Swift dosyaları indekslenir ama README'deki SCIP listesinde Swift yoktur.
- Grafiği güncel tutmak ekibin sorumluluğundadır. Eski bir indeks yeni çağrıları atlayabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **3.939** · Fork: **212** · Açık issue/PR: **64** · Son commit: [2026-12-23](https://github.com/cloudspannerecosystem/spannercg/commit/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc) · GitHub sürümü yok.
- Değerlendirme: aktif ve genç. İlk commitlerden sonraki hızlı değişim döneminde kullanılan CLI sürümünü kaydedin.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/cloudspannerecosystem/spannercg/commits/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc/) 2026-12-02 ile 2026-12-23 arasındaki 10 ayrı güne dağılıyor. Bunların 10 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-22 · 63de825](https://github.com/cloudspannerecosystem/spannercg/commit/63de825867194dbf6646b0db567e529c48710c90) — 2 dosyada 17 satır eklenmiş, 16 satır silinmiş. Değişen dosyalar — `README.md` ve `using-spannercg.md`.

- [2026-12-22 · 0e04548](https://github.com/cloudspannerecosystem/spannercg/commit/0e04548fd3ff957944198db4cb9cccc916210e63) — 2 dosyada 69 satır eklenmiş, 45 satır silinmiş. Değişen dosyalar — `using-spannercg.md` ve `README.md`.

- [2026-12-20 · 5a1d0c5](https://github.com/cloudspannerecosystem/spannercg/commit/5a1d0c51fc56bf24832e9857252b4095f6392a2b) — 2 dosyada 40 satır eklenmiş, 2 satır silinmiş. Değişen dosyalar — `__tests__/scip-adapter.test.ts` ve `src/extraction/scip-adapter.ts`.

## Best practices

**Arama sonucunu kaynakla karşılaştırma**

SpannerCG için bir işlev tanımı, aynı adı taşıyan ikinci bir işlev ve henüz eklenmemiş bir çağrı iyi örneklerdir. Küçük bir doğrulama kümesine üç farklı soru koyun. Birinin yanıtı yalnız tek bir yerde bulunsun. İkinci soruda aynı sözcük iki farklı anlamda geçsin. Üçüncü sorunun yanıtı kaynakta hiç bulunmasın. Son örnek özellikle değerlidir. Her isteğe mutlaka bir sonuç veren bir sistem, en yakın metni doğru yanıt gibi gösterebilir. Beklenen boş sonucu da baştan kaydedin.

Bir sonraki turda metnin sırasını değiştirmeden yalnız başlığını veya çevresindeki açıklamayı düzenleyin. Yanıtın içerdiği asıl bilgi kayboluyorsa eşleşme beklediğinizden çok bağlama dayanıyor olabilir. Bir kere bulunan doğru örnekten bütün koleksiyon için sonuç çıkarmayın. On örneğin sekizinde doğru parçayı bulup bu sekiz parçadan altısını eksiksiz getiren bir akışta kullanıcıya tam ulaşan sonuç sayısı altıdır. Bulma oranıyla son çıktının doğruluğunu ayrı tutmanız, iyileştirmeyi aramada mı yoksa metnin hazırlanışında mı yapmanız gerektiğini gösterir.

- **Senaryo:** Pilot → **Nasıl kullanılır:** Spanner Omni ile küçük bir repoyu indeksleyin. Çağıranlarını bildiğiniz bir fonksiyonun sonuçlarını editörünüzle karşılaştırın.
- **Senaryo:** Java ve Python birlikte → **Nasıl kullanılır:** CI içinde her dil için ayrı SCIP çıktısı oluşturun ve iki dosyayı aynı indeksleme işlemine verin.
- **Senaryo:** Sürüm geçişi → **Nasıl kullanılır:** Birleştirme sonrası grafiği sync ile yenileyin. Yeni eklenen bir çağrının sorguda göründüğünü kontrol edin.

**Uygulama örneği.** İki pakette aynı adlı işlev oluşturup yalnız birini çağıran küçük bir örnek seçin. Grafiğin gösterdiği çağıranları kaynak satırlarıyla karşılaştırın. İşlevlerden birinin adını değiştirdikten sonra eski düğümün ne kadar süre görünür kaldığını ölçün. Paylaşılan grafikte doğru yanıtın hangi commit için geçerli olduğu önemlidir. Ekip arkadaşınız başka dalda çalışıyorsa aynı sorgu farklı sonuç vermelidir.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/cloudspannerecosystem/spannercg/blob/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CHANGELOG.md](https://github.com/cloudspannerecosystem/spannercg/blob/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc/CHANGELOG.md) ve [CONTRIBUTING.md](https://github.com/cloudspannerecosystem/spannercg/blob/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc/CONTRIBUTING.md).

## Alternatifler
Yerel referans aramasını küçük bir kontrol kümesi olarak kullanın. Aynı çağrı zincirini iki depoya böldüğünüzde ortak grafiğin hangi ek bağlantıları yakaladığını gözleyin. CodeGraph ve SpannerCG arasındaki kararınızda bu kazanımı veri yenileme ve paylaşılan altyapı gideriyle birlikte değerlendirin.

- **CodeGraph** — SpannerCG'nin türetildiği projeyi yerel kod keşfi için değerlendirin.
- **Editörün referans araması** — yalnızca açık projedeki bir sembolün kullanımlarını arıyorsanız daha az kurulum gerektirir.

## Karar özeti
- ✅ **Kullan:** Birden fazla ekibin ajanları aynı kod tabanlarını sorguluyorsa ve ortak indeksi güncel tutacak bir ekibin varsa.
- ❌ **Kullanma:** Tek bir yerel repoda çalışıyorsan veya ihtiyaç duyduğun dilde derleyici doğrulaması bulunmuyorsa.
