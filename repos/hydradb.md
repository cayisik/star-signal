# HydraDB — S3 uyumlu nesne deposu üzerinde çalışan, Rust ile yazılmış dağıtık graf veritabanı motoru

**Repo:** https://github.com/hydra-db/hydradb · **Dil:** Rust · **Lisans:** ELv2 (Elastic License 2.0, kaynak-açık)

## Ne işe yarar?
HydraDB, graf verisini (düğüm, etiket, tipli ilişki ve özellikler) S3 uyumlu nesne deposunda kalıcı tutan bir graf veritabanı motorudur. Kalıcı katman SlateDB (WAL, manifest, SST) ve değişmez CSC indeks nesillerinden oluşur; `graph-node` ve `graph-indexer` süreçleri yalnızca atılabilir bellek/SSD önbelleği tutar, böylece sorgu ve indeksleme katmanları bağımsız ölçeklenir. İstemciler Neo4j Bolt 5.x sürücüleriyle veya HTTPS üzerinden JSON/NDJSON API ile bağlanır; sorgu dili OpenCypher'ın pratik bir alt kümesidir ve GraphBLAS ile yol/komşuluk hesapları yapar. Depo yalnızca motoru içerir; "hosted HydraDB" bulut hizmeti ve ajan eklentileri (MCP, Claude Code, Cursor) ayrı repolardadır.

## Kullanım alanları
- S3 üzerinde graf tutmak isteyen altyapı ekipleri: ayrı bir graf veritabanı kümesi işletmeden nesne deposu + hesaplama ölçekleme
- Neo4j sürücüleriyle uyumlu kalmak isteyen mevcut uygulamalar (Bolt 5.x, `neo4j://` ve TLS ile `neo4j+s://`)
- GraphRAG / ajan hafızası gibi ilişki ağırlıklı AI iş yükleri (projenin hedeflediği asıl senaryo; ancak bulut tarafı ayrı ürün)
- Snapshot tutarlı okuma ve grafik yolu sorguları (`algo.SPpaths`, `algo.SSpaths`, `algo.MSpaths`, `algo.degree`) gerektiren analitik sorgular
- Docker ile hızlı yerel deneme: `ghcr.io/hydra-db/hydradb` (linux/amd64 ve arm64), Bolt 7687 / HTTP 8443 / admin 9090
- Kendi bulut öncesi değerlendirme veya benchmark tekrarı: harness `hydra-db/benchmark` reposunda

## Avantajlar
- Nesne deposu doğal mimari: graf kayıtları SlateDB anahtarı olarak S3'te; hesaplama düğümleri yeniden başlarken graf taşınmaz
- Yazıcı devri güvenli tasarlanmış: nesne deposu CAS lease + SlateDB writer epoch ile eski yazıcılar dışlanıyor
- Sorgu başına tek sabitlenmiş snapshot → tutarlı okuma; indeks geride kalsa da görünür WAL kuyruğu uygulanıyor
- Tanıdık istemci yüzeyi: Neo4j Bolt 5.x sürücüleri ve tipli JSON / akışlı NDJSON HTTP API
- Sınırlı işletim: auth, zaman aşımı, sonuç limiti, geri baskı, iptal, önbellek bütçesi, metrik ve izleme (OTLP) çalışma zamanında var
- Hızlı sürüm ritmi: Eylül–Aralık 2026 arasında v0.2.0'dan v0.6.0'a 5 sürüm; OpenCypher TCK CI'da çalışıyor

