# modern-web-guidance-src — Google Chrome'un kodlama ajanlarına modern web platformu rehberliği veren skill'lerinin kaynak reposu

**Repo:** https://github.com/GoogleChrome/modern-web-guidance-src · **Dil:** TypeScript · **Lisans:** Apache-2.0 (kod) + CC-BY 4.0 (`guides/` içeriği)

## Ne işe yarar?
Modern Web Guidance, kodlama ajanlarına modern tarayıcı API'leri, CSS/HTML yenilikleri, performans ve erişilebilirlik konularında uzman onaylı rehberler sunan bir skill ve CLI seti. Bu repo ise dağıtılan skill'in kaynağı: 284 web özelliği için rehberler, Chrome uzantısı paketi, ajanların bunları bulmasını sağlayan arama/retrieve CLI'ı, eski kalıp tarayıcısı (`legacy-scan`) ve kalite ölçüm altyapısı (eval/grading). Chrome, Edge, Firefox ve MDN ekiplerinin ortak yönetiminde ilerliyor.

## Kullanım alanları
- Kodlama ajanını (Claude Code, Codex, Copilot CLI, Antigravity, Gemini vb.) eski jQuery/polyfill kalıpları yerine yerel CSS/JS API'lerine yönlendirmek
- Yeni bir arayüz bileşenini (dialog, popover, anchor positioning, view transitions) ajanla yazdırırken doğru ve güncel kalıbı ajan bağlamına sokmak
- Mevcut bir kod tabanını `legacy-scan .` ile tarayıp modernleştirilecek kalıpları bulmak
- Erişilebilirlik, form doğrulama ve Core Web Vitals/INP optimizasyonu için pratik yönlendirme almak
- Chrome uzantısı (Manifest V3) geliştirirken ayrı `chrome-extensions` skill paketini kullanmak
- Katkıcı olarak yeni rehber yazmak, eval senaryosu/grading eklemek ve sonuçları dashboard'da izlemek

## Avantajlar
- Google Chrome, Microsoft Edge, Mozilla Firefox ve MDN ekiplerince birlikte yönetiliyor; tarafsız bir platform referansına yakın
- CLI tamamen çevrimdışı çalışabiliyor: self-contained, sıfır bağımlılıklı npm paketi, yerel embedding + BM25 ile API anahtarı gerektirmiyor
- Rehberler token verimli; modellerin zaten bildiği kısmı eval'lerle ayıklanmış (284 özellik, iki ayrı skill paketi)
- README'deki eval tablosu somut kazanım gösteriyor: aynı ajanlarda görev başarısı ~%49–58'den ~%85–98'e çıkmış (model/sürüme göre değişiyor)
- `search`, `retrieve`, `legacy-scan`, `.mwgrc` yapılandırması ve `--choose` ile paket seçimi gibi kullanışlı CLI komutları var
- Kod Apache-2.0, rehber içeriği CC-BY 4.0 ile açık; katkı ve governance süreçleri dokümante edilmiş

## Dezavantajlar
- **Bu repo kurulum hedefi değil:** `package.json` private; buradaki motor kaynak, eval ve yayın altyapısı. Kullanıcıların kurduğu şey ayrı `GoogleChrome/modern-web-guidance` deposu/npm paketi
- **Kaynak repoyu çalıştırmak ağır:** Node >= 22.18, pnpm, Playwright ve eval harness bağımlılıkları (onnxruntime-node, sharp vb.) geliştirici ortamı ister
- **Varsayılan telemetri açık:** Anonim kullanım verisi (kurulum, ajan adı, rehber/arama sorguları) Google'a gidiyor; `.mwgrc` veya `DISABLE_TELEMETRY=1` ile kapatılmalı
- **Hızlı değişen, görüş bildiren içerik:** Kapsam sürekli büyüyor, deneysel/volatile özellikler varsayılan kapalı; rehberler Chrome öncelikli olabilir ve yeni sürümler kurulum biçimini değiştirebiliyor (ör. `claude-plugins-official` pazarındaki kurulumların v0.0.194'te takılması, issue #3533)
- **Yüksek açık iş yükü:** 402 açık issue/PR (325 issue + 77 PR); yoğun katkı trafiği ve triyaj gecikmeleri olabiliyor
- **Eval sonuçları bağlama duyarlı:** Yüzdelik kazanımlar belirli ajan/model ve tarih için; her projede aynı iyileşme garanti değil

## Repo sağlığı
- **Veri tarihi 2026-12-23:** Yıldız: **13.077** · Fork: **712** · Açık issue/PR: **402** (325 issue + 77 PR) · Son commit: **2026-12-22** · Son sürüm: **v1.0.5** (2026-12-14) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-23): **aktif** — ocak 2026'da açılan repo, son gün 2026-12-22'de commit/push almış; v1.0.5 etiketi 2026-12-14'te; çok sayıda katkı ve haftalık eval güncellemesi var.

