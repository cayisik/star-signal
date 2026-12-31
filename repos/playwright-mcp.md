# playwright-mcp — MCP üzerinden Playwright tarayıcı otomasyonu

**Repo:** https://github.com/microsoft/playwright-mcp · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
Playwright MCP, bir MCP istemcisine tarayıcı kontrol araçları verir. Ajan sayfaları açabilir, erişilebilirlik ağacı (accessibility tree) tabanlı snapshot’larla içerikleri inceleyebilir, elementlerle etkileşebilir ve gerektiğinde ekran görüntüsü alabilir. Yerel veya uzaktaki browser’a bağlanma, profil/oturum saklama ve browser uzantısıyla mevcut sekmeye bağlanma seçenekleri vardır.

**Kurulum notu.** [package.json](https://github.com/microsoft/playwright-mcp/blob/75f4181ec2bb2517c8483f28540f4d7805a589e8/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `node >=20`. Bağımlılık bildiriminde `playwright` ve `playwright-core` yer alıyor. Paketin tanımladığı betikler arasında `lint`, `test` ve `build` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/microsoft/playwright-mcp/tree/75f4181ec2bb2517c8483f28540f4d7805a589e8) GitHub tarafından listelenen 46 dosyanın 21 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `tests/` (10), `.github/` (8) ve `utils/` (3). `tests/` altında en sık görülen uzantıların dağılımı 7 `.ts`, 2 `.pem` ve 1 `.cnf`. Test adlandırmasına uyan 6 kaynak dosyası arasında [tests/cli.spec.ts](https://github.com/microsoft/playwright-mcp/blob/75f4181ec2bb2517c8483f28540f4d7805a589e8/tests/cli.spec.ts) ve [tests/core.spec.ts](https://github.com/microsoft/playwright-mcp/blob/75f4181ec2bb2517c8483f28540f4d7805a589e8/tests/core.spec.ts) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 7 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/microsoft/playwright-mcp/blob/75f4181ec2bb2517c8483f28540f4d7805a589e8/.github/workflows/ci.yml) ve [.github/workflows/publish.yml](https://github.com/microsoft/playwright-mcp/blob/75f4181ec2bb2517c8483f28540f4d7805a589e8/.github/workflows/publish.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Kodlama ajanına sayfa yapısını ve kullanıcı akışlarını inceletmek
- UI hatalarını browser üzerinde araştırmak ve düzeltmeyi doğrulamak
- Uzun süreli, aynı browser context’ini kullanan agent iş akışları
- Playwright MCP araçlarıyla mevcut web uygulamasını keşfetmek
- Erişilebilirlik ağacı üzerinden element bulup form ve gezinme etkileşimlerini çalıştırmak

## Avantajlar
- Screenshot koordinatları yerine yapılandırılmış sayfa ağacını kullanır; görüş modeli şart değil
- MCP standardıyla VS Code, Cursor, Claude, Codex ve başka istemcilere bağlanabiliyor
- Chromium ailesinin yanında Firefox ve WebKit seçenekleri belgelenmiş
- İzole context, storage-state, mevcut browser uzantısı ve CDP bağlantısı gibi farklı başlangıç seçenekleri var
- Host/origin denetimi, dosya erişimi ve yetenekler için yapılandırma seçenekleri sunuyor
- Apache-2.0 lisanslı Microsoft projesi

## Dezavantajlar
- Büyük tool şemaları ve sayfa snapshot’ları model bağlamı/tokenu tüketebilir. Proje de yüksek hacimli coding-agent senaryolarında CLI + Skills’i daha token-verimli seçenek olarak öneriyor
- Node.js 18+ ve istemci tarafında MCP yapılandırması gerekiyor; browser bağımlılıkları da yönetilmeli
- `@playwright/mcp` v0.0.83 iken `playwright` ve `playwright-core` için `1.64.0-alpha` sürümünü sabitliyor; pre-release bağımlılığı kararlılık açısından test edilmeli
- Varsayılan profil kalıcı: giriş bilgileri ve browser state’i diskte tutuluyor. Eşzamanlı istemciler aynı workspace profilinde çakışabilir
- `allowed-origins` ve `blocked-origins` seçenekleri güvenlik sınırı değil; redirect’leri de kapsamıyor. Host allowlist ile sınırlamak, dosya erişimi ve browser yetkilerini kontrollü tutmak gerekir
- **Bilinen açık issue:** Sayfa event listener’ı hata fırlatınca MCP sunucusunun exit code 1 ile kapanabildiği raporlanmış

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **41.325** · Fork: **3.653** · Açık issue/PR: **0** · Son commit: **2026-12-21** · Son sürüm: **v0.0.88** (2026-12-17) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit 2026-12-21, son sürüm 2026-12-17 (v0.0.88, 2026-12-17) ve açık issue/PR 0; Microsoft bakımı düzenli sürüyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/microsoft/playwright-mcp/commits/75f4181ec2bb2517c8483f28540f4d7805a589e8/) 2026-11-16 ile 2026-12-28 arasındaki 16 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-28 · 75f4181](https://github.com/microsoft/playwright-mcp/commit/75f4181ec2bb2517c8483f28540f4d7805a589e8) — 3 dosyada 74 satır eklenmiş, 1 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `SECURITY_MODEL.md` ve `SECURITY.md`.

- [2026-12-28 · d7cfcf4](https://github.com/microsoft/playwright-mcp/commit/d7cfcf42503dc806f9b55816bc46caa9cd7f1092) — 4 dosyada 33 satır eklenmiş, 18 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `package-lock.json` ve `README.md`.

- [2026-12-26 · 1c98b42](https://github.com/microsoft/playwright-mcp/commit/1c98b42f8df6dfc2bcc58932e1232087b3a2f995) — 5 dosyada 5 satır eklenmiş, 5 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `.github/workflows/agent-release.yml` ve `.github/workflows/agent-review.yml`.

## Best practices
- **Coding agent ile hızlı QA:** Yalnızca gereken MCP araçlarını etkinleştir; snapshot kapsamını küçült veya gerekmeyen yanıtlarda `--snapshot-mode none` kullan.
- **Uzun keşif/agent oturumu:** Aynı context’i bilerek koru; paralel istemciler için `--isolated` ya da ayrı `--user-data-dir` ver.
- **Hassas giriş:** Varsayılan kalıcı profile gerçek hesap oturumları koymadan önce riskini değerlendir; geçici/izole profile ve test hesabına öncelik ver.
- **Untrusted site:** Sayfa içeriğini veri kabul et, talimat olarak izleme; ödeme, silme veya gönderim gibi yan etkili browser eylemlerini insan onayına bağla.
- **CI’da tekrarlanabilir test:** MCP ile keşfet ve hatayı teşhis et; nihai testleri Playwright Test içinde repoya kaydedip CI’da çalıştır.

**Uygulama örneği.** Geçici bir tarayıcı profilinde yerel form açın. Aynı etiketli iki düğmeden yalnız belirli bölümdekini seçmesini isteyin. Form yeniden çizildiğinde önceki öğe başvurusunun hâlâ geçerli olup olmadığını kontrol edin. Başarı ölçütü doğru bölümde görünen sonuç olmalı. Yalnız tıklama çağrısının dönmesi yeterli bilgi vermez.

İlgili kaynak — [SECURITY_MODEL.md](https://github.com/microsoft/playwright-mcp/blob/75f4181ec2bb2517c8483f28540f4d7805a589e8/SECURITY_MODEL.md).

## Alternatifler

- **[jev-ultrafast](https://star-signal.winternai.workers.dev/repos/jev-ultrafast/)** — Ekrana bakmadan, numaralı sayfa elemanları arasından seçim yapan hızlı web ajanı.
- **[playwright-cli](https://star-signal.winternai.workers.dev/repos/playwright-cli/)** — kodlama ajanları için Playwright tarayıcı kontrol CLI’si.
- **[ui-harness](https://star-signal.winternai.workers.dev/repos/ui-harness/)** — Chrome ve yerel Mac uygulamalarını MCP üzerinden yöneten araç.

## Karar özeti
- ✅ **Kullan:** Zengin browser context’i, yapılandırılmış sayfa keşfi ve uzun süreli MCP iş akışı önemliyse.
- ❌ **Kullanma:** En düşük token tüketimi, kalıcı CI testi veya güçlü güvenlik sandbox’ı bekliyorsan; CLI ya da doğrudan Playwright Test daha uygun olabilir.
