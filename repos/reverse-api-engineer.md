# reverse-api-engineer — siteyi gezdirip gizli istekleri tipli API istemcisine çeviren araç

**Repo:** https://github.com/kalil0321/reverse-api-engineer · **Dil:** Python (büyük çoğunluk) + TypeScript (web/MCP köprüleri) · **Lisans:** MIT

## Ne işe yarar?
Bir site ve hedef veriyorsun ("Apple'ın kariyer sayfasından tüm işleri çek"), tarayıcı — sen elle ya da yapay zekâ ajanı — siteyi geziyor, ağ trafiği HAR dosyasına (tarayıcının yaptığı tüm isteklerin kaydı) kaydediliyor. Sonra modele bu trafik okutulup Python, TypeScript, Go, Java, C#, PHP, Ruby, C ya da PowerShell'de çalışan, tipli bir API istemcisi yazdırılıyor. DevTools'ta XHR ayıklayıp cURL kopyalamak yerine, sitenin gerçekten kullandığı uç noktaları kod olarak alıyorsun. Resmî API yoksa ya da yetersizse işe yarar; resmî API/SDK varken gereksiz.

## Kullanım alanları
- Resmî API'si olmayan/eksik sitelerden veri toplama: iş ilanları (içeride Apple, Uber, Ashby örnekleri var), Airbnb araması, Steam grafikleri, IKEA ürünleri.
- Prototip ve iç kazıyıcıları hızlandırma: gizli JSON uç noktalarını, sayfalama (pagination) ve sorgu parametrelerini saatler yerine dakikalar içinde çıkarma.
- Kodlama ajanına (Claude Code, Codex, Cursor, OpenCode) skill olarak kurup "bu kariyer sayfası için tipli istemci getir" demek; `--json` çıktısıyla betiklere gömme.
- Girişli sitelerde kendi Chrome oturumun ve çerezlerinle yakalama (tarayıcındaki mevcut girişin kullanılır).
- Aynı yakalamayı tekrar gezmeden düzeltme: HAR kayıtlı koşuda istemciyi başka dilde yeniden üretme ya da iyileştirme (`engineer` modu).

## Avantajlar
- **Uçtan uca hat:** yakalama (elle/ajan) + istemci üretimi + üretileni çalıştırma aynı CLI'da; 10 çıktı dili, örnekler (Apple, Uber, Ashby, IKEA, Mintlify, AutoScout24) repoda duruyor.
- **Çok ajanlı seçim:** Claude varsayılan; OpenCode, Codex, Cursor, Copilot, Hermes de var. OpenCode tarafında ücretsiz model ve yerel Ollama yolu, koşu başına API faturasını düşürür ya da kaldırır.
- **Betiklenebilir:** `--json`/`--json-stream` çıktısı, 0/1/2 çıkış kodları ve ajan becerisi (`npx skills add kalil0321/reverse-api-engineer`) sayesinde başka ajanlar da CLI'ı sürebiliyor.
- **Gizlilik seçenekleri:** "isolated" modunda HAR yerelde yalnızca istek yapısına indirgenir, kimlik bilgileri maskelenir, yalnızca yerel Ollama modeli görür ve gizli-tarama (secret scan) geçmeden istemci yazılmaz; yeni sürümde çerez/token'lar `.env`'de tutulur.
- **Gerçekten bakımı var:** PyPI'da sürümlü kurulum (`uv tool install reverse-api-engineer`), v0.18.0 sürümü 21 Aralık 2026’da yayımlandı; hata mesajları ve `--json` hata türleri her sürümde netleşiyor.

