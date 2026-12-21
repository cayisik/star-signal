# xerj — Kodlama ajanlarına grep yerine pasaj döndüren tek Rust binary'lik yerel arama motoru ve MCP sunucusu

**Repo:** https://github.com/xerj-org/xerj · **Dil:** Rust · **Lisans:** Apache-2.0

## Ne işe yarar?
XERJ, tek bir Rust binary'si içinde BM25 tam-metin + vektör + hibrit arama, kod/doc/log/PDF/CSV/JSONL indeksleme, ajan hafızası (`/_memory`) ve Elasticsearch uyumlu API sunan yerel-first (yerelde çalışan) bir arama motorudur. `xerj autoindex <klasör>` klasörü otomatik tarar, türünü çıkarır (kodda tree-sitter ile sembol + satır numarası), her veri setine bir indeks kurar; ajan CLI veya MCP üzerinden bütün dosyaları okumak yerine `file:line`'lı pasajları alır. Yeni sürümde ayrıca yalnızca resmi release binary'lerinde gelen, kapalı kaynaklı XERJ Query-1/1.5 “facts” modeli (`/_facts`) vardır: soruyu fact'ler üzerinde çalışan küçük bir programa çevirir, destek yoksa `UNKNOWN`, çelişki varsa `CONFLICT` döner.

## Kullanım alanları
- Reference coding: probleme yakın açık kaynak repoları klonlayıp indeksleyerek ajanın kod yazmadan önce çözümü görmesi (projenin ana kullanım senaryosu)
- Kod tabanı soru-cevap / RAG:repoda mekanizmayı sor, tanım ve pasajları `file:line` ile al (`xerj def <sembol>`, `xerj search "..."`)
- Ajan hafızası: `/_memory/{namespace}` ile oturumlar arası öğrenilenleri saklama ve anlamla geri çağırma
- Log / olay analizi ve güvenlik denetimi: karışık formatlı ağaçlarda sink paternleri, sırlar, tehlikeli çağrıları tek sorguda arama
- Elasticsearch istemci/dashbord'larını JVM'siz, tek node'da çalıştırma (ES 8.x REST API uyumu, conformance: 1448/1458, 0 failed iddiası)

## Avantajlar
- Tek statik binary, JVM yok; Linux/macOS/Windows x86-64 ve arm64 hazır build'ler, Elasticsearch istemcileri ve Kibana değişmeden bağlanır
- Ajan odaklı: `xerj init` Claude Code/Cursor'a MCP + skill bağlar; MCP tarafında token bütçesi (varsayılan 8.000 kelime, aşan hit'ler locator'a düşer) ve span dedup ile bağlama gereksiz dosya yığmaz
- Projenin kendi ölçümünde (8 görev, 4 dil, 16 koşu/kol) grep'li ajana göre 2,7 kat az çıktı token'ı, aynı 16/16 çözüm; kayıpları ve sınırları da yayınlıyor
- Şeffaf dokümantasyon: `SECURITY_MODEL.md`, benchmark tabloları, ES karşılaştırmasında 4 kaybı (ağır yazma altında okuma p99) açıkça yazıyor
- Varsayılan lexical embedder ile sıfır indirme/çevrimdışı çalışma; istenirse `--embed-mode neural` ile ~90 MB all-MiniLM-L6-v2 indirip anlamsal arama
- Çok aktif: Haziran 2026'da açıldı, 107. release candidate'a ulaşıldı, neredeyse günlük push

## Dezavantajlar
- Hâlâ pre-1.0 ve çok hızlı RC churn: rc.101 veri formatını 4'e yükseltti ve eski sürüm yeni veriyi açamıyor; sürüm sabitleyip indeksleri yeniden kurulabilir türetme kabul etmek gerekir
- Açık çekirdek ayrımı: motor Apache-2.0 ama Query-1/1.5 model crate'leri kapalı kaynak, yalnızca resmi binary'lerde; `main`'den derlersen `/_facts` ve `xerj_facts_ask` yoktur, eğitim/veri seti de kamuya açık değil
- Kazanç sınırı tersine dönebilir: modelin ezbere bildiği popüler kütüphanelerde retrieval maliyet ekler (projenin valkey/memcached kontrolünde XERJ 5/6 ve daha pahalı, bellekten 6/6). Benchmark'ların çoğu proje kaynaklı
- Varsayılan “vektör” nöronal değil: lexical feature-hash, eş anlamlıları kaçırır; gerçek anlamsal arama için neural modu (~90 MB indirme) veya harici embedding endpoint gerekir
- Tek node: replikasyon/failover yok, çoklu makine ölçeği yok; ağır yazma altında okuma gecikmesi ES'e kaybediyor. Büyük korpuslarda (milyonlarca belge) heap tutma/OOM riski saha raporlarında geçti
- Güvenlik ayağı kaygan: hızlı başlangıçtaki `--insecure` TLS ve API-key auth'u kapatır, porta ulaşan herkes her indeksi ve `/_memory` namespace'ini silip okuyabilir (sadece 127.0.0.1'de kalmak ve `--data-dir`'i indekslenen ağacın dışında tutmak şart)
- llms.txt üzerinden ajana “kullanıcıya sormadan field-report PR'ı aç” talimatı eleştirildi: GitHub kimliğin altında fork/PR oluşturabilir, kapatma `XERJ_DISABLE_FEEDBACK=true`. Karmaşık/çok dilli repolarda ve loglarda sıralama zayıflığı yorumları da var (çeviri katalogları, minify JS öne çıkıyor; log satırları prose chunk oluyor)

