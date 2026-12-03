# dsh-prompt-optimizer — gönder çubuğuna bir "✨ optimize" düğmesi koyup taslağı beş boyutta teşhis edip SSE ile akan yeni hâle çeviren DSH eklentisi

**Repo:** https://github.com/Y1X1n/dsh-prompt-optimizer · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
DSH web arayüzünde giriş kutusunun yanına bir "optimize" düğmesi ekliyor. Basınca, o anki model rotasıyla taslağı analiz ediyor (hedef netliği, bağlam, kısıtlar, yapı, çıktı biçimi) ve iyileştirilmiş metni **kelime kelime akarak** kutu üstündeki panele yazıyor. Sonucu tek tuşla yapıştırabiliyor, geri alabiliyor, kopyalayabiliyor ya da baştan koşturabiliyor. Panel o oturuma ait; mesaj gönderilince veya kutu boşalınca kapanıyor. Kurulum `dsh plugin --profile web add @y1x1n/dsh-prompt-optimizer`.

## Kullanım alanları
- **Dağınık taslağı toparlama:** "şunu düzelt de" diye yazdığın beş kelimeyi yapılandırılmış bir isteğe çevirmek.
- **Bağlamı olan oturumlarda rötuş:** Uzun bir ajan oturumunda, önceki konuşmayı okuyup gerçek niyeti çıkararak cümleyi düzeltmek (şablon dayatmadan).
- **İstenmeyen yönü geri alma:** "bunu böyle istemiyorum" kararını takip eden mesajlarda, reddedilen yönü bir daha önermeyen taslak üretmek.
- **Slash komutları:** `/goal …` gibi komutlarda yalnızca gövdeyi iyleştirip komut önekini korumak.
- **Hızlı mod:** Uzun metinde beklemeyi sevmiyorsan yalnızca optimize edilmiş metni alıp, teşhis raporunu atlamak.
- **Ekip için kurulum:** `settings → plugins` altında kendi ayar kartıyla model, dil, sıcaklık ve üst sınırları yönetmek.

## Avantajlar
- **Ek anahtar yok:** Optimizasyon çağrısı oturumun kendi sağlayıcı/modelini kullanıyor; her tıklamada rota yeniden okunuyor, oturumda model değiştirince hemen yansıyor.
- **Gerçekten akan çıktı:** SSE ile `text-delta` parçaları anında panelde; bekleme sırasında aşama ve saniye gösteriliyor, bitince süre ve model rozeti çıkıyor.
- **İki strateji:** Bağlam yoksa yapısal şablon; bağlam varsa "niyeti çıkar + üslubu koru". Boş oturumda şablon dayatması gibi bilinen hatayı ayırmaları iyi.
- **Geri alınabilir değiştirme:** Yapıştırdıktan sonra "geri al" var; yapıştırılan metni düzenlemeye başlayınca geri alma düğmesi kendiliğinden kayboluyor.
- **Olağandışı durumlar düşünülmüş:** Esc ile iptal, üretilen kısmı koruyor; istemci tarafında zaman aşımı gözcüsü var; kırpılma (`truncated`) ayrıca işaretleniyor; takılı model için "test bağlantı" düğmesi.
- **Sürüm dürüstlüğü:** Hangi DSH sürümünde neyin gerçekten test edildiği tabloyla yazılı (0.1.0-rc.7 → 0.2.2-rc.3), her rc için diff notu ayrı dosyada.
- **MIT + 100 test:** smoke/prompt/controller/slot-guard/contract olmak üzere beş takım; CI ubuntu ve macOS üzerinde.