## Dezavantajlar
- **Model maliyeti:** araç ücretsiz (MIT) ama varsayılan Claude ücretli; kamuya açıklanmış bir yakalamanın bedeli yaklaşık 2,88 dolar. Ücretsiz/zayıf modeller ve Ollama, uzun trafikte kalitesiz ya da eksik istemci üretebilir; Ollama için 64K+ bağlam şart.
- **"Her site" değil:** agresif bot tespiti olan site yakalamayı engelleyebilir ya da elle gezinmeni ister; captcha/2FA gibi insanlık denetiminde durur. Geçmişte Node sürüm uyumsuzluğu (Node 26'da takılma) da raporlanmış.
- **Üretilen kod taslak:** model yazar, sen gözden geçirirsin. Site istek şemasını, çerezini ya da token'ını değiştirirse istemci sessizce kırılır; yeniden deneme, şema doğrulama ve token yenilemeyi senin eklemen gerekir. Ayrıca `chrome-mcp` koşuları HAR kaydetmez, yani aynı yakalamadan yeniden üretemezsin.
- **Kurulum sürtünmesi:** Python 3.11+, ajan modu için Node 20.19+, `chrome-mcp` için Chrome 146+ ve uzak hata ayıklama onayı (koşu başında birinin Chrome'un bağlantı isteğini kabul etmesi) lazım. `cryptography` bağımlılığı yüzünden Intel Mac ve 32-bit Windows desteklenmiyor.
- **Sağlayıcı sınırları:** Hermes yalnızca `engineer` yapar (yakalama başka SDK ile), PowerShell çıktısında argüman geçilemez, C çıktısı POSIX araç zinciri ister; OpenCode 1 reddedilir, OpenCode 2 gerekir.
- **Hukuk ve kullanım şartı:** birçok site otomatik veri çıkarmayı şartlarında yasaklar; kişisel veride KVKK/GDPR devreye girer. Yalnızca izinli ya da kamusal veriyle çalış. Açık sorunlarda hız (~3 sn açılış), 600 sn sabit bekleme ve 429/5xx ele alınmaması gibi notlar da hâlâ duruyor.

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **13.546** · Fork: **1.245** · Açık issue/PR: **23** · Son commit: [2026-12-26](https://github.com/kalil0321/reverse-api-engineer/commit/523fa9809818e04a296859d47a7f111666c966fb) · Son sürüm: [v0.19.0](https://github.com/kalil0321/reverse-api-engineer/releases/tag/v0.19.0) (2026-12-23) · Son push: 2026-12-26 · Arşiv: hayır · [GitHub](https://github.com/kalil0321/reverse-api-engineer)
- İlk incelemedeki değerlendirme: **aktif** — 23 Aralık 2025'te açılmış, yaklaşık bir yılda 7,5 bin yıldız; son sürüm 2026-12-21, son commit 2026-12-22. Katkıların çoğu tek geliştiricide (655 commit) yoğunlaşıyor, yani bakım hızı yüksek ama ana kişi riski de var.

## Best practices
- **Resmî API'si olmayan iş sitesi:** önce `agent --dry-run` ile ön kontrol yap; hedefi tıklama değil veri olarak yaz ("başlık, konum, takım ve sayfalama dahil tüm açık roller"). Kamusal veride `auto` sağlayıcıyla HAR'lı yakala ki sonra `engineer` ile tekrar gezmeden düzeltebilesin.
- **Girişli iç panel:** `chrome-mcp` ile kendi Chrome'unu sür; Chrome 146+, `chrome://inspect/#remote-debugging` altında otomatik bağlanma açık olmalı ve koşu başında bağlantı onayını kabul edecek biri makinenin başında durmalı. HAR tutulmadığı için hedefi ilk seferde net yaz.
- **Hassas site:** `isolated: true` + yerel Ollama (64K+ bağlam, araç çağıran model) ve `allowed_origins` kısıtı kullan; önce `--dry-run` ile politika/model kontrolü yap. HAR içeriğini sohbete ya da commit'e yapıştırma.
- **Üretim servisine gömme (ör. FastAPI kazıyıcı):** üretilen istemciyi doğrudan işleyiciye koyma; engelleyici çağrıyı `asyncio.to_thread` ile sar, Pydantic v2 sınırıyla (`extra="ignore"`) doğrula. Yeniden deneme ve token yenilemeyi kendi katmanında ekle.
- **Ajanla otomasyon:** `npx skills add kalil0321/reverse-api-engineer` ile beceriyi kur; uzun yakalamayı `--json-stream` ile arka planda başlat, ikinci yakalama açma, bitince `run <run_id> --json` ile çıktının gerçek veri içerdiğini doğrula.

## Alternatifler
- **DevTools + elle cURL / mitmproxy HAR analizi** — tam kontrol ve model maliyeti yok; tek seferlik ya da gizli işte hukuk riski de düşük, ama saatler sürer. Hız kazanmak istemiyorsan bu.
- **Spectral** — aynı fikrin MCP aracı üreten hâli; ajanın doğrudan çağıracağı araçlar lazımsa o, hazır kod istemcisi lazımsa rae.
- **Scrapling / elle Playwright** — uç noktaları zaten biliyorsan üretim kazıyıcısı bunlar; rae keşif aşaması, kazıma boru hattı değil.
- **browser-use / agent-browser tek başına** — çok adımlı tarayıcı görevi otomasyonu için; rae'nin `agent-browser` sağlayıcısı zaten bunu kullanıyor, işin görev değil uç nokta çıkarmaksa rae üstüne biner.
- **Resmî API/SDK** — varken her zaman önce o; rae'nin kendi becerisi bile "resmî API işi görüyorsa atla" diyor.

## Karar özeti
- ✅ **Kullan:** resmî API'si olmayan ya da yetmeyen bir siteden prototip/iç toplama yapacaksanız; Claude Code/Codex/OpenCode zaten günlük aracınızsa; HAR'lı yakalamayla aynı trafiği tekrar tekrar üretmek istiyorsanız; hassas sitede yalıtılmış yerel modla çalışacaksanız.
- ❌ **Kullanma:** resmî API/SDK işi görüyorsa; sitenin şartları otomatik çıkarmayı yasaklıyorsa ya da kişisel veri toplayacaksanız; bot tespiti güçlü ve captcha/2FA'lı sitelerde yardımsız hat bekliyorsanız; Intel Mac/32-bit Windows'ta, başında kimse olmadan Chrome onayıyla ya da model bütçesi olmadan çalıştıracaksanız; üretilen kodu incelemeden üretime almayı düşünüyorsanız.