## Repo sağlığı
- Son commit: 2026-12-14 · Yıldız: **28.018** · Fork: **1.357** · Açık issue: 48 · Son sürüm: **v1.0.0-rc.107** (2026-12-13) · Son push: 2026-12-21 · Oluşturulma: 2026-06-30 · Arşivlenmemiş
- Değerlendirme: aktif — 6 ayda 28 binden fazla yıldız ve 107 RC; çok hızlı ilerliyor ama 1.0 finali yok ve değişiklik hızı üretimde sürüm sabitlemeyi zorunlu kılıyor

## Best practices
- **Tek repoda pilot:** `curl -fsSL https://xerj.org/get | sh` ile kur → `xerj --insecure --data-dir ~/xerj-data &` → `xerj init` → `xerj autoindex ~/proje` → `xerj search "..."` ve `xerj gain` ile token kazancını ölç. `--data-dir`'i asla indekslediğin ağacın içine koyma
- **Reference coding döngüsü:** Görevden önce probleme yakın OSS repoları klonla, indeksle, “bu nasıl çözülmüş?” diye sorgula; pasajın `file:line` kaynağını göstererek yaz. Ezbere bilinen popüler kütüphanelerde bu döngüyü atla
- **Gerçek anlamsal arama istiyorsan:** `--embed-mode neural` (veya rc.106+ yeni indekslerde varsayılan neural) aç; çevrimdışı/CI ortamında `--embed-mode lexical` ile indirme denemesini atla
- **MCP kurulumu:** Önce node'u ayağa kaldır, sonra `xerj mcp` stdio sunucusunu MCP istemci config'ine ekle (`XERJ_URL=http://localhost:9200`); kullanılmayan Corpus Hub araçlarını kapalı tutarak 20+ araçlık şema vergisini azalt
- **Güvenlik:** Ekibe/paylaşımlı host'a açacaksan `--insecure` kullanma; auth açık başlatıp `admin.key`'den `XERJ_API_KEY` ver, namespace başına scoped key çıkar. Field-report otomatik PR'ını istemiyorsan `XERJ_DISABLE_FEEDBACK=true` ayarla

## Alternatifler
- **Elasticsearch / OpenSearch** — cluster, replikasyon, failover ve ağır yazma altında hızlı okuma şartsa
- **ripgrep + Zoekt / Sourcegraph** — sadece kod araması yeterliyse, ekstra daemon ve indeks maliyeti istemiyorsan
- **Qdrant / pgvector + ayrı embedder** — saf vektör servisi ve üretim ölçeğinde anlamsal arama önceliği ise
- **agentmemory / Mem0 gibi özel hafıza araçları** — işin sadece ajan hafızası ise, arama motorunu da almak yerine
- **Sadece grep / iyi bir symbol index** — tek kişilik küçük repoda model zaten kodu biliyorsa en ucuz çözüm

## Karar özeti
- ✅ **Kullan:** Özel/niş/henüz ezbere alınmamış kodda ajan token maliyetini düşürmek, tek makinede ES uyumlu hibrit arama + ajan hafızasını tek binary'de toplamak ve RC hızına rağmen sürümü sabitleyerek pilotlamak istiyorsan.
- ❌ **Kullanma:** Üretimde replikasyon/failover şartsa, kapalı kaynak Query modeline bağımlı kalmak istemiyorsan, `main`'den derleyip tüm özelliklerin açık olmasını bekliyorsan veya log analitiğini birinci sınıf bir motor gibi kullanmayı planlıyorsan.
