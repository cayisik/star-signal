# OpenFactory — zaten ödediğiniz AI planlarında (Claude Code, Codex, Grok vb.) ajanlara fabrika disiplini kuran, tek terminalden yönetilen açık kaynak AI fabrikası standardı

**Repo:** https://github.com/AgentlyLabs/OpenFactory · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
OpenFactory, Claude Code, Codex, Grok Build, Antigravity/Gemini CLI ve OpenCode gibi kod ajanlarını tek terminal ekranında birleştirir: bir ajan yazar, testler ve ikinci bir ajan gözden geçirir, kararı siz verirsiniz. Ayrıcalıklı adımlar (para, erişim, silme, üretime çıkış ve merge) sizsiz geçmez; "fabrika" tanımları — roller, iş akışları, kontroller, sınırlar, standart ve ölçümler — repoda sizin sahip olduğunuz, düzenlenebilir düz dosyalar olarak durur. Kendi hesabı/parolası gerekmez, bağımlılık ve kurulum betiği yoktur; her araç kendi girişini kendisi yapar, plan limitleri (5 saatlik/haftalık) tek bakışta görünür.

## Kullanım alanları
- Çok ajanlı yazılım işi: bir model yapsın, başka bir model incelesin, bulgular düzeltmeye geri dönsün (`run "<görev>" --workflow feature`)
- Planları tek ekrandan izleme: birden çok Claude/Codex hesabının 5 saatlik ve haftalık kullanımını, sıfırlanma zamanını ve yaklaşan limit uyarısını görme
- Sessiz ajanı yakalama (`w`): kim ne yapıyor, kim soru soruyor, kim 6 dakikadır ses çıkarmıyor; tek tuşla başka hesaba devretme
- Projeye fabrika kurma: `setup` komutu `factory/` altında roller/iş akışları ve varsa CI işi ekler, ajanınızı projeye uydurtma
- Dokuz satırlık "her zaman doğru olmalı" standardına göre denetim: `openfactory .`, `check` (CI'da), `fix` ile bozulan kurulumu onarma
- Kendi fabrikayı tanımlama: "Ödeme işine güvenlik gözden geçireni ekle", "her sürümü ben onaylayayım" deyip sayfayı değişince davranışı değiştirme

## Avantajlar
- Ücretsiz ve açık: MIT lisanslı, sıfır bağımlılık, kurulum betiği/sunucu hesabı yok; `npx @agentlylabs/openfactory` ya da global kurulum, Node 18+ ve Git yeterli
- İnsan kapıda kalır: üretim, silme, para ve merge adımları sizsiz ilerlemez; riskli kararlar "sana sor" listesinde bekler
- Model/ajan bağımsızlığı: Claude Code ve Codex kendi testlerinden geçmiş; Grok, Antigravity, Gemini, OpenCode birkaç satırlık ayarıyla aynı akışa girer
- Hesap akışkanlığı: plan bitince en boşta olan hesap önerilir, sohbet geçmişini ve yapılanları devralır; model/preset iki mesaj arasında değişir
- Güvenli başlangıç: `setup` yalnızca dosya ekler, kodunuzu çalıştırmaz ya da silmez; kullanımlar bilgisayarda sayılıp kalır, telemetri yok
- Ölçülmüş şeffaflık: README yazarların kendi ölçümlerini gizlemez — kurulum 1-5 dakika, küçük projelerde 5-7/9 satır; CI/merge akışının henüz test edilmediğini açıkça söyler

## Dezavantajlar
- Çok yeni ve tek katkıcı: 24 Aralık 2026'da açıldı, sürüm etiketi (GitHub release) yok; npm sürümü (1.19.x) ile ilerliyor, bakım riski tek ekibe/kişiye bağlı
- Kurulum biraz ajan işi: `setup`'ın verdiği dosyaları ajanınızın projeye uydurması, `git diff`'i sizin gözden geçirmeniz gerekir; uygulama koduna dokunmaması zorlanmıyor, yalnızca söyleniyor
- Kapsam bir kullanıcıda kanıtlı: Claude Code ve Codex ilk elden denenmiş; diğerleri belgelerinden izlenerek eklenmiş, yazarlar henüz giriş yapmadığını söyler
- Ölçüm uyarısı: küçük testte Claude Code daha çok denetledi ama ~4 kat uzun sürdü ve daha doğru olmadı, Codex gözden geçirmeyi atladı; PR/CI/merge henüz sınanmadı
- Terminal alışkanlığı ister: tüm yönetim klavye kısayolları (`a/t/s/w/f`, ``) üzerinde; terminalsiz ekip için ayrı ürün (Agently Rooms) öneriliyor
- Üçüncü taraf girişleri hassas: her aracın kendi oturumu ve limit sorgusu ayrı; plan kuralları değişirse ekranın gösterdiği doluluk anlık olmayabilir

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **288** · Fork: **25** · Açık issue: **1** · Son commit: [2026-12-27](https://github.com/AgentlyLabs/OpenFactory/commit/8e84d6cdd46e840e35397b4b15d7b79c035b2f37) · Son sürüm: yok · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/AgentlyLabs/OpenFactory)
- Değerlendirme (2026-12-27): **aktif ama çok genç** — 24 Aralık'ta açıldı ve bugün (27 Aralık) hâlâ commit alıyor; GitHub sürümü yerine npm sürümü kullanılıyor, tek katkıcı riski sürüyor.

## Best practices
- **Senaryo:** Yeni projeye ilk kurulum → **Nasıl kullanılır:** Proje klasöründe ajanınıza "Bu projeye OpenFactory kur: https://github.com/AgentlyLabs/openfactory" deyin ya da `npx --yes github:AgentlyLabs/openfactory setup` çalıştırın; önce `--plan` ile eklenecek dosyaları görün, sonra `git diff` ile kontrol edip uygulama koduna dokunulmadığını teyit edin
- **Senaryo:** Bir işi fabrikadan geçirme → **Nasıl kullanılır:** `openfactory run "notları dışa aktarabilsinler" --workflow feature` deyin; iş kendi worktree'sinde (ayrı kopya) yapılır, inceleme bulgusu geri gönderilir, merge'de önünüzde durur — sizsiz merge olmaz
- **Senaryo:** Plan limitleri ve sessiz ajan → **Nasıl kullanılır:** Ekranı `s` ile açıp 5 saatlik/haftalık doluluğu ve sıfırlanma zamanını kontrol edin; `w` listesinde uzun süredir sessiz ajanı görürseniz işi en boş hesaba tek tuşla devredin
- **Senaryo:** Kuralı kendi ekibine göre değiştirme → **Nasıl kullanılır:** Ajanınıza söyleyin ("ödeme işine güvenlik gözden geçireni ekle"); değişiklik kodda değil `factory/` sayfalarında olur, sonra `openfactory .` ile dokuz satırı denetleyin, bozulursa `openfactory fix`

## Alternatifler
- **Doğrudan Claude Code / Codex / OpenCode** — Tek ajan ve tek hesapla işiniz bitiyorsa; çoklu plan devri, fabrika rolleri ve ikinci gözden geçiren akışı yok
- **Orca / Herdr gibi çoklu ajan panoları** — Paralel oturumları görsel/MS terminal düzenleriyle yönetmek öncelikliyse; fabrika standardı ve dokuz satır denetimi yok
- **Agently Rooms (aynı şirketin ürünü)** — Terminalsiz, yazılım dışı (satış/destek/pazarlama) işler ve tüm şirketin ortak hafızası istiyorsanız; repoya kurmanız gerekmez
- **CrewAI / LangGraph türü ajan çerçeveleri** — Kodu kendi uygulamanıza gömmek ve akışı programatik yönetmek istiyorsanız; hazır "yap-incele-onayla" fabrika dosyaları vermez

## Karar özeti
- ✅ **Kullan:** Zaten ödediğiniz Claude/Codex/Grok planlarını tek terminalde toplayıp "biri yapsın, diğeri incelesin, riskli kararı ben vereyim" disiplinini düz dosya kurallarıyla projenize kurmak istiyorsanız.
- ❌ **Kullanma:** Üç günlük, henüz release etiketi olmayan bir aracı kritik üretim hattına tek başına bağlayacaksanız; CI/merge akışının kanıtlı olduğunu varsayıyorsanız ya da terminalsiz ekip kullanımına mecbursanız.
