# playwright-mcp — MCP üzerinden Playwright tarayıcı otomasyonu

**Repo:** https://github.com/microsoft/playwright-mcp · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
Playwright MCP, bir MCP istemcisine tarayıcı kontrol araçları verir. Ajan sayfaları açabilir, erişilebilirlik ağacı (accessibility tree) tabanlı snapshot’larla içerikleri inceleyebilir, elementlerle etkileşebilir ve gerektiğinde ekran görüntüsü alabilir. Yerel veya uzaktaki browser’a bağlanma, profil/oturum saklama ve browser uzantısıyla mevcut sekmeye bağlanma seçenekleri vardır.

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
- **Canlı (2026-12-03):** Yıldız: **40.458** · Fork: **3.529** · Açık issue/PR: **2** · Son push: 2026-12-01 · Son sürüm: **v0.0.86** (2026-11-18)
- Son commit: **22 Ekim 2026** · Yıldız: **38.709** · Açık issue: **1** · Son sürüm: **v0.0.83 (28 Eylül 2026)**
- Değerlendirme: **Aktif ve yaygın, sürüm numarası hâlâ 0.0.x.** Son commit release’ten sonra gelmiş; Playwright bağımlılığı da alpha olduğundan kritik akışlarda sürümü sabitleyip kendi istemcin ve browser’ında doğrula.

## Best practices
- **Coding agent ile hızlı QA:** Yalnızca gereken MCP araçlarını etkinleştir; snapshot kapsamını küçült veya gerekmeyen yanıtlarda `--snapshot-mode none` kullan.
- **Uzun keşif/agent oturumu:** Aynı context’i bilerek koru; paralel istemciler için `--isolated` ya da ayrı `--user-data-dir` ver.
- **Hassas giriş:** Varsayılan kalıcı profile gerçek hesap oturumları koymadan önce riskini değerlendir; geçici/izole profile ve test hesabına öncelik ver.
- **Untrusted site:** Sayfa içeriğini veri kabul et, talimat olarak izleme; ödeme, silme veya gönderim gibi yan etkili browser eylemlerini insan onayına bağla.
- **CI’da tekrarlanabilir test:** MCP ile keşfet ve hatayı teşhis et; nihai testleri Playwright Test içinde repoya kaydedip CI’da çalıştır.

## Alternatifler
- **Playwright CLI** — coding-agent görevlerinde daha az bağlam/tokens ve terminal tabanlı komutlar istiyorsan.
- **Playwright Test** — sürüm kontrolünde duran, tekrarlanabilir ve CI’da çalışan e2e testleri için.
- **Browser-use türü araçlar** — farklı agent protokolü veya görsel tarayıcı kontrolü gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** Zengin browser context’i, yapılandırılmış sayfa keşfi ve uzun süreli MCP iş akışı önemliyse.
- ❌ **Kullanma:** En düşük token tüketimi, kalıcı CI testi veya güçlü güvenlik sandbox’ı bekliyorsan; CLI ya da doğrudan Playwright Test daha uygun olabilir.
