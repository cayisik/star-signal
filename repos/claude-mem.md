# claude-mem — ajan oturumlarını kaydedip AI ile sıkıştıran ve sonraki oturumlara ilgili bağlamı enjekte eden hafıza sistemi

**Repo:** https://github.com/thedotmack/claude-mem · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
Ajanların oturumlar arası bağlam kaybını çözmeyi hedefliyor. Ajan çalışırken yaptığı işleri yakalıyor, bir AI ile sıkıştırıp saklıyor ve yeni oturum başladığında ilgili kısmı bağlama enjekte ediyor. Yani her seferinde sıfırdan başlamak yerine önceki kararları, dosya değişikliklerini ve tercihleri hatırlayan bir ajan elde ediyorsun. Apache-2.0 lisanslı, Vercel OSS programı ve sponsorlarla destekleniyor.

**Kurulum notu.** [package.json](https://github.com/thedotmack/claude-mem/blob/ebc64221d3ad6179044cc97aecfdda150b4bd7c3/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `node ^20.19.0 || >=22.12.0` ve `bun >=1.2.16`. Bağımlılık bildiriminde `@better-auth/api-key`, `better-auth` ve `sharp` yer alıyor. Paketin tanımladığı betikler arasında `dev`, `build`, `build-and-sync` ve `build:binaries` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/thedotmack/claude-mem/tree/ebc64221d3ad6179044cc97aecfdda150b4bd7c3) GitHub tarafından listelenen 5775 dosyanın 16 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `tests/` (2681), `src/` (1612) ve `plugin/` (398). `tests/` altında en sık görülen uzantıların dağılımı 2419 `.ts`, 72 `.json` ve 57 `.mjs`. Test adlandırmasına uyan 2582 kaynak dosyası arasında [tests/preload.ts](https://github.com/thedotmack/claude-mem/blob/ebc64221d3ad6179044cc97aecfdda150b4bd7c3/tests/preload.ts) ve [tests/fake-stdin.ts](https://github.com/thedotmack/claude-mem/blob/ebc64221d3ad6179044cc97aecfdda150b4bd7c3/tests/fake-stdin.ts) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 16 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/thedotmack/claude-mem/blob/ebc64221d3ad6179044cc97aecfdda150b4bd7c3/.github/workflows/ci.yml) ve [.github/workflows/claude.yml](https://github.com/thedotmack/claude-mem/blob/ebc64221d3ad6179044cc97aecfdda150b4bd7c3/.github/workflows/claude.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Uzun süreli projelerde ajanın önceki oturum kararlarını hatırlaması.
- Çoklu ajan/araç ortamında ortak bağlam paylaşımı.
- Tekrarlanan iş akışlarında "bunu geçen hafta nasıl çözmüştük?" sorusuna hızlı cevap.
- Kod tabanına yeni katılan birinin ajan üzerinden proje geçmişini öğrenmesi.
- Oturum günlüklerinden karar kaydı (decision log) çıkarmak.
- Ajanın kendi hatalarından ders çıkarması için geçmiş kayıt kullanımı.

## Avantajlar
- **Gerçek bir ağrıya dokunuyor:** oturumlar arası bağlam kaybı, ajan kullanımında en sık şikâyet edilen sorun.
- **Otomatik:** manuel not tutma disiplini gerektirmiyor; kayıt ve enjeksiyon arka planda.
- **AI ile sıkıştırma:** ham log yerine özet taşınıyor; bağlam penceresi daha verimli kullanılıyor.
- **Aktif geliştirme:** 100 release, son sürüm v15.8.1 (1 Kasım 2026); hızlı hata düzeltme temposu.
- **Apache-2.0:** patent hibeli, ticari kullanıma uygun.
- **Ekosistem desteği:** Vercel OSS programı ve sponsorlar; dokümantasyon çok dilli.

## Dezavantajlar
- **Gizlilik ve veri konumu kritik:** ajan oturumları dosya yolları, kod parçaları, anahtar/parola sızıntıları içerebilir. Neyin kaydedildiği, nerede saklandığı ve kimin erişebildiği netleşmeden üretimde kullanılmamalı.
- **AI sıkıştırma = bilgi kaybı:** özetleme sırasında önemli ayrıntı veya istisna kaybolabilir; yanlış özet sonraki oturumlara yanlış bağlam enjekte eder.
- **Enjeksiyon riski:** hafızadan gelen metin, prompt injection taşıyabilir; zararlı içerik sonraki oturumlarda "bağlam" olarak geri döner.
- **Çok yüksek issue sayısı:** 177 açık issue; olgunluk ile hız arasında denge kurulamamış görünüyor.
- **v15 sürüm numarası:** çok hızlı major iterasyon; API/davranış değişimi ve geriye dönük uyumsuzluk riski.
- **Repo ağır:** ~728 MB, 2.852 dosya — kurulum ve inceleme maliyeti yüksek.
- **Token maliyeti:** her oturumda bağlam enjeksiyonu ve özetleme çağrıları ek maliyet doğurur.
- **Kilitlenme riski:** hafıza katmanı bozulursa ajan davranışı öngörülemez hale gelebilir; devre dışı bırakma yolu net olmalı.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **123.768** · Fork: **10.909** · Açık issue/PR: **108** · Son commit: **2026-12-22** · Son sürüm: **v17.18.1** (2026-12-21) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit 2026-12-22, son sürüm v17.18.1 2026-12-21'de çıktı; günlük sürüm ve commit temposu sürüyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/thedotmack/claude-mem/commits/ebc64221d3ad6179044cc97aecfdda150b4bd7c3/) aynı güne (2026-12-30) ait. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. İlk yükleme sırasında yapılan düzeltmeler, kullanıcıların daha sonra bildireceği hatalara ne kadar hızlı yanıt verileceğini göstermiyor.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Kişisel/deneme projesinde başlat, kaydettiği dosyaları ve dizini incele, hassas bilgi yakalıyor mu kontrol et; sonra ekip projesine geç.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** `.env`, kimlik bilgileri, müşteri verisi içeren dizinleri hariç tut; saklama süresi ve silme politikası tanımla.
- **Senaryo:** Güvenilirlik → **Nasıl kullanılır:** Enjekte edilen bağlamı oturum başında gözle kontrol et; yanlış özet gördüğünde hafızayı düzelt veya temizle.
- **Senaryo:** Maliyet → **Nasıl kullanılır:** Sıkıştırma sıklığını ve tutulan geçmiş derinliğini sınırla; yalnızca ilgili proje için aç.
- **Senaryo:** Geri çıkış planı → **Nasıl kullanılır:** Hafıza katmanını tek komutla devre dışı bırakabileceğin şekilde kur; veriyi yedekle, sürümü sabitle.

**Uygulama örneği.** Bir oturumda geçici bir karar verin, sonraki oturumda onu iptal edin. Üçüncü oturumda gerekçesiyle birlikte güncel kararı sorun. Eski ve yeni özet birlikte geliyorsa tarih ve kaynak bağlantısının hangisini geçerli sayacağınızı gösterip göstermediğine bakın.

İlgili kaynak — [bunfig.toml](https://github.com/thedotmack/claude-mem/blob/ebc64221d3ad6179044cc97aecfdda150b4bd7c3/bunfig.toml).

## Alternatifler

- **[agentmemory](https://star-signal.winternai.workers.dev/repos/agentmemory/)** — AI kodlama ajanlarına oturumlar arası kalıcı hafıza kuran yerel bellek sunucusu.
- **[avenoxbeyin](https://star-signal.winternai.workers.dev/repos/avenoxbeyin/)** — Obsidian kasasını Claude Code / Codex için kaynak gösteren kalıcı hafızaya çeviren "ikinci beyin".
- **[cera](https://star-signal.winternai.workers.dev/repos/cera/)** — MCP ajanlarına kısa proje haritası, arşiv araması ve görev devri sunan yerel ortak bellek katmanı.
- **[atel](https://star-signal.winternai.workers.dev/repos/atel/)** — Ajan oturumlarını proje bazında SQLite’a kaydeden araç.

## Karar özeti
- ✅ **Kullan:** Uzun soluklu projelerde oturumlar arası süreklilik istiyorsan, gizlilik sınırlarını kendin tanımlayabiliyorsan ve ek token maliyetini göze alıyorsan.
- ❌ **Kullanma:** Hassas veriyle çalışıyorsan ve veri akışını denetleyemiyorsan; otomatik özetin karar kaydı yerine geçmesini bekliyorsan; hafıza katmanı bozulduğunda ajanı hızla izole edemeyeceksen.
