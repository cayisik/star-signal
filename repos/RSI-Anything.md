# RSI-Anything — Dünya modeli (world model) tahminleriyle kendini yinelemeli olarak geliştiren, alan-bağımsız ajan çerçevesi

**Repo:** https://github.com/Gen-Verse/RSI-Anything · **Dil:** Python (repo istatistiğinde HTML önde; ağırlık doküman/şekillerde) · **Lisans:** Apache-2.0

## Ne işe yarar?
Kodun bir aday çözüm üretmesini, bir "dünya modeli"nin (JEPA-Anything) bu adayların sonuçlarını tahmin etmesini ve gerçek geri bildirimle en iyisinin seçilmesini sağlayan bir çerçevedir. Seçilen sonuçlarla politika ve dünya modeli güncellenir; bu döngü (öner → tahmin et → seç → değerlendir → öğren → koru) kod düzeltme, GUI etkileşimi, laboratuvar planlama, reaksiyon optimizasyonu ve immünoloji gibi farklı alanlarda tekrarlanır. Yani "deneme-yanılmayla her turda biraz daha iyileşen ajan" fikrinin somut, çalışan kod hâli.

## Kullanım alanları
- Kod onarımı araştırması: CodeContests, APPS, LiveCodeBench üzerinde tahmin-güdümlü aday seçimi
- GUI/bilgisayar kullanımı ajanları: MiniWoB++ ve OSWorld deneyleri
- Laboratuvar protokol planlama (LabHorizon F200) ve kimya reaksiyon koşulu optimizasyonu (Suzuki)
- Bilimsel ajan iş akışlarında hipotez üretimi (immünoloji uygulaması)
- Kendini geliştirme (RSI) ve dünya modeli araştırmaları için referans uygulama
- Yeni bir alana "domain adapter" yazarak aynı döngüyü taşıma (issue #2'de güvenlik/CTF önerisi tartışılıyor)

## Avantajlar
- Araştırma reposu için alışılmadık derecede titiz: SHA256'lı asset manifestosu, sürümlü release (`assets-v1`), CI workflow'ları, 124+ test, smoke config'ler
- Sonuçlar iddialı ve çeşitli: reaksiyon optimizasyonunda %96.15'e karşı Bayes optimizasyonu %82.16; laboratuvar planlamada 5 sürümde %21.80 → %46.01
- Tek bir paylaşımlı döngü (propose→predict→select→evaluate→learn→retain) 5 farklı alana uyarlanmış; adapter mimarisi genişletilebilir
- Apache-2.0 — ticari kullanıma açık, model/kontrol noktaları ve veri setleri (Hugging Face) yayınlanmış
- CLI akışı (`rsi plan/run/status/report`) resume ve smoke test destekli; `--inputs recorded` ile ağır eğitim olmadan kısmi doğrulama mümkün
- Çok aktif: repo 8 Ekim 2026'da açıldı, ~1 haftada 26 commit, PR'lar hızla merge ediliyor, issue'lara yanıt geliyor

## Dezavantajlar
- Çok yeni (Ekim 2026) ve tek grup (Gen-Verse / PhAI Labs) tarafından geliştiriliyor; bağımsız doğrulama/tekrarlama henüz yok
- Donanım eşiği yüksek: üreme deneyleri 8× A800 sınıfı GPU'da paketlenmiş; issue #5'te RTX 4070'te bf16 yuvarlama farkı yüzünden `recorded` değerlendirmenin çöktüğü raporlanıyor — yani "aynı kod, farklı GPU, farklı sonuç" riski gerçek
- "Yinelemeli kendini geliştirme" iddiası tartışmalı: issue #3'te topluluk, kod onarımda coder'ın sabit tutulduğunu ve değerlendirme sırasında optimizer güncellemesi olmadığını; bunun RSI'den çok geri bildirim-güdümlü iyileştirme gibi göründüğünü soruyor — net bir yanıt henüz yok
- Kurulum zahmetli: Python 3.10 sabit, task başına ayrı venv (`.venv-code-repair`, `.venv-gui`), ~6.2 GB (evaluate) veya ~21.4 GB (full) baz model indirmesi, Linux odaklı akış
- PyPI paketi yok; tek release kod değil, asset arşivi (deneysel kontrol noktaları); immünoloji uygulaması gibi bazı alanlar kod olarak yeniden üretilemez
- Yıldız sayısı (735) henüz kod kullanımına değil, arXiv makalesinin popülaritesine işaret ediyor; üretim kullanımı için olgunluk kanıtı yok

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **1.226** · Fork: **129** · Açık issue/PR: **4** · Son push: 2026-10-13 · Son sürüm: **assets-v1** (2026-10-10)
- Son commit: 13 Eki 2026 (2 gün önce) · Yıldız: 735 · Açık issue: 4 · Son sürüm: `assets-v1` (10 Eki 2026, "Code repair reproduction assets v1")
- Değerlendirme: **aktif** — haftalık commit temposu, hızlı PR/issue yanıtları; ancak proje henüz 1 haftalık, "durgunluk" mu "ivme" mi ayrımı için erken

## Best practices
- **Senaryo:** Makaleyi derinlemesine anlamak → **Nasıl kullanılır:** Önce GitHub + arXiv 2610.13912'i okuyun, sonra `docs/benchmarks.md` ile metrik tanımlarını ve `docs/reproduction.en.md`'deki A800 donanım uyarılarını kontrol edin; `recorded` modunun GPU mimarisine duyarlı olduğunu baştan bilin.
- **Senaryo:** Kod onarım sonuçlarını doğrulama → **Nasıl kullanılır:** `rsi assets code_repair --profile evaluate` ile ~64 MB'lik evaluation arşivini indirip `python tasks/code_repair/reproduce.py evaluate --inputs recorded` çalıştırın; tam eğitim zincirini yeniden koşmaya gerek yok. `--verify` ile SHA256 kontrolü yapmayı atlamayın.
- **Senaryo:** En hafif deneme (macOS/dizüstü) → **Nasıl kullanılır:** `configs/gui/smoke.json` + Playwright Chromium ile tarayıcı smoke run'ı çalıştırın; GPU'suz ortamda çerçeveyi tanımanın en kolay yolu bu.
- **Senaryo:** Yeni bir alana taşıma (örn. güvenlik, veri analizi) → **Nasıl kullanılır:** `docs/workflow.md`'deki stage arayüzlerini izleyip mevcut bir adapter'ı (ör. `tasks/reaction_optimization`) şablon alın; önce smoke/evaluate modunda kanıt üretin, tam döngü sayılarını sonra hedefleyin.
- **Senaryo:** Reaksiyon/kimya optimizasyonu → **Nasıl kullanılır:** `tasks/reaction_optimization/infer.py`'yi kendi deney düzeneğinizin koşul uzayıyla eşleyin; Bayes optimizasyonuna alternatif olarak aynı deney bütçesinde karşılaştırmalı deney tasarlayın.

## Alternatifler
- **JEPA-Anything** — yalnızca tahmin edici dünya modeli altyapısı istiyorsanız, tam RSI döngüsüne gerek yoksa bunu kullanın
- **ScienceBuddy / diğer Gen-Verse repoları** — bilimsel ajan odaklı, daha kompakt bir kendini geliştirme akışı arıyorsanız
- **RLAnything / klasik RL ajanları** — GUI görevleri için dünya modeli yerine ödül tabanlı RL tercih ediyorsanız (makalede karşılaştırma var, RSI-Anything öne geçiyor)
- **DSPy / GEPA / OpenEvolve tarzı** — prompt ve programları dünya modeli olmadan evrimsel/otomatik optimizasyonla iyileştirmek istiyorsanız
- **ReasonFlux-Coder / Qwen2.5-Coder + test güdümlü best-of-n** — yalnızca kod onarımı gerekiyorsa, çerçevenin tamamı gereksiz ağırlık olur

## Karar özeti
- ✅ **Kullan:** RSI, dünya modeli ve tahmin-güdümlü ajan araştırıyorsanız; makaleyi yeniden üretmek istiyorsanız; kendi alanınıza adapter yazıp aynı döngüyü denemek istiyorsanız; geri bildirimi pahalı bilimsel optimizasyon döngüleri (kimya, laboratuvar) tasarlıyorsanız.
- ❌ **Kullanma:** Üretim sistemine hemen gömmek istiyorsanız (1 haftalık proje, dış doğrulama yok); A800 sınıfı GPU'nuz yoksa tam deneyleri (kod onarım eğitimi) planlıyorsanız; sadece olgun, savaş testinden geçmiş bir ajan framework'ü (LangGraph vb.) arıyorsanız; "RSI iddiası"nın bağımsız kanıtını bekleyen bir değerlendirmeci iseniz.
