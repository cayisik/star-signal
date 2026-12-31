# impeccable — ajan için tasarım sözlüğü: `polish`, `bolder`, `critique`, `audit` komutlarıyla AI slop'u ship öncesi yakalayan araç

**Repo:** https://github.com/pbakaus/impeccable · **Dil:** Rust (+JS/TS) · **Lisans:** Apache-2.0

## Ne işe yarar?
Kodlama ajanlarına tasarım dili kazandıran bir komut seti. `npx impeccable install` ile projenin köküne kuruluyor, ajan yeniden yüklenince `/impeccable init` çalıştırılıyor. Sonrasında `polish` ve `bolder` ile yönlendirme, `critique` ve `audit` ile gözden geçirme yapılıyor. Amaç, "AI slop" denilen jenerik üretimi ship edilmeden önce yakalamak. Claude Code, Cursor, Codex, Copilot, Devin, Replit, Gemini CLI, OpenCode, Kiro, Trae, Qoder, Pi, Hermes Agent, **DeepSeek Harness** ve daha fazlasıyla çalışıyor.

**Kurulum notu.** [Cargo.toml](https://github.com/pbakaus/impeccable/blob/98b3a9d307d5e2477bac5fba66b557c8728bf3ad/Cargo.toml) içinde tanımlanan çalışma koşullarına bakın. Bağımlılık bildiriminde `impeccable-foundation`, `impeccable-common`, `impeccable-core`, `impeccable-detect` ve `impeccable-html` yer alıyor. Paketin tanımladığı betikler arasında `build:skills`, `build:skills:release`, `build` ve `build:release` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/pbakaus/impeccable/tree/98b3a9d307d5e2477bac5fba66b557c8728bf3ad) GitHub tarafından listelenen 5349 dosyanın 19 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `tests/` (2839), `crates/` (735) ve `extension/` (93). `tests/` altında en sık görülen uzantıların dağılımı 1766 `.json`, 431 `.html` ve 150 `.mjs`. Test adlandırmasına uyan 407 kaynak dosyası arasında [tests/build.test.js](https://github.com/pbakaus/impeccable/blob/98b3a9d307d5e2477bac5fba66b557c8728bf3ad/tests/build.test.js) ve [scripts/run-tests.mjs](https://github.com/pbakaus/impeccable/blob/98b3a9d307d5e2477bac5fba66b557c8728bf3ad/scripts/run-tests.mjs) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 7 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/pbakaus/impeccable/blob/98b3a9d307d5e2477bac5fba66b557c8728bf3ad/.github/workflows/ci.yml) ve [.github/workflows/promote.yml](https://github.com/pbakaus/impeccable/blob/98b3a9d307d5e2477bac5fba66b557c8728bf3ad/.github/workflows/promote.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Mevcut arayüzü "daha profesyonel" hale getirmek için ajanı yönlendirmek (`polish`).
- Fazla muhafazakâr bir tasarımı cesaretlendirmek (`bolder`).
- Ship öncesi eleştirel gözden geçirme (`critique`) ve kural tabanlı denetim (`audit`).
- Farklı ajanlarda tutarlı tasarım standardı uygulamak.
- Tasarım geri bildirimini tekrar edilebilir komutlara çevirmek.
- Üretilen arayüzü "jenerik AI çıktısı mı?" diye hızlıca süzmek.

## Avantajlar
- **En geniş ajan desteği:** listede DeepSeek Harness dahil 20'ye yakın araç var; aynı sözlük her yerde çalışıyor.
- **Sürüm disiplini:** 100'den fazla release, son sürüm `cli-v4.9.2` (16 Kasım 2026) — sürümlü kurulum ve değişiklik takibi mümkün.
- **Komut sözlüğü netliği:** `polish` / `bolder` / `critique` / `audit` ayrımı, "daha iyi yap" demenin belirsizliğini ortadan kaldırıyor.
- **Rust tabanlı çekirdek:** 11 MB Rust kodu var; lint/CLI tarafında hız ve dağıtım kolaylığı sağlıyor.
- **Apache-2.0:** patent hibesi içeren, ticari kullanıma uygun lisans.
- **Aktif:** son commit 16 Kasım 2026, 62 katkıcı, günde birden çok commit; dokümantasyon impeccable.style/docs altında.

## Dezavantajlar
- **Dev repo boyutu:** ~903 MB. Bunun büyük kısmı varlık/binary; CI'da ve ajan bağlamında taşımak maliyetli.
- **Rust çekirdek = denetim zorluğu:** "slop tespiti"nin gerçekten ne yaptığını görmek için Rust kodunu okumak gerekir; JS/TS kısmı yalnızca sarmalayıcı.
- **Heuristic ve öznel:** "AI slop" tanımı modele/kurala bağlı; iyi bir tasarım kararı yanlış pozitif olarak işaretlenebilir.
- **İngilizce tasarım jargonu:** `bolder`, `polish` gibi komutlar İngilizce konuşan ekipler için doğal, diğerleri için ek öğrenme.
- **Hızlı major iterasyon:** v4.x serisi sık değişiyor; kuralların ve komut davranışının sürümler arasında kayması mümkün.
- **Telemetri açık tartışma:** #1452, ajanın gördüğü beceri tarafında telemetri, güncelleme kontrolü ve "roll" isteklerinin bildirilmeden çalıştığını bildiriyor; kurumsal/kapalı ağda çalıştırmadan önce ağ çıkışını kontrol et.
- **33 açık issue** ve hızlı sürüm temposu; #1462 Windows'ta `sh` başlatıcının kendi dizinini bulamaması, #1507 imzalı olmayan binary için virüs uyarısı gibi dağıtım sorunları var.
- Ajanın "tasarım zevkini" gerçekten geliştirdiğine dair bağımsız ölçüm yok — etki büyük ölçüde anekdotal.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **129.386** · Fork: **7.922** · Açık issue/PR: **78** · Son commit: **2026-12-22** · Son sürüm: **engine-v0.1.55** (2026-12-21) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-22, son sürüm engine-v0.1.55 2026-12-21 çıkmış; günlük commit ve sürüm temposu sürüyor, yıldız 129 bini aşmış.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Proje kökünde `npx impeccable install`, ajanı yeniden yükle, `/impeccable init` çalıştır; sürümü sabitle (`cli-v4.9.2`) ve yükseltmeyi planlı yap.
- **Senaryo:** Ship öncesi kapı → **Nasıl kullanılır:** `audit`'i PR kontrol listesine ekle; `critique` çıktısını insan gözden geçirmesiyle birleştir, tek başına onay kaynağı yapma.
- **Senaryo:** Yönlendirme → **Nasıl kullanılır:** Önce `critique` ile sorunları listele, sonra tek hedefle `polish` veya `bolder` çalıştır; aynı anda ikisini birden istemek sonucu bulanıklaştırır.
- **Senaryo:** Ekip standardı → **Nasıl kullanılır:** `docs`taki kural setini okuyup ekibin kabul ettiği maddeleri seç; kuralları körü körüne açmak iyi tasarımı da eler.
- **Senaryo:** Maliyet → **Nasıl kullanılır:** Repoyu ajan bağlamına tamamen verme; sadece ilgili skill dosyalarını ve kural listesini yükle.

**Uygulama örneği.** Bir formun hata durumunu önce inceletin, ardından yalnızca doğrulanabilen bir sorunu düzelttirin. Sonuçta alan etiketi, hata açıklaması ve klavye odağı arasındaki ilişkiyi yeniden sınayın. Birden fazla görsel komutu peş peşe vermek hangi müdahalenin işe yaradığını gizleyebilir.

İlgili kaynak — [ENGINE_VERSION](https://github.com/pbakaus/impeccable/blob/98b3a9d307d5e2477bac5fba66b557c8728bf3ad/ENGINE_VERSION).

## Alternatifler

- **[hallmark](https://star-signal.winternai.workers.dev/repos/hallmark/)** — Ekran tasarlarken hazır temalar arasından seçim yapmak ve sonucu tarayıcıda kurallara göre denetlemek istiyorsanız.
- **[unslop](https://star-signal.winternai.workers.dev/repos/unslop/)** — Hazır şablona benzeyen bir arayüzü ürünün içeriğine ve kullanım biçimine göre yeniden düzenlemek istiyorsanız.
- **[jakubkrehel-skills](https://star-signal.winternai.workers.dev/repos/jakubkrehel-skills/)** — arayüz kalitesini denetleyen, düzelten ve üreten 17 ajan becerisi.
- **[emilkowalski-skills](https://star-signal.winternai.workers.dev/repos/emilkowalski-skills/)** — animasyon ve arayüz zevkini ajana kural olarak öğreten 19 beceri.
- **[lintapple](https://star-signal.winternai.workers.dev/repos/lintapple/)** — AI'ın ürettiği arayüzleri tasarım kurallarına göre denetleyen UI linter'ı.
- **[anti-slop](https://star-signal.winternai.workers.dev/repos/anti-slop/)** — Ajana hem arayüz hem de metin üretirken kaçınması gereken kalıpları aynı kurallar dosyasıyla göstermek için uygun.
- **[design-hillclimb](https://star-signal.winternai.workers.dev/repos/design-hillclimb/)** — Arayüz değişikliklerini bağımsız model puanlarıyla sınayan ajan becerisi.

## Karar özeti
- ✅ **Kullan:** Birden fazla ajan/araç kullanıyorsan ve tasarım kalitesini tekrar edilebilir komutlara bağlamak istiyorsan; sürümlü kurulum ve geniş ajan desteği senin için önemliyse.
- ❌ **Kullanma:** Tasarım kararlarını araç heuristic'ine devretmek istemiyorsan; 903 MB'lık repoyu taşımak istemiyorsan; "AI slop" tespitinin ölçülebilir/bağımsız doğrulanmış olmasını bekliyorsan.
