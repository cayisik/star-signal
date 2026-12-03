# Harness² (harness2) — Model ağırlıklarını sabit tutup ajan harness'ını özyinelemeli olarak optimize eden Google Research çerçevesi

**Repo:** https://github.com/google-research/harness2 · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
Bir ajanın etrafındaki sistemi (system prompt, guardrails, memory, tool guidance, subagents, skills, scripts, plugins) "harness" olarak ele alıp, model ağırlıklarına dokunmadan bu harness'ı göreve göre kendi kendine iyileştiriyor. İki seviyeli özyineleme var: görev düzeyinde **Propose–Probe–Compose** ile aday düzenlemeler denenip davranış farklarından yeni harness birleştiriliyor; harnessing düzeyinde ise her görevden çıkan dersler kalıcı bir "improvement harness"a yazılıyor. Üç mesleki benchmark (JobBench, LAB, WorkBuddy-Bench), iki yürütücü (OpenCode varsayılan, Codex) ve paralel/sıralı özyineleme destekliyor.

## Kullanım alanları
- Ajan harness'ını (prompt, araç rehberi, hafıza, beceri, alt-ajan) ölçülebilir biçimde iyileştirmek.
- JobBench (mesleki iş), LAB (hukuk) ve WorkBuddy (ofis/web/kod) üzerinde harness denemeleri.
- Yeni bir modelde (GLM-5, Gemini 3.5 Flash) mevcut harness'ın ne kadar kazandırdığını ölçmek.
- OpenCode ile Codex yürütücülerini aynı görevlerde karşılaştırmak.
- Araştırma: ground-truth olmadan, karşılaştırmalı kanıtla ajan sistemi optimizasyonu (DSPy/GEPA hattının genişletilmişi).
- Kurumsal ajan çalışma alanını (kendi OpenCode/Codex tabanlı iş akışını) Harness² ile tune etmek.

## Avantajlar
- **Özgün yöntem:** iki seviyeli özyineleme; görev düzeyinde ground-truth geri bildirimi gerekmeden davranış karşıtlığından öğreniyor, model ağırlıkları sabit kalıyor.
- **Ölçülebilir kazanç:** tek adımda WorkBuddy-Bench'te +11,5 puan, JobBench'te +4,5, LAB kısmi geçme oranında +11,8 puan; `k` arttıkça kazanç sürüyor.
- **Tak-çalıştır:** 8 düzenlenebilir bileşen, `--mode parallel|sequential`, `--substrate cx` ile Codex; benchmark başına ayrı kurulum.
- **Düşük giriş eşiği:** `harness2-demo` deterministik ve **model kimliği gerektirmiyor**; kurulumu risksiz doğrulayabiliyorsun.
- **Mühendislik detayı:** 16 test dosyası, tipli CLI (`harness2`, `-judge`, `-report`, `-setup`, `-check`, `-demo`, `-bridge`), resume desteği, ajanlara token sızdırmayan `SCRUB_ENV` mekanizması.
- **Şeffaflık:** README, benchmark cevaplarının internette olabileceğini ve ağ kısıtlaması gerektiğini açıkça yazıyor; arXiv makalesi, site ve benchmark kılavuzları var.
- **Apache-2.0 + Google Research:** 22,7 bin yıldız, 2,3 bin fork, 11 katkıcı.

