# dsh-memory (灵枢 / Lingshu) — ajan konuşmalarını denetlenebilir düz markdown hafıza grafiğine dönüştüren DSH hafıza altyapısı

**Repo:** https://github.com/FuRongJun-1999/dsh-memory · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Lingshu, DSH oturumlarındaki konuşmaları düz markdown dosyalarından oluşan bir "bilişsel grafiğe" (`md_cg/`) yazan hafıza altyapısı. Neyin kaydedileceği ve yazmanın geçip geçmeyeceği deterministik kurallara bağlı. Aynı stdio MCP sunucusu (`python -m md_cg.mcp_server`) DSH, Codex CLI, Claude Code ve diğer MCP host'larına takılabiliyor; DSH'de otomatik kayıt/geri çağırma kancaları var.

## Kullanım alanları
- Oturumlar arası kararlar, tercihler ve tarihler
- Çok ajanlı ekipte ortak hafıza (`--serve` ile tek beyin)
- Kimin neyi, hangi kanıtla yazdığının denetimi (`cg(op=audit)`, `cg(op=verify)`)
- Uzun oturumlarda `contextWindow` ile son konuşmalar
- Hassas bilgiyi katmanlara ayırma: `contextual` doğrudan, `knowledge`/`structural`/`self` sıkı kapılı
- `/lingshu` panelinde düğüm görüntüleme

## Avantajlar
- **Tek gerçek kaynak markdown:** hafıza `md_cg/` altında insan okunur md; indeksler (`_refindex.json`, `_sources.json`) türetilmiş hızlandırıcı, yeniden kurulabiliyor. Ana hatta SQLite/vektör DB yok; `dbPath` yalnızca eski rol yapısı için, hafıza saklamıyor.
- **Deterministik yazma kapısı:** `mdcg_remember(gated=true)` ACCEPT/MERGE/DROP/DEFER sonuçlarından birini veriyor; başarı yalnızca `committed` ile bildiriliyor.
- **Katmanlı izin:** varsayılan `guest` salt-okunur; yazma için `MDCG_TOKEN`, `MDCG_WRITE_GATE` (`off`/`warn`/`enforce`) ve katman kapıları. `MDCG_REVIEW_DUAL_CHECK=1` çift inceleme; `importance >= 0.7` otomatik `protected`.
- **Ayarlanabilir otomatik kayıt:** varsayılan yalnızca gerçek kullanıcı mesajları (`userMessage: true`); asistan yanıtı ve araç çıktısı kapalı. Alt ajan oturumları (alanlar mevcutsa) tamamen, `relay` mesajları mesaj düzeyinde filtreleniyor; `desensitize`/`dedupe` açık.
- **Otomatik geri çağırma:** her system-prompt birleştirmesinde bu oturumun zaman çizelgesi (`autoRecallLimit: 4`) enjekte ediliyor; kimlik bloğu isteğe bağlı (3 kayıt/160 karakter). Enjeksiyon "güvenilmeyen tarihsel metin" sınırı ve `{{` kaçışıyla yapılıyor.
- **Performans iddiası:** Rust ile yazılmış sıfır bağımlılıklı arama motoru; yazarın `hive-memory-bench` ölçümünde yazma 0,013–0,020 sn, rakiplerde 75,7–658,5 sn. Bu, projenin kendi benchmark'ı; iki üçüncü taraf doğrulama iddiası var.

