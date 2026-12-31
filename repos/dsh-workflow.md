# dsh_workflow — DSH'nin tek seferlik çoklu ajan çağrısını kalıcı ve yönetilebilir iş akışlarına çeviren orkestrasyon katmanı

**Repo:** https://github.com/omdsh-dev/dsh_workflow · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
DSH'nin yerleşik `workflow` aracı "bu seferlik birkaç işi paralel koştur" der; dsh_workflow bunun üstüne isimlendirme, saklama, yeniden çalıştırma, duraklatma, maliyet kaydı ve denetim ekliyor. Ayrı bir ajan motoru değil: DSH'nin `ctx.subagents`, Session, jobs ve onay mekanizmalarını kullanan bir orkestrasyon katmanı. İş akışları manifest + kaynak + girdi + gereksinimlerden oluşan "capsule" olarak tanımlanıyor; üretilen script QuickJS/WASM kum havuzunda, yalnızca JSON yetenekleriyle çalışıyor.

**Kurulum notu.** [package.json](https://github.com/omdsh-dev/dsh_workflow/blob/2c4d263ead8f3931721f46b7f4349cdc06764949/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `node >=24.9.0`. Bağımlılık bildiriminde `quickjs-emscripten` yer alıyor. Paketin tanımladığı betikler arasında `build`, `check:compatibility`, `check:dsh-load` ve `test` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/omdsh-dev/dsh_workflow/tree/2c4d263ead8f3931721f46b7f4349cdc06764949) GitHub tarafından listelenen 83 dosyanın 17 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `lib/` (26), `src/` (13) ve `tests/` (13). `lib/` altında en sık görülen uzantıların dağılımı 13 `.ts` ve 13 `.js`. Test adlandırmasına uyan 13 kaynak dosyası arasında [tests/dsh.spec.ts](https://github.com/omdsh-dev/dsh_workflow/blob/2c4d263ead8f3931721f46b7f4349cdc06764949/tests/dsh.spec.ts) ve [tests/store.spec.ts](https://github.com/omdsh-dev/dsh_workflow/blob/2c4d263ead8f3931721f46b7f4349cdc06764949/tests/store.spec.ts) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor.

## Kullanım alanları
- Tekrarlayan paralel araştırma/sentez desenlerini `parallel-investigation` gibi isimli workflow olarak kaydetmek.
- Kod incelemesini `/workflow review --risk high --test-evidence "pnpm test"` ile packet'li bir akışa bağlamak.
- Uzun süren işi `run id` ile duraklatıp `resume-run` ile önbellekten devam ettirmek.
- Ekipte `.dsh/workflows` altında workflow paylaşmak; kişisel olanları `$DSH_HOME/workflows` içinde tutmak.
- `maxAgents`, `maxConcurrency`, token bütçesi ve `approvalMode` ile maliyet/izin sınırı koymak.
- Denetim için `.dsh/workflow-runs/<id>/events.jsonl`, `results/` ve `artifacts/` kayıtlarını incelemek.

## Avantajlar
- **Kum havuzu ciddi:** üretilen script QuickJS/WASM'de çalışır; import, `process`, dosya, kabuk, ağ ve timer statik politika ile reddedilir, host'a yalnızca JSON RPC açılır.
- **Kalıcı run store:** `run.json`, `events.jsonl`, sonuç önbelleği ve artifact'lar diskte; `resume-run` tamamlanmış adımları atlar, `prune` ile temizlenir.
- **Hazır içerik:** `parallel-investigation` ve `scoped-review` adlı iki built-in, ayrıca altı standart desen var.
- **Doğrulama iddiası somut:** README 179 test, %80 kapsam ve typecheck diyor; `pnpm check` hepsini topluyor.
- **Çekirdeği yamalamıyor:** resmi bundle formatında, MIT lisanslı ve `dsh plugin` ile kuruluyor.
- **Yönetişim:** `approvalMode`, preflight, ajan/token üst sınırı ve eksik adapter durumunda "fail loud" davranışı var.

## Dezavantajlar
- **Varsayılan dal donmuş:** `main` son commit'i 13 Ağustos 2026; 14 Ekim'deki 0.2.1-alpha.2 uyarlaması yalnızca `codex/default-english-readme` dalında ve merge edilmemiş.
- **Uyumluluk hedefi eski:** `compatibility.json` 13 Ağustos'ta DSH 0.0.1-rc.2 için doğrulanmış, README rozeti de 0.0.1-rc.2 diyor. Issue #9, 0.2.1-rc.2 için altı değişiklik istiyor; yanıt yok.
- **Tek kişilik bakım:** katkıcı yalnızca `icetomoyo` ve yalnızca 5 commit var. 7 açık kaydın (6 issue + 1 PR) hiçbiri kapatılmamış; PR #6 Eylül'den beri açık.
- **Sürüm izi tutarsız:** `v0.1.4` tag'i var ama GitHub release'i yok; `main`'deki `package.json` ve CHANGELOG 0.1.2'de, release ise `v0.1.3`.
- **Kurulum sürtünmesi:** git kaynağı `prepare` derlemesi istiyor; pnpm `allowBuilds` engeli kurulumu düşürüyor (issue #8, benzer bir #7). Repo'da CI iş akışı görünmüyor.
- **Kırılgan ve dik öğrenme eğrisi:** 0.1.2-rc.1'de `session.events` çökmesi (#5), yeni Cordis'te eksik `inject` hatası (#2) var; trusted-local workflow ise Node host yetkisiyle çalışır, kum havuzu koruması yok.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **160** · Fork: **13** · Açık issue/PR: **6** · Son commit: **2026-11-22** · Son sürüm: **v0.1.3** (2026-08-13) · Son push: 2026-11-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **bakımda** — Son commit ve son push 2026-11-22, son sürüm ise 2026-08-13'te v0.1.3'te (2026-08-13) kalmış; 6 açık issue'ya yeni sürüm gelmemiş, yalnızca hafif/kesintili bakım görünümünde.

## Best practices
- **Senaryo:** Kurulum öncesi uyum kontrolü → **Nasıl kullanılır:** `dsh --version` çıktısını `compatibility.json`'daki 0.0.1-rc.2 hedefiyle karşılaştır (v0.1.3 release notu 0.1.0-rc.5 diyor); 0.2.x kullanıyorsan kurma veya dalı ayrı profilde dene.
- **Senaryo:** İzole deneme → **Nasıl kullanılır:** `dsh plugin --profile test add ...`, ardından `dsh --profile test --dump-config` ile `@dsh-external/workflow` satırını doğrula; sorun çıkmazsa web profiline taşı.
- **Senaryo:** İlk workflow → **Nasıl kullanılır:** `/workflow list` ve built-in `parallel-investigation` ile başla; kendi capsule'ını `.dsh/workflows/<ad>.workflow.json` olarak git'e ekle.
- **Senaryo:** Güvenlik → **Nasıl kullanılır:** `approvalMode: always`, düşük `maxAgents`/`maxConcurrency`; trusted-local `.ts` kullanma, yalnızca generated capsule çalıştır.
- **Senaryo:** Hata ve disk → **Nasıl kullanılır:** `/workflow show --full` ve `events.jsonl` ile run'ı incele; `resume-run` dene; temizlik için önce `prune --dry-run`, sonra `prune --keep 50`.

**Uygulama örneği.** Üç aşamalı bir akışta ikinci adımı kontrollü biçimde durdurun. Yeniden başlattığınızda ilk adımın ürettiği dosyanın korunup korunmadığını ve üçüncü adımın hangi sürümü aldığını kontrol edin. Yeniden deneme sınırını dışarıya etkisi olan işlerden önce belirleyin.

İlgili kaynak — [compatibility.json](https://github.com/omdsh-dev/dsh_workflow/blob/2c4d263ead8f3931721f46b7f4349cdc06764949/compatibility.json).

## Alternatifler

- **[DS-Bot](https://star-signal.winternai.workers.dev/repos/DS-Bot/)** — DeepSeek Harness üzerinde kalıcı botlardan oluşan ekip: ana bot, bot-arası mesajlar ve grup sohbetleri.
- **[dsh-web](https://star-signal.winternai.workers.dev/repos/dsh-web/)** — DSH Web GUI'yi görev panosu, cron otomasyonu, ajan takımları ve CDP tarayıcı görünümüyle kurumsallaştıran eklenti ailesi.

## Karar özeti
- ✅ **Kullan:** DSH'yi eski bir rc hattına sabitleyip tekrarlayan çoklu ajan akışlarını denetlenebilir hale getirmek istiyorsan ve kodu okuyup bakımını üstleneceksen.
- ❌ **Kullanma:** Güncel DSH 0.2.x ile üretimde çalışacaksan; issue yanıtı/sürüm bekliyorsan; güvenilmeyen trusted-local workflow çalıştıracaksan.
