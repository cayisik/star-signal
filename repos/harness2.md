# harness2 — Model ağırlıklarını sabit tutup ajan harness'ını özyinelemeli olarak optimize eden Google Research çerçevesi

**Repo:** https://github.com/google-research/harness2 · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
Bir ajanın etrafındaki sistemi (system prompt, guardrails, memory, tool guidance, subagents, skills, scripts, plugins) "harness" olarak ele alıp, model ağırlıklarına dokunmadan bu harness'ı göreve göre kendi kendine iyileştiren bir araştırma çerçevesi. İki seviyeli özyineleme var: görev düzeyinde **Propose–Probe–Compose** ile aday düzenlemeler denenip davranış farklarından yeni harness birleştiriliyor; harnessing düzeyinde ise her görevden çıkan dersler kalıcı bir "improvement harness"a yazılıyor. Üç mesleki benchmark (JobBench, LAB, WorkBuddy-Bench), iki yürütücü (OpenCode varsayılan, Codex) ve paralel/sıralı özyineleme destekliyor.

## Kullanım alanları
- Ajan harness'ını (prompt, araç rehberi, hafıza, beceri, alt-ajan) ölçülebilir biçimde, model değiştirmeden iyileştirmek
- JobBench (mesleki iş), LAB (hukuk) ve WorkBuddy (ofis/web/kod) üzerinde harness denemeleri yapmak
- Yeni bir modelde (GLM-5, Gemini 3.5 Flash) mevcut harness'ın ne kadar kazandırdığını ölçmek
- OpenCode ile Codex yürütücülerini aynı görevlerde karşılaştırmak
- Araştırma: ground-truth olmadan, karşılaştırmalı kanıtla ajan sistemi optimizasyonu (DSPy/GEPA hattının genişletilmişi)
- Kendi OpenCode/Codex tabanlı kurumsal iş akışını Harness² ile tune etmek

## Avantajlar
- **Özgün yöntem:** iki seviyeli özyineleme; görev düzeyinde ground-truth geri bildirimi gerekmeden davranış karşıtlığından öğreniyor, model ağırlıkları sabit kalıyor.
- **Bildirilen ölçülebilir kazanç:** tek adımda WorkBuddy-Bench'te +11,5 puan, JobBench'te +4,5, LAB kısmi geçme oranında +11,8 puan; `k` arttıkça kazanç sürüyor (aşağıdaki bağımsız doğrulama uyarısına bak).
- **Tak-çalıştır iskelet:** 8 düzenlenebilir bileşen, `--mode parallel|sequential`, `--substrate cx` ile Codex; benchmark başına ayrı kurulum.
- **Düşük giriş eşiği:** `harness2-demo` deterministik ve **model kimliği gerektirmiyor**; kurulumu risksiz doğrulayabiliyorsun.
- **Mühendislik detayı:** tipli CLI (`harness2`, `-judge`, `-report`, `-setup`, `-check`, `-demo`, `-bridge`), resume desteği, ajanlara token sızdırmayan `SCRUB_ENV` mekanizması.
- **Şeffaflık:** README, benchmark cevaplarının internette olabileceğini ve ağ kısıtlaması gerektiğini açıkça yazıyor; arXiv makalesi (2610.14224), site ve benchmark kılavuzları var.

## Dezavantajlar
- **Erken araştırma kodu, durgun:** paket v0.1.0, toplam **21 commit**, hiç tag/release yok (API 404), CI yok; son push **2 Kasım 2026** — canlı kontrolde ~7 haftadır commit yok. Üretim altyapısı için çok genç.
- **Topluluk yükü bakım kapasitesinin üzerinde:** **176 açık PR**, 57 açık issue; yalnızca 11 katkıcı. İnceleme ve birleştirme darboğazı belirgin.
- **Kazançlar bağımsız doğrulanmadı:** +11,5/+4,5/+11,8 puanları Google ekibinin kendi ölçümü; bağımsız tekrar (replication) bulunmuyor ve taban harness'ın iyi tune edilmemiş olması kazancın bir kısmını açıklıyor olabilir.
- **Linux zorunlu:** Python 3.12 + uv şart, yalnızca POSIX; Windows resmî desteklenmiyor.
- **Ağır kurulum ve maliyet:** Node 20+, Google Cloud CLI, Docker (WorkBuddy), Pandoc + Poppler (LAB), benchmark başına ayrı `.venv`; model destekli koşular Vertex AI faturalandırır, `k` her adımda maliyeti katlar, judge ayrı koşar.
- **Benchmark lisansları:** WorkBuddy-Bench özel Tencent lisansı ve **bölgesel kısıtlama** içeriyor; LAB/JobBench upstream lisanslarına tabi. Ticari kullanımda hukuk kontrolü şart.
- **Değerlendirme kirliliği riski:** yürütücünün ağ erişimi sınırsız, Codex sandbox kapalı; rubrikler internette olabilir — ağ kısıtlaması yapılandırılmazsa sonuçlar şişer.
- **Ölçüm kayması:** judge modeli değişince sonuç değişiyor; `--k`, `--mode`, seed, subset ve yürütücü aynı tutulmazsa karşılaştırma geçersiz.
- **Resmî ürün değil:** Google'ın resmî desteklediği ürün değil, bakım garantisi yok; arşivde de değil ama aktifliği zayıflamış görünüyor.

