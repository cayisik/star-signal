# playwright-cli — kodlama ajanları için Playwright tarayıcı kontrol CLI’si

**Repo:** https://github.com/microsoft/playwright-cli · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
Playwright CLI, ajanın terminal komutlarıyla gerçek bir tarayıcı açıp sayfayı incelemesini, tıklama/yazma yapmasını, snapshot ve ekran görüntüsü almasını sağlar. Kayıt özelliği kullanıcı eylemlerini Playwright koduna dönüştürebilir; trace, console, network istekleri, video ve birden çok tarayıcı oturumu da yönetilebilir. Playwright test runner’ın kendisi değil; ajanla etkileşimli tarayıcı denetimi için ayrı bir CLI’dir.

**Kurulum notu.** [package.json](https://github.com/microsoft/playwright-cli/blob/030f1f2d2e9462631507ec8a4957d79d5f9ae5c5/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `node >=20`. Bağımlılık bildiriminde `playwright` ve `playwright-core` yer alıyor. Paketin tanımladığı betikler arasında `test` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/microsoft/playwright-cli/tree/030f1f2d2e9462631507ec8a4957d79d5f9ae5c5) GitHub tarafından listelenen 36 dosyanın 12 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `skills/` (11), `.github/` (8) ve `.claude/` (3). `skills/` altında en sık görülen uzantıların dağılımı 11 `.md`. Test adlandırmasına uyan 1 kaynak dosyası arasında [tests/integration.spec.ts](https://github.com/microsoft/playwright-cli/blob/030f1f2d2e9462631507ec8a4957d79d5f9ae5c5/tests/integration.spec.ts) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 7 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/microsoft/playwright-cli/blob/030f1f2d2e9462631507ec8a4957d79d5f9ae5c5/.github/workflows/ci.yml) ve [.github/workflows/publish.yml](https://github.com/microsoft/playwright-cli/blob/030f1f2d2e9462631507ec8a4957d79d5f9ae5c5/.github/workflows/publish.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Kodlama ajanıyla web uygulamasının kullanıcı akışlarını hızlıca etkileşimli test etmek
- Hataları ekran görüntüsü, console, network ve trace ile incelemek
- Tarayıcıdaki eylemleri tekrar kullanılabilir Playwright koduna kaydetmek
- Mobil görünüm, reduced-motion ve renk şeması gibi ortamları denemek
- Birden çok tarayıcı oturumunu izlemek ve gerektiğinde görsel olarak devralmak

## Avantajlar
- CLI çağrıları ve seçilebilir snapshot’lar, büyük erişilebilirlik ağaçlarını her seferinde ajanın bağlamına taşımaktan kaçınmayı hedefliyor
- Kurulumdan sonra `playwright-cli install --skills` ile ajan becerileri eklenebiliyor; skill kurmadan da `--help` üzerinden kullanım mümkün
- Headless varsayılan, isteğe bağlı headed mod; isimli oturumlar farklı projeleri ayırabiliyor
- Browser kontrolünün yanında trace, video, request/console inceleme ve ekran görüntüsü almayı tek arayüzde sunuyor
- Playwright ekosisteminin resmî Microsoft reposu ve Apache-2.0 lisansı

## Dezavantajlar
- **CLI ≠ kalıcı test paketi:** Hızlı keşif ve QA için uygun; üretimde tekrar çalıştırılacak testler için Playwright Test ile testleri repoya yazıp CI’da çalıştırmak daha doğru
- Node.js 18+ ve ajan/terminal kurulumu gerekiyor; global kurulum, sürüm güncelleme ve tarayıcı uyumluluğu yönetimi var
- Repo v0.1.x sürüm serisinde; paket bağımlılıkları `playwright` ve `playwright-core` için `1.64.0-alpha` sürümü sabitliyor. Pre-release bağımlılığı sürüm kararlılığı açısından kontrol edilmeli
- Oturum çerezleri ve storage, tarayıcı oturumu açıkken komutlar arasında korunuyor; `--persistent` ile kapanıştan sonra da diske yazılıyor. Gerçek hesaplarda ayrı profil ve veri temizleme politikası kullan
- Uzak sayfa içerikleri ajana güvenilmeyen veri olarak sunulmalı; sayfadaki talimatları körlemesine uygulama ve hassas hesaplarda yazma/ödeme gibi işlemleri insan onayı olmadan yaptırma
- **Bilinen açık issue:** Attach işleminin yarı başlatılmış sayfada `page.title()` beklerken zaman aşımı olmadan takılabildiği raporlanmış

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **16.143** · Fork: **1.022** · Açık issue/PR: **0** · Son commit: **2026-12-21** · Son sürüm: **v0.1.27** (2026-12-17) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit 2026-12-21, son sürüm 2026-12-17 (v0.1.27, 2026-12-17) ve açık issue/PR 0; düzenli sürüm temposu sürüyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/microsoft/playwright-cli/commits/030f1f2d2e9462631507ec8a4957d79d5f9ae5c5/) 2026-11-10 ile 2026-12-29 arasındaki 15 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-29 · 030f1f2](https://github.com/microsoft/playwright-cli/commit/030f1f2d2e9462631507ec8a4957d79d5f9ae5c5) — 3 dosyada 26 satır eklenmiş, 18 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `package-lock.json` ve `README.md`.

- [2026-12-28 · 4a46fe9](https://github.com/microsoft/playwright-cli/commit/4a46fe96b342ef79565c8c78d6cff89e819c0684) — 5 dosyada 5 satır eklenmiş, 5 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `.github/workflows/agent-release.yml` ve `.github/workflows/agent-review.yml`.

## Best practices
- **Hızlı smoke test:** İsimli session aç, sayfanın snapshot’ını al, kritik akışı çalıştır ve başarılı/başarısız durumların ekran görüntüsünü kaydet.
- **Tekrarlanabilir test:** CLI ile akışı keşfet/kaydet; üretilen kodu gözden geçirip Playwright Test dosyasına dönüştür ve CI’da çalıştır.
- **Hata ayıklama:** Önce console, request ve trace çıktısını topla; snapshot çok büyükse `--depth` veya `find` ile ilgili bölgeyi sınırla.
- **Hassas hesap:** Her proje için ayrı session/profile kullan; mümkünse geçici profilde kal, `--persistent` seçeneğini yalnızca gerekliyse aç ve sonunda `delete-data` uygula.
- **Üretim yayını:** Agent eylemlerini önce staging’de test et; form gönderme, silme veya satın alma gibi geri alınamaz adımlarda açık insan onayı koy.

**Uygulama örneği.** Yerel bir alışveriş sepetinde ürünü ekleme ve sayfayı yenileme komutlarını ayrı çalıştırın. Sepet boşalıyorsa önce iki çağrının aynı tarayıcı oturumuna bağlandığını doğrulayın. Aynı testi temiz profilde yeniden başlatıp önceki çalışmadan kalan çerezlerin sonucu gizlemediğine bakın.

İlgili kaynak — [playwright.config.ts](https://github.com/microsoft/playwright-cli/blob/030f1f2d2e9462631507ec8a4957d79d5f9ae5c5/playwright.config.ts).

## Alternatifler

- **[jev-ultrafast](https://star-signal.winternai.workers.dev/repos/jev-ultrafast/)** — Ekrana bakmadan, numaralı sayfa elemanları arasından seçim yapan hızlı web ajanı.
- **[playwright-mcp](https://star-signal.winternai.workers.dev/repos/playwright-mcp/)** — MCP üzerinden Playwright tarayıcı otomasyonu.
- **[ui-harness](https://star-signal.winternai.workers.dev/repos/ui-harness/)** — Chrome ve yerel Mac uygulamalarını MCP üzerinden yöneten araç.

## Karar özeti
- ✅ **Kullan:** Kodlama ajanının yerel/staging web uygulamasını tarayıcıda açıp test etmesi, incelemesi ve kanıt toplaması gerekiyorsa.
- ❌ **Kullanma:** Tek başına kalıcı CI test paketi, güçlü güvenlik sınırı veya tamamen deterministik browser otomasyonu bekliyorsan.
