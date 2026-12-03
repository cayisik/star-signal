# git-ai — Yüzlerce kodlama ajanı için sunucu merkezli Git: CAS ile landing, değişiklik günlüğü ve ajan kimlikleri

**Repo:** https://github.com/feder-cr/git-ai · **Dil:** Go · **Lisans:** MIT (repo iddiası; bundled Git/GitLab kökenli kodlar için lisans belirsizliği var)

## Ne işe yarar?
Klasik Git, saatlerce çalışıp tek push yapan insanlar için tasarlandı; binlerce kısa ömürlü ajan aynı dala yazınca clone, merge kuyruğu ve istemci tarafı geçmiş yürüyüşleri darboğaz oluyor. git-ai, Anthropic'in yayımladığı **Scion** tasarımının açık kaynak bir uygulaması: istemciler yalnızca ihtiyaç duyduklarını çekiyor (`graft clone`/`graft sparse`), geçmiş/blame/arama sunucuda çalışıyor, değişiklikler merge kuyruğu yerine **compare-and-swap** ile "land" ediliyor, her kabul edilen güncelleme değişiklik günlüğüne yazılıyor. Depo durumu SQLite (tek düğüm) veya PostgreSQL + nesne depolamada; sunucu düğümleri önbellek. Çakışmalar seçtiğiniz bir LLM, deterministik araç veya hiçbiriyle çözülebiliyor; model çözümü ancak `verify.command` geçerse kendiliğinden land oluyor.

## Kullanım alanları
- Aynı dalda onlarca ajanın paralel çalıştığı kod üretim/CI platformları.
- Ajan başına token ve RPC allowlist ile "kim ne yapabilir" politikası.
- Sunucu tarafı blame/geçmiş/arama ile istemci maliyetini düşürmek.
- Çakışan ajan değişikliklerini otomatik çözüp doğrulayan bir landing hattı.
- Değişiklik akışını izleyen "superfan" ajanlar ve Slack bildirimleri.
- Semantik onay kurallarıyla ajan dostu review (yorum-only değişiklik daha az onay isteyebilir).

## Avantajlar
- **İddialı ve uygulanmış tasarım:** Scion'un fikirleri (object service, sparse tree, sunucu tarafı geçmiş, CAS landing, changeset log, DB+object storage) tek tek karşılığını bulmuş.
- **Ölçülmüş landing performansı:** 50 ajan/250 değişiklik, %20 çakışma: classic 100–106 land vs gitai 200; land/dk 264–385 → 1.487–1.944; p99 4,4–5,2 s → 1,9–2,7 s.
- **Güvenlik odaklı çakışma çözümü:** modelin çözümü "öneri"; `verify.command` geçmedikçe land olmuyor; deterministik kurallar da aynı ağaçta doğrulanabiliyor.
- **Ajan yönetişimi:** ajan başına token, RPC allowlist, dal politikaları, semantik onay kuralları.
- **Ciddi test altyapısı:** unit, e2e, çok düğümlü, crash ve fuzz testleri; benchmark ve tasarım belgeleri (PLAN1–8).
- **Vendor-neutral:** sunucu LLM çağırmıyor; her sağlayıcı ya da hiçbiri.