## Repo sağlığı
- Yıldız: **31.431** · Son commit: **2 Kasım 2026** · Açık issue: **57** (176 açık PR ile birlikte toplam 233) · Son sürüm: **yok** (release 404; paket v0.1.0) · Fork: **3.119** · 21 commit · 11 katkıcı · 6 Ekim 2026'da oluşturuldu
- Değerlendirme: durgun — arşivde değil (archived: false) ancak son push 2 Kasım 2026; ~7 haftadır commit yok, sürüm ve CI yok, 176 açık PR birikmiş durumda.

## Best practices
- **Senaryo:** Kurulumu doğrulamak → **Nasıl kullanılır:** `uv venv --python 3.12 .venv && uv pip install -e '.[render]'`, sonra `harness2-demo --output runs/demo --k 2` çalıştır; demo kimlik istemez (önceki `--k 2` hatası #185 kapatıldı).
- **Senaryo:** Benchmark koşusu → **Nasıl kullanılır:** Linux'ta `harness2-setup lab` (veya `jb`/`wb`), `harness2-check --bench lab` ile kimlik ve bağımlılıkları doğrula; ilk koşuyu `--dry-run` ve `--max-tasks 1` ile küçük tut.
- **Senaryo:** Maliyet kontrolü → **Nasıl kullanılır:** Küçük bir domain seç, `--k 1` ile başla, kazancı gördükçe artır; run/judge/report komutlarında benchmark, executor, subset, `--k`, `--mode` ve seed'i birebir aynı tut; her konfigürasyon için ayrı `HARNESS2_RUNS_DIR` kullan.
- **Senaryo:** Değerlendirme güvenilirliği → **Nasıl kullanılır:** Koşudan önce executor ağ erişimini kısıtla (`docs/EXPERIMENTS.md#web-access`); aksi halde benchmark cevaplarına erişim sonucu şişirir.
- **Senaryo:** WorkBuddy-Bench → **Nasıl kullanılır:** Tencent lisansını ve bölgesel kısıtlamayı okumadan veri indirme; `--subset office|web|code` ile tek alt küme kur.
- **Senaryo:** Codex yürütücüsü → **Nasıl kullanılır:** `harness2-bridge` (LiteLLM + ADC) sunucusunu ayrı oturumda başlat, `--substrate cx` kullan; Codex'in sandbox'ının kapalı olduğunu bilerek güvenilmeyen görevlerde ayrı makine kullan.
- **Senaryo:** Tekrarlanabilirlik → **Nasıl kullanılır:** Judge modelini sabitle, upstream revizyonlarını ve `dependencies/ASSETS.json` hash'lerini kaydet; judge 429 verirse `harness2-judge`ı sonra tekrar çalıştır.

## Alternatifler
- **Meta-Harness** — etiketli eğitim bölmesi üzerinde çevrimdışı harness kodu arama; etiketli görevin varsa ve LAB'da (Gemini+Codex) Harness²'yi geçmesi gibi verimli arıyorsan
- **DSPy** — prompt/program optimizasyonu; ground-truth ile çalışır, tek katman. Harness²'nin daha dar ve olgun hâli.
- **GEPA** — yansıtıcı prompt evrimi; benzer felsefe, harness'ın tamamını kapsamıyor.
- **ReasoningBank / Reflexion** — çalışma anında sözel yansıtmayla bellek üzerinden uyum; tüm harness'ı yeniden yazmaz
- **TextGrad / ADAS** — metin "gradyanları" veya meta-ajanla yeni ajan kodu yazma; araştırma odaklı
- **OpenHands / SWE-agent / mini-swe-agent** — ajan yürütme ortamları; harness optimizasyonu yok, elle tune edilir.
- **Inspect / Promptfoo / lm-evaluation-harness** — değerlendirme çerçeveleri; optimizasyon yapmaz, Harness² ile birlikte kullanılabilir.

## Karar özeti
- ✅ **Kullan:** Ajan harness'ını araştırma/deney düzeyinde iyileştirmek istiyorsan; Linux + Vertex AI + benchmark bütçen varsa; JobBench/LAB/WorkBuddy'den birinde ölçüm yapacaksan; OpenCode/Codex tabanlı kendi iş akışını tune etmeyi düşünüyorsan.
- ❌ **Kullanma:** Sürüm, CI ve bakım garantisi arıyorsan (v0.1.0, 21 commit, 176 açık PR, ~7 haftadır commitsiz); Linux'ta değilsen; API maliyeti ve judge kotası sorun olacaksa; WorkBuddy lisansı/bölgesel kısıtlama uymuyorsa; bağımsız doğrulanmış kazanç veya resmî Google desteği bekliyorsan.
