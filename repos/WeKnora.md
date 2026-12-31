# WeKnora — Tencent'in üç modlu açık kaynak LLM bilgi platformu: dokümanları sorgulanabilir RAG'e, otonom ajana ve kendi kendini güncelleyen Wiki'ye çevirir

**Repo:** https://github.com/Tencent/WeKnora · **Dil:** Go (backend) + Vue 3 (arayüz) · **Lisans:** MIT (LICENSE dosyası 3. parti bileşen bildirimleri içerdiği için GitHub API "Other" gösterir)

## Ne işe yarar?
WeChat ekibinden çıkan, açık kaynaklı bir LLM bilgi platformu. Yüklediğiniz dokümanları üç biçimde kullanmanızı sağlar: atıflı soru-cevap (RAG), çok adımlı görevleri araçlarla yürüten otonom ajan (ReAct) ve dokümanlardan otomatik üretilip bakımı yapılan bir Wiki — üçü de aynı bilgi tabanı üzerinde çalışır. WeChat Dialog Open Platform'un motoru olarak üretimde kullanılmaktadır.

## Kullanım alanları
- **Şirket içi doküman arama:** PDF/Word/Excel/PPT/resim yükleyip kaynak gösteren cevaplar alma
- **Otomatik Wiki:** Dağınık dokümanları çapraz bağlantılı, sürüm geçmişi ve geri alma destekli Markdown wiki'ye dönüştürme
- **Ajan görevleri:** Skill sandbox (Docker/E2B), MCP araçları ve web aramasıyla çok adımlı araştırma/rapor üretimi
- **IM dağıtımı:** Slack, Telegram, Feishu, WeCom, DingTalk vb. 10 kanalda soru-cevap
- **AI araçlarına bilgi sunma:** Built-in MCP server ile Cursor/Claude'a bilgi tabanı yayınlama; agent-first CLI
- **Kurumsal yönetişim:** Çok departmanlı ortamlarda RBAC, denetim logu, OIDC ve GraphRAG ihtiyaçları

## Avantajlar
- Üç mod (RAG + ajan + wiki) tek kod tabanında, aynı bilgi tabanı üzerinde — ayrı sistemler kurma ihtiyacını azaltır
- Her bileşen değiştirilebilir: 29 LLM sağlayıcı, 8 vektör veritabanı (pgvector, Milvus, Qdrant...), 8 nesne depolama, 13 web arama
- Kurumsal özellikler MIT lisanslı repoda ücretsiz: 4 rollü RBAC, denetim logu, AES-256-GCM şifreleme, Langfuse izleme — rakiplerinde ücretli katman
- Go tabanlı backend: düşük kaynak tüketimi, yüksek eşzamanlılık; SQLite tabanlı "Lite" tek ikili dosya modu ile minimal kurulum
- Geniş entegrasyon yüzeyi: 10 IM kanalı, MCP server + MCP client, Chrome eklentisi, CLI, Go SDK, site gömme widget'ı
- Tencent'in üretimdeki ürününün motoru + çok aktif geliştirme (inceleme sırasında aktif, 3 haftada bir sürüm)

## Dezavantajlar
- **Dokümantasyon Çince öncelikli:** `.env` açıklamaları, API referansı ve FAQ büyük ölçüde Çince; İngilizce içerik sınırlı
- **Ağır kurulum:** Varsayılan 5+ konteyner; `full` profili (Neo4j, MinIO, Qdrant, Langfuse) ciddi kaynak ister
- **Hız > stabilite riski:** 660+ açık issue/PR, changelog "fix/harden" dolu; sürüm sabitlemeden güncellemek kırılma yaratabilir
- **Maliyetli yeniden indeksleme:** Reparse tam yeniden hesaplama yapıyor; chunk ayarlarıyla deneme-yanılma pahalı (popüler açık issue)
- **Çin ekosistemi ağırlıklı:** Veri kaynakları Feishu/WeCom/DingTalk/Yuque önce; Google Drive / SharePoint desteği yok (Confluence, Notion, GitLab, RSS var)
- **Güvenlik sizin sorumluluğunuz:** Kayıt varsayılan açık, README üretimde iç ağda çalıştırmanızı öneriyor; öğrenme eğrisi dik

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **39.813** · Fork: **5.720** · Açık issue/PR: **1.670** · Son commit: **2026-12-22** · Son sürüm: **v0.9.1** (2026-11-24) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve push 2026-12-22, son sürüm v0.9.1 (2026-11-24); yıldız 38.738 → 39.813, açık issue/PR 1.380 → 1.670.