## Best practices
- **Yeni ajan kurulumu:** `npx modern-web-guidance@latest install` çalıştır; yalnız modern web rehberi yetiyorsa `--choose` ile `modern-web-guidance` paketini seç (Chrome uzantısı da geliştiriyorsan `chrome-extensions` ekle). Node 22+ gerektiğini unutma.
- **Mevcut kod tabanını modernleştirme:** Önce `npx modern-web-guidance@latest legacy-scan .` ile kalıp taraması yap; çıkan bulguları tek tek ajanla düzelt, polyfill yığını yerine önce yerel API + hafif fallback yolunu dene.
- **Gizlilik duyarlı ekip:** Proje köküne `"telemetry": false` içeren `.mwgrc` koy ve repoya commit et; ya da her komutta `--telemetry=false` / ortam değişkeni `DISABLE_TELEMETRY=1` kullan.
- **Çevrimdışı/kararlı kurulum:** Rehberleri sabit sürümde cachelendirip `npx --offline` ile çalıştır; klonlanan repo ile ekibin aynı rehber setini kullanmasını sağla. Güncelleme için `npx modern-web-guidance@latest update` kullan.
- **Katkı verme:** `GOVERNANCE.md`, `CONTRIBUTING.md` ve `guides/CONTRIBUTING.md` izle; yeni rehberi eval senaryosu/grading ekleriyle test et ve sonuçları Eval Dashboard'da doğrula. Lisans gereği `guides/` içeriğini paylaşırken CC-BY 4.0 atfını koru.

## Alternatifler
- **MDN / web.dev / Web Platform Baseline** — İnsanın okuyup karar vereceği otoritatif referans lazımsa; ajan bağlamına otomatik enjeksiyon ve token verimli kalıp yok.
- **Context7 veya benzeri doküman MCP sunucuları** — Kütüphane/çerçeve sürümlerine özgü güncel API dokümanı gerekiyorsa; platform düzeyi modern kalıp ve erişilebilirlik rehberi sunmaz.
- **Baseline status CLI'ı / browserslist / eslint-plugin-compat** — Yalnız tarayıcı uyumluluğu kontrolü veya lint entegrasyonu istiyorsan; anlatısal rehber ve ajan yönlendirmesi yok.
- **Ajanın kendi web araması** — Anlık/haber niteliğinde bilgi lazımsa; rehberli, doğrulanmış, deterministik ve çevrimdışı çalışmaz.

## Karar özeti
- ✅ **Kullan:** Web arayüzü geliştiren bir kodlama ajanın varsa, ajanın eski kalıplar yerine modern platform API'leri üretmesini istiyorsan; Node 22+ ortamın varsa ve telemetri ayarını yapabiliyorsan.
- ❌ **Kullanma:** Yalnız bu kaynak repoyu kurup kullanmayı bekliyorsan (kurulum için `GoogleChrome/modern-web-guidance` gerekir), varsayılan telemetriyi kapatamayan bir ortamdaysan ya da yalnız kütüphane/çerçeve API dokümanı arıyorsan.