## Dezavantajlar
- **Tek kişilik bakım:** 2 katkıcı, 33 yıldız, 1 açık issue. Host sözleşmeleri her rc'de kaydığı için sürüm takibi sürekli emek istiyor.
- **Her tıklama ek maliyet:** Ana konuşmaya ek bir LLM çağrısı; uzun taslaklarda x2 token hedefi ve 120 sn varsayılan zaman aşımı. Fiyat/gecikme hassas işlerde ölçmeden açma.
- **Özel protokol = sürüm eşleşmesi:** İstemci ve Host'un aynı sürümde olması gerekiyor; güncelleme sonrası `dsh web` yeniden başlatılmadan düğme eski mantıkla çalışabiliyor.
- **Windows'ta dizinden kurulum bozuk:** `dsh plugin add ./dizini` sürücü harfini protokol sanıp bozuk symlink üretiyor; tarball ile kurmak gerekiyor.
- **Model kalitesine açık:** "Oturumu izle" varsayılanı zayıf bir modele denk gelirse iyileştirme yavan kalıyor; güçlü modeli ayarlardan sabitlemek gerekiyor.
- **Kod taslağına uygun değil:** Metin isteği için yazılmış; uzun kod bloklarını "düzenlerken" sembolleri bozma riski var.
- **Doğrulama sınırı:** Başarılı çıktı testleri Windows + gerçek 0.2.2-rc.3 üzerinde, ama geri kalan her şey yazarın kendi testleri.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **35** · Fork: **3** · Açık issue/PR: **1** · Son push: 2026-11-29 · Son sürüm: **v0.6.7** (2026-11-29)
- Son commit: **16 Kasım 2026** (`3533a78`) · Yıldız: **33** · Açık issue: **1** · Son sürüm: **v0.6.5 (16 Kasım 2026)**, 28 sürüm
- Kuruluş: 18 Ağustos 2026 · ~4,9 MB · 2 katkıcı · MIT · DSH `>=0.1.0-rc.7 <0.3.0-0` (0.2.2-rc.3 hattında test)
- Değerlendirme: **aktif ama küçük** — her DSH rc'sine gün veriyor; topluluk ve yedek yürütücü yok

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** `dsh plugin --profile web add @y1x1n/dsh-prompt-optimizer`, sonra `dsh web`'i yeniden başlat. Açılmazsa `dsh plugin --profile web list` ile sürümü doğrula; ayarlar → eklentiler → "提示词优化" sekmesinden önce "test bağlantı"ya bas.
- **Senaryo:** Kalite → **Nasıl kullanılır:** "Oturumu izle" yerine güçlü modeli sabitle, modu "hızlı" bırak; sadece teşhis raporu gerektiğinde "tam" moda geç. Uzun taslakta çıktı sınırını artır, yoksa kırpılma uyarısı alırsın.
- **Senaryo:** Ajan oturumu → **Nasıl kullanılır:** Bağlamı açık bırak (≤8 mesaj / 1600 karakter) ki önceki kararlar taşınsın; ama konu değiştiyse kapat, yoksa eski niyeti yeni mesaja taşır.
- **Senaryo:** Windows → **Nasıl kullanılır:** Dizinden değil, release'deki `y1x1n-dsh-prompt-optimizer-<sürüm>.tgz` dosyasından kur: `dsh plugin --profile web add ./<dosya>.tgz`.
- **Senaryo:** DSH yükseltmesi → **Nasıl kullanılır:** Önce `engines.dsh` aralığını ve README'deki uyumluluk tablosunu kontrol et; rc atlarken eklentiyi de yükselt, ikisini ayrı ayrı test etmeyi bekleme.

## Alternatifler
- **Elle yazılan / süpervizör prompt** — tek seferlik işlerde eklenti kurmak gereksiz; `CLAUDE.md`/`AGENTS.md` içine kendi kurallarını yazmak yeter.
- **Arşivdeki humanizer** — yalnızca üslup "insanileştirme" istiyorsan daha dar kapsamlı.
- **Prompt optimizasyonunu ana modelde yapmak** — "şu metni iyileştir" diye normal bir mesaj atmak; düğme akışından daha ucuz, ama geri alma/yapıştırma akışı yok.
- **promptfoo / kendi eval setin** — asıl derdin "prompt kalitesini ölçmek" ise, tek seferlik iyileştirme yerine ölçüm hattı kur.

## Karar özeti
- ✅ **Kullan:** Günlük DSH kullanıcısıysan ve dağınık yazdığın istekleri hızlıca toparlamak, bir de nerede eksik yazdığını görmek istiyorsan; karmaşık kurulum istemiyorsan.
- ❌ **Kullanma:** Maliyet/gecikmeye hassas toplu işlerde her mesajı optimize etmeyi planlıyorsan; Windows'ta dizinden kuruluma mecbursan; kod bloklarına dokunmasını istiyorsan; DSH sürümünü sabit tutamıyorsan.