## Dezavantajlar
- **Lisans belirsizliği (kritik):** README "MIT" diyor; LICENSE dosyası GitLab Inc. telifini ve "ee/ hariç MIT" ifadesini taşıyor. Açık issue #5, gömülü Git'in GPL-2.0 olduğunu ve MIT'e geri lisanslanamayacağını söylüyor; yanıt yok. Kurumsal/ticari kullanımda hukuk incelemesi şart.
- **0.4.0 ve arayüzler değişebilir:** 1.0 öncesi; protokol/CLI/config değişebilir.
- **Ölçek kanıtı sınırlı:** tüm testler tek makinede; ayrı makinelerdeki düğümler test edilmemiş. S3/GCS/Azure bucket'ları test edilmemiş (yalnızca file/in-memory). GC varsayılan kapalı.
- **Operasyonel karmaşıklık:** Go 1.26, C toolchain, Meson/Ninja, gömülü Git derlemesi; PostgreSQL/object storage/shadow→authoritative geçişi; cache daemon.
- **Git ile birebir değil:** `graft` CLI ve sunucu merkezli akış; mevcut Git hosting/CI araçlarıyla entegrasyon uyarlama ister.
- **Küçük ekip:** 403 commit, 4 katkıcı; tek bakımcı ağırlıklı. Büyük ölçekli üretim referansı henüz yok.
- **Benchmark tekrarlanmamış:** 0.3.0 ağacında iki koşu; 0.4.0 için tekrarlanmamış.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **935** · Fork: **95** · Açık issue/PR: **4** · Son push: 2026-11-22 · Son sürüm: **v0.4.2** (2026-11-05)
- Son commit: **5 Kasım 2026** · Yıldız: **1.036** · Fork: 106 · Açık issue: **1** (lisans) · Açık PR: 1 · Birleşmiş PR: 5
- Son sürüm: **v0.4.0 (23 Ekim 2026)**, toplam 5 · 403 commit · 4 katkıcı · ~30 MB repo
- Değerlendirme: **aktif ama erken** — hızlı geliştirme ve ciddi test var; lisans sorunu ve ölçek kanıtı üretim öncesi çözülmeli.

## Best practices
- **Senaryo:** Denemek → **Nasıl kullanılır:** `examples/graft/quickstart.sh` ile tek makinede sunucu+cache+iki ajan+land akışını çalıştır; `_build/bin/graft` komutlarını keşfet.
- **Senaryo:** Üretim öncesi → **Nasıl kullanılır:** Lisans sorusunu (#5) hukukla kapat; `shadow` modda içe aktarıp `authoritative`e geç; S3/GCS/Azure yerine önce file bucket ile doğrula.
- **Senaryo:** Çakışma çözümü → **Nasıl kullanılır:** `resolve.toml` ile deterministik kuralları tanımla; LLM çözümünü yalnızca `verify.command` ile birlikte kullan; model önerisini otomatik birleştirme.
- **Senaryo:** Ajan güvenliği → **Nasıl kullanılır:** Ajan başına token, RPC allowlist ve dal politikası ver; superfan/Slack entegrasyonunu ayrı kimlikle çalıştır.
- **Senaryo:** Ölçek → **Nasıl kullanılır:** Kendi benchmark'ınızı (`doc/graft/BENCH.md`) kendi donanımınızda tekrarlayın; çok düğümlü kurulumu ayrı test edin; GC'yi açık tutun.

## Alternatifler
- **Klasik Git + merge queue (GitHub/GitLab)** — olgun, tanıdık; yüksek eşzamanlı ajan yükünde darboğaz.
- **Gerrit** — sunucu merkezli review/landing; ajan dostu değil.
- **Jujutsu (jj)** — istemci tarafı modern VCS; sunucu/ajan ölçeği farklı.
- **Sapling** — Meta'nın ölçekli VCS'i; kendi ekosistemi.
- **Scion (Anthropic, kapalı)** — tasarımın kaynağı; kamuya açık değil.
- **Pijul / Darcs** — yama tabanlı VCS; ajan altyapısı değil.

## Karar özeti
- ✅ **Kullan:** Onlarca/yüzlerce ajanı aynı dalda çalıştırıyorsan; sunucu merkezli landing ve çakışma çözümü arıyorsan; ajan kimlik/politika yönetimi istiyorsan; lisansı hukukla netleştirebiliyorsan; erken aşama riskini kabul ediyorsan.
- ❌ **Kullanma:** Lisans belirsizliği kapanmadan ticari kullanacaksan; mevcut Git hosting/CI ile birebir uyum şartsa; çok düğümlü/S3 üretim kanıtı arıyorsan; karmaşık kurulumu taşıyamıyorsan; kararlı 1.0 API bekliyorsan.