## Dezavantajlar
- Kaynak-açık ama OSI açık kaynak değil: ELv2, yazılımı üçüncü taraflara yönetilen/hosted hizmet olarak sunmayı yasaklar (GitHub API lisansı `NOASSERTION` döner; üçüncü taraf siteler ise yanlışlıkla AGPL-3.0 yazabiliyor)
- Henüz 0.x (v0.6.0) ve hızlı değişiyor: README, 0.4.x'in normal yazmada yığın taşmasıyla çökebildiğini hatırlatıyor (0.5.0+ gerekli); varsayılan Cypher motoru "deneysel", alternatif `legacy`/`datafusion` seçilebiliyor
- OpenCypher'ın tamamı değil: "pratik bir alt küme"; `GROUP BY ALL` gibi Cypher 25 sözdizimi v0.3.0'da hata veriyor (issue #292). Neo4j uyumluluğu bekleyen sorgular test edilmeli
- Kaynaktan derleme zahmetli: Rust 1.99+, C/C++ araç zinciri, `libcypher-parser` ve SuiteSparse GraphBLAS; kurulum dokümanında LAGraph eksikliği nedeniyle derleme/link hatası bildirilmiş (issue #399)
- 223 açık issue ve bilinen hatalar: sıfır kapasiteli önbelleğin tüm önbelleği boşaltması (#279), indexer'ın `GRAPH_CELLS` varsayılanı uyuşmazlığı (#271), aralıklı düşen lease testleri (#424)
- Topluluk sinyali zayıf: 13 binden fazla yıldız ve 5.323 fork'a karşılık yalnızca 9 izleyici; yıldız sayısı olgunluk göstergesi sayılmamalı. Bu depo motor; ajan hafızası/GraphRAG için öne çıkarılan bulut ürünü ayrı ve ücretli ($25 / 30 gün deneme, sahiplenilmeyen veritabanı 30 günde silinir)

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **13.162** · Fork: **5.321** · Açık issue/PR: **223** · Son commit: **2026-12-18** · Son sürüm: **v0.6.0** (2026-12-15) · Son push: 2026-12-18 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit 18 Aralık 2026 (2026-12-18), son sürüm v0.6.0 15 Aralık 2026'da çıkmış; 223 açık issue/PR yükü yüksek ama geliştirme düzenli.

## Best practices
- **İlk deneme (Docker, tek düğüm):** `ghcr.io/hydra-db/hydradb:latest` imajını README'deki loopback'e bağlı, `CLOUD_PROVIDER=local`, `GRAPH_ALLOW_PLAINTEXT=true` ve 0600 izinli token dosyasıyla çalıştır → `/readyz` ile bekle → Neo4j Python sürücüsüyle `MERGE`/`MATCH` duman testi yap. Yalnız yerel geliştirme için; üretimde TLS'i aç (`GRAPH_ALLOW_PLAINTEXT` kaldır) ve token'ı secret manager'dan ver.
- **Derleme öncesi ortam:** Ubuntu/WSL'de `libcypher-parser-dev libgraphblas-dev cmake clang libclang-dev` paketlerini kur, `just native-check` ile bağlantıyı doğrula; eksik LAGraph hatası alırsan README'deki "Run a local node" adımı yerine Docker imajını tercih et.
- **Cypher uyumluluğu testi:** Üretim sorgularını bağlamadan önce `cypher-compat.md` ile karşılaştır; `GROUP BY ALL` gibi desteklenmeyen sözdizimini yeniden yaz. Docker'da motor seçimini `GRAPH_CYPHER_ENGINE=legacy` veya `datafusion` ile sabitleyip sürüm yükseltmelerinde regresyon testi koş.
- **S3 üretim kurulumu:** Kalıcı veriyi yalnızca S3 uyumlu depoya bırak, düğüm önbellek dizinini (`GRAPH_DATA_CACHE_DIR`) geçici diskte tut; en az bir `graph-indexer` çalıştır ve `GRAPH_CELLS` değerini `graph-node` ile aynı ver (varsayılan uyuşmazlığı #271).
- **Sürüm sabitleme:** `latest` yerine sürüm etiketi (`0.6.0`) veya `sha-<commit>` kullan; 0.4.x'ten yükseliyorsan yığın taşması düzeltmesi için 0.5.0+ şart.

## Alternatifler
- **Neo4j** — olgun, tam Cypher ve geniş ekosistem istiyorsan; S3-native değil ama dokümantasyon ve topluluk çok daha yerleşik
- **Memgraph** — Bolt uyumlu, bellek içi hızlı graf analitiği öncelikliyse ve nesne deposu şart değilse
- **FalkorDB** — GraphBLAS tabanlı seyrek matris yaklaşımını Redis üzerinde, daha basit tek düğüm kurulumla istiyorsan
- **SurrealDB / Apache AGE (PostgreSQL)** — grafı mevcut çok modelli veya ilişkisel altyapıya eklemek istiyorsan
- **Kuzu / DuckDB-tarzı gömülü çözümler** — tek makinede yerel analitik graf sorgusu yeterliyse, dağıtık S3 mimarisine gerek yoksa
- **Hosted HydraDB (`npx @hydradb/setup`)** — motoru kendin işletmeden ajan hafızası için yönetilen graf istiyorsan (bulut bağımlılığı ve 30 gün sahiplenme kuralı ile)

## Karar özeti
- ✅ **Kullan:** Grafı S3 uyumlu nesne deposunda tutup hesaplamayı ayrı ölçeklemek istiyorsan; Neo4j Bolt sürücüleriyle çalışan deneysel/analitik bir graf katmanı arıyorsan; OpenCypher alt kümesi ve 0.x kırılmalarını kabul edip Docker ile pilot yapmaya hazırsan.
- ❌ **Kullanma:** Üretimde kararlı, tam Cypher uyumlu ve düşük issue yüklü bir graf veritabanı şartsa; ELv2'nin hosted hizmet yasağı iş modeline uymuyorsa; kaynaktan derleme için sistem bağımlılıklarıyla uğraşmak istemiyorsan veya yalnızca ajan hafızası istiyorsan (önce bulut ürününü/alternatiflerini değerlendir).