## Dezavantajlar
- **Gizlilik yükü:** kullanıcı mesajları varsayılan olarak düz metin md olarak `~/.dsh/.dsh-memory/data/mdcg` altına yazılıyor; şifreleme yok. `desensitize` maskeleme yapsa da anahtar/müşteri adı/iç yol diskte kalıcı olabilir. Oturum kimliği için DSH oturum dosyaları okunuyor; `zstandard` yoksa bu özellik devre dışı kalıyor; fonksiyon `None` döner ve nedenini `reason` alanına yazar.
- **Otomatik geri çağırma sınırlı:** enjeksiyon yalnızca bu oturumun zaman çizelgesini getiriyor; başka oturumdaki `knowledge` katmanı kendiliğinden görünmüyor. README'nin "yeni oturumda otomatik hatırlar" anlatımıyla çelişen bu durum #749'da açık; ajan `mdcg_recall` çağırmazsa bilgi görünmez.
- **Tekrar enjeksiyonu metin tekrarına yol açıyor:** aynı hatıra bloğunun her turda yeniden verilmesi, beş kollu testte ikinci turdan itibaren uzun birebir tekrarlara neden olmuş (#739).
- **Geri çağırma açıkları:** etikete göre filtre yok (#721), çalışma alanı izolasyonu yok (#694), `time_window` devralınan `created_at` yüzünden geçmişe düşebiliyor (#768), iç içe köklerde yinelenen düğümler var (#770). Hassas veri uçtan uca testi (#773) tamamlanmamış.
- **DSH sürüm kırılganlığı:** README rozeti 0.2.1-rc.2'yi doğrulanmış gösteriyor; rc.3'te `/lingshu` sürekli 503 (#699). 0.9.9'da araç adlarından `lingshu_` öneki kaldırıldı (BREAKING); eski adla yazılmış otomasyon "unknown tool" alır; 0.9.12+ isteğe bağlı alias sunuyor.
- **Ağır ve karmaşık:** npm paketi 8,3 MB/1.830 dosya (açılmış 27,4 MB); 30+ ayar; Rust motoru, swarm, compiler ve hive katmanları var. Node 22.19+, Python, tam benchmark için Rust toolchain gerekiyor. Dokümanlar Çince öncelikli; README başlığı hâlâ v0.9.17 (son sürüm 0.9.22), disiplin listesi bir yerde 18, başka yerde 19 madde; 2.160 commit yazara, 69 commit ikinci katkıcıya ait.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **772** · Fork: **76** · Açık issue/PR: **3** · Son push: 2026-12-03 · Son sürüm: **v0.11.3** (2026-12-02)
- Son commit: **5 Kasım 2026** · Yıldız: **601** · Açık issue: **11** (+1 PR) · Son sürüm: **v0.9.22** (3 Kasım 2026, 34 sürüm)
- Değerlendirme: **aktif** — commit son sürümden iki gün sonra; 62 fork ve 35 katkıcı var; açık issue'ların çoğu ürün kararı, DSH rc uyumu kırılgan.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** `npx @furongjun1999/dsh-memory init` ile üç soruyu yanıtla; `python -m md_cg.mcp_server` çalıştırıp `initialize` yanıtını gör. Varsayılan `guest` salt-okunur; yazma için token gerekir.
- **Senaryo:** Depolama/yedek → **Nasıl kullanılır:** `MDCG_ROOT`'u proje dışında ayrı dizine ver; md dosyalarını git veya düzenli yedekle. İndeksleri yedekleme; bozulursa yeniden kurulur, asıl veri md.
- **Senaryo:** Yazma kapısı → **Nasıl kullanılır:** önce `MDCG_WRITE_GATE=warn`, `cg(op=info).write_gate` sayacını izle; oturunca `enforce`. `designer` token'ını yalnızca yazacak ajana ver.
- **Senaryo:** Kayıt doğrulama → **Nasıl kullanılır:** `cg(op=write)` çağrısında `aliases` ve `content_kind` ver; `committed` görmeden başarı sayma. `importance >= 0.7` düğümü korur; silmek için `override=True` gerekir.
- **Senaryo:** Başka oturumdan getirme → **Nasıl kullanılır:** otomatik enjeksiyona güvenme; `mdcg_recall`/`cg(op=read)` ile açıkça ara. Aynı bloğu her turda yeniden enjekte etme (#739).
- **Senaryo:** DSH yükseltmesi → **Nasıl kullanılır:** yeniden başlat, `/lingshu` ve araç adlarını kontrol et; 0.9.9 öncesi `lingshu_*` çağrılarını taşı, sürümü sabitle.

## Alternatifler
- **DSH oturum geçmişi + AGENTS.md** — yalnızca kalıcı kural/tercih; semantik arama ve katmanlı kapı yok.
- **dsh-memento / dsh-auto-memory** — daha hafif DSH hafıza eklentileri; az yapılandırma, az denetim.
- **mem0 / Zep** — LLM çıkarımlı, vektör tabanlı, genelde bulut; kolay kurulum, farklı gizlilik/maliyet.
- **Basic Memory / Obsidian + MCP** — düz markdown notlar; deterministik yazma kapısı ve denetim yok.
- **Kendi SQLite/vektör çözümün** — tam kontrol ve ölçek; bakım ve değerlendirme yükü sende.

## Karar özeti
- ✅ **Kullan:** Yerel, denetlenebilir, düz metin hafıza; çok hostlu ajan düzeni; katmanlı izin ve "kanıtla yazma" disiplini.
- ❌ **Kullanma:** Sıfır yapılandırma, otomatik oturumlar arası hatırlama veya şifreli hassas hafıza; en güncel DSH rc; 8 MB paket ve Çince doküman sorunsa.