## Best practices
- **Senaryo:** Verisi şirket dışına çıkmayacak iç bilgi tabanı → **Nasıl kullanılır:** Docker Compose ile self-host edin, `.env`'de `WEKNORA_VERSION`'ı sabitleyin, iç ağda çalıştırın; model için Ollama veya kurumsal API anahtarı bağlayın.
- **Senaryo:** Cursor/Claude/kod ajanlarına şirket bilgisi açmak → **Nasıl kullanılır:** v0.8.2+ built-in MCP Server kullanın; her workspace için ayrı `/mcp/<endpoint>` + kendi token'ı + KB kapsamı + rate limit tanımlayın.
- **Senaryo:** Dokümanlar sürekli güncelleniyor, wiki bayat kalmasın → **Nasıl kullanılır:** Wiki modu + GitLab/Confluence/RSS auto-sync birlikte kurun; ilk ingest maliyetinin LLM çağrısı başına olduğunu bütçeleyin (40k dokümana kadar ölçeklenir).
- **Senaryo:** Slack/Telegram'dan dokümana soru sorulacak → **Nasıl kullanılır:** IM kanallarını workspace bazında yapılandırın, kanal başına cevap dilini ve kapsamını ayarlayın; hassas KB'leri @mention kapsamıyla sınırlayın.
- **Senaryo:** Düşük kaynaklı lokalde deneme veya chunk kalitesiyle iterasyon → **Nasıl kullanılır:** Tek ikili "Lite" modla başlayın (SQLite); üretimde chunk düzenleme + sürüm geri alma özelliğini kullanın ama reparse maliyetli olduğundan ayar değişikliklerini toplu deneyin.

Bilgi tabanına aynı belgenin iki tarihli sürümünü ekleyin. İki sürümde farklı yanıtı olan bir soru hazırlayın. Önce tarih vermeden, sonra belirli bir tarihi yazarak sorun. Yanıtta gösterilen sayfayı açıp rakamın gerçekten oradan geldiğini kontrol edin. Eski sürümü dizinden kaldırdığınızda aynı sorguyu tekrarlayın. Artık erişilemeyen bir dosyaya yönlendiren atıfları ve güncelliğini yitirmiş yanıtları ayrı kaydedin. Erişim yetkileri farklı kullanıcılarla da deneyin.

## Alternatifler

- **[jev-doc-search](https://star-signal.winternai.workers.dev/repos/jev-doc-search/)** — Uzun PDF'lerde sorunun cevabının bulunduğu sayfayı bulan, vektör veritabanı kullanmayan açık kaynak örnek proje.

## Karar özeti
- ✅ **Kullan:** Çok departmanlı kurumsal bilgi tabanı kuran teknik ekipler; WeChat/Feishu/WeCom ekosisteminde olanlar; RAG + ajan + otomatik wiki'yi tek çatıda isteyenler; bilgi tabanını MCP ile AI araçlarına sunmak isteyenler; Docker/K8s ve DevOps kapasitesi olan ekipler
- ❌ **Kullanma:** Kişisel/small ekip basit soru-cevap istiyorsa; sunucu kaynağı kısıtlıysa; İngilizce dokümantasyon şartsa; Google Drive/SharePoint bağlayıcısı zorunluysa; 1-2 günde MVP çıkarmak gerekiyorsa