## Dezavantajlar
- **Erken araştırma kodu:** v0.1.0, toplam **21 commit**, tag/release yok, CI yok (`.github` yok); 11 katkıcı. Üretim altyapısı olarak kullanmak için çok genç.
- **Topluluk yükü:** **113 açık PR**, 38 açık issue, yalnızca 17 birleşmiş PR — inceleme kapasitesi talebin çok altında.
- **Linux zorunlu:** `pyproject` yalnızca POSIX; Windows resmî desteklenmiyor (topluluk flock shim'iyle deniyor).
- **Ağır kurulum:** Python 3.12/3.13 + uv, Node 20+, Google Cloud CLI, Docker (WorkBuddy), Pandoc + Poppler (LAB), benchmark başına ayrı `.venv`, `dependencies/` altında Bun indirmesi.
- **Maliyet ve süre:** model destekli koşular Vertex AI faturalandırır; `k` her adımda katlar, judge ayrı koşar. Offline/ücretsiz değerlendirme yok.
- **Benchmark lisansları:** WorkBuddy-Bench özel Tencent lisansı ve **bölgesel kısıtlama** içeriyor; LAB/JobBench upstream lisanslarına tabi. Ticari kullanımda hukuk kontrolü şart.
- **Değerlendirme kirliliği riski:** yürütücünün ağ erişimi sınırsız, Codex sandbox kapalı; rubrikler internette olabilir — ağ kısıtlaması yapılandırılmazsa sonuçlar şişer.
- **Hızlı başlangıç kırık:** README'deki `harness2-demo --output runs/demo --k 2` komutu `agg: StopIteration` ile düşüyor (issue #185, 5 Kasım 2026); `k=1` çalışıyor.
- **Resmî ürün değil:** Google'ın resmî desteklediği ürün değil, güvenlik ödül programı kapsamı dışında; bakım garantisi yok.
- **Ölçüm kayması:** judge modeli değişince sonuç değişiyor; `--k`, `--mode`, seed, subset ve yürütücü aynı tutulmazsa karşılaştırma geçersiz.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **26.593** · Fork: **2.651** · Açık issue/PR: **200** · Son push: 2026-11-02 · Son sürüm: yok
- Son commit: **2 Kasım 2026** · Yıldız: **22.716** · Fork: 2.262 · Açık issue: **38** (151 sayısı PR'lar dahil) · Açık PR: **113**
- Son sürüm: **yok (v0.1.0)** · 21 commit · 11 katkıcı · 6 Ekim 2026'da oluşturuldu, ilk commit 8 Ekim · ~7,1 MB
- Değerlendirme: **aktif ama erken araştırma kodu** — düzenli commit var, sürüm ve CI yok; PR/issue birikimi bakım kapasitesinin üzerinde.

## Best practices
- **Senaryo:** Kurulumu doğrulamak → **Nasıl kullanılır:** `uv venv --python 3.12 .venv && uv pip install -e '.[render]'`, sonra `harness2-demo --k 1` çalıştır (k=2 şu an #185 nedeniyle kırık); demo kimlik istemez.
- **Senaryo:** Benchmark koşusu → **Nasıl kullanılır:** Linux'ta `harness2-setup lab` (veya `jb`/`wb`), `harness2-check --bench lab` ile kimlik ve bağımlılıkları doğrula; ilk koşuyu `--dry-run` ve `--max-tasks 1` ile küçük tut.
- **Senaryo:** Maliyet kontrolü → **Nasıl kullanılır:** Küçük bir domain seç, `--k 1` ile başla, kazancı gördükçe artır; run/judge/report komutlarında benchmark, executor, subset, `--k`, `--mode` ve seed'i birebir aynı tut; her konfigürasyon için ayrı `HARNESS2_RUNS_DIR` kullan.
- **Senaryo:** Değerlendirme güvenilirliği → **Nasıl kullanılır:** Koşudan önce executor ağ erişimini kısıtla (`docs/EXPERIMENTS.md#web-access`); aksi halde benchmark cevaplarına erişim sonucu şişirir.
- **Senaryo:** WorkBuddy-Bench → **Nasıl kullanılır:** Tencent lisansını ve bölgesel kısıtlamayı okumadan veri indirme; `--subset office|web|code` ile tek alt küme kur.
- **Senaryo:** Codex yürütücüsü → **Nasıl kullanılır:** `harness2-bridge` (LiteLLM + ADC) sunucusunu ayrı oturumda başlat, `--substrate cx` kullan; Codex'in sandbox'ının kapalı olduğunu bilerek güvenilmeyen görevlerde ayrı makine kullan.
- **Senaryo:** Tekrarlanabilirlik → **Nasıl kullanılır:** Judge modelini sabitle, upstream revizyonlarını ve `dependencies/ASSETS.json` hash'lerini kaydet; judge 429 verirse `harness2-judge`ı sonra tekrar çalıştır.

## Alternatifler
- **DSPy** — prompt/program optimizasyonu; ground-truth ile çalışır, tek katman. Harness²'nin daha geniş ve geri bildirimsiz hali.
- **GEPA** — yansıtıcı prompt evrimi; benzer felsefe, harness'ın tamamını kapsamıyor.
- **TextGrad** — metin "gradyanları" ile optimizasyon; araştırma odaklı.
- **OpenHands / SWE-agent / mini-swe-agent** — ajan yürütme ortamları; harness optimizasyonu yok, elle tune edilir.
- **OpenAI Agents SDK / Claude Agent SDK** — kendi harness'ını kurmak için; hazır optimizasyon döngüsü yok.
- **LangGraph / AutoGen** — çoklu ajan orkestrasyonu; ölçüm ve optimizasyon katmanı ayrı.
- **Inspect / Promptfoo / lm-evaluation-harness** — değerlendirme çerçeveleri; optimizasyon yapmaz, Harness² ile birlikte kullanılabilir.

## Karar özeti
- ✅ **Kullan:** Ajan harness'ını araştırma/deney düzeyinde iyileştirmek istiyorsan; Linux + Vertex AI + benchmark bütçen varsa; JobBench/LAB/WorkBuddy'den birinde ölçüm yapacaksan; OpenCode/Codex tabanlı kendi iş akışını tune etmeyi düşünüyorsan.
- ❌ **Kullanma:** Sürüm ve bakım garantisi arıyorsan (v0.1.0, 21 commit, 113 açık PR); Linux'ta değilsen; API maliyeti ve judge kotası sorun olacaksa; WorkBuddy lisansı/bölgesel kısıtlama uymuyorsa; hızlı kurulum ve kararlı bir demo bekliyorsan; resmî Google desteği arıyorsan.
