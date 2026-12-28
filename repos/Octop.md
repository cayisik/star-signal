# Octop — tek süreçte web konsolu, CLI, IM kanalları ve zamanlanmış görevleri çalıştıran çok kullanıcılı, kendi sunucunda barındırılan AI asistan platformu

**Repo:** https://github.com/TencentCloud/Octop · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Octop, Tencent Cloud'un açık kaynak yaptığı ve kendi makinesinde çalıştırdığın bir AI asistan platformu. Tek bir `octop run` süreci; web paneli, CLI'yı, Telegram/Discord/Feishu/DingTalk/WeChat/QQ gibi sohbet kanallarını ve cron görevlerini ayağa kaldırır; tüm veri `~/.octop/` altında (varsayılan SQLite, istenirse PostgreSQL) durur. Her kullanıcı kendi "uzman" ajanlarını (farklı prompt, model, kanal, hafıza, bilgi tabanı) açar; ajanlar ACP üzerinden OpenCode/Claude Code/Codex'e iş devredebilir, tarayıcı, terminal ve uzak masaüstü araçlarını kullanabilir. Kurulum tek satırlık betikle `uv` üzerinden Python 3.12 ortamı kurar; ayrıca Windows/macOS/Linux masaüstü istemcisi vardır.

## Kullanım alanları
- Ev içi / küçük ekip için ortak AI asistanı: bir admin, üyelere ayrı uzmanlar ve paylaşılan bilgi tabanları
- Şirket içi IM köprüsü: Feishu/DingTalk/WeCom/Telegram gruplarından gelen görevleri ajana yönlendirme
- Kişisel asistan: haftalık rapor, not düzenleme, doğal dille tanımlanan cron hatırlatıcıları
- Geliştirici desteği: ACP ile kodlama görevini OpenCode veya Claude Code'a devretme, tarayıcı içi terminalden hata ayıklama
- Web otomasyonu: headless Chromium ile form doldurma, ekran görüntüsü, uzak masaüstü kontrolü
- Kendi belgelerin üzerinde RAG: doküman yükleme, sayfa özeti kaydetme, dağıtım içinde bilgi tabanı paylaşımı

## Avantajlar
- Tek süreç, düşük operasyon yükü: harici kuyruk/mesaj aracısı yok; tüm durum kontrol düzlemi veritabanından yeniden kurulur
- Geniş kanal ve arayüz yelpazesi: 10+ IM kanalı, web paneli, CLI, HTTP/SSE/WebSocket API, masaüstü uygulaması tek pakette
- MIT lisansı: ticari kullanım ve değiştirme serbest; Tencent'in kendi ürünlerine bağlayan zorunlu bir kilit yok
- Kullanıcı ayrımı ve güvenlik araçları: JWT çok kullanıcılı izolasyon, araç onayı, shell komut kısıtları, PII maskeleme
- ACP iki yönlü: dışarıdan IDE'ler Octop ajanını kullanabilir, Octop da popüler kodlama ajanlarına iş devredebilir
- Çok hızlı gelişim: 5 ayda 13.7K yıldız, 1.944 fork; neredeyse günlük commit ve sık sürüm

## Dezavantajlar
- **Beta etiketi hâlâ üstünde:** son sürüm `v1.0.3b12` (beta); README rozeti 1.0.3b13 gösteriyor, sürümler haftada birkaç kez değişiyor → kırıcı değişiklik ve regresyon riski yüksek
- **Yüksek issue yükü:** 759 açık issue/PR; topluluk hızlı büyüdüğü için bakım sinyali güçlü ama destek talebi de yoğun
- **Çok geniş yetki yüzeyi:** uzak masaüstü, tarayıcı otomasyonu, shell komutları, plugin mağazası ve MCP connector'ları aynı süreçte; kurulum arayüzünü açığa çıkarırsan ciddi saldırı hedefi olur
- **Kurulum tek satırlık `curl | bash`:** incelenmeden çalıştırılan betik; ayrıca Windows/macOS/Linux paketleri ve alt depolarla (harness, gateway, memory, browser) bağımlılık yüzeyi büyük
- **Yardımcı rehberler eski:** üçüncü taraf self-host rehberi v0.9.19'da kalmış, 1.x'te yeniden test edilmemiş; sürüm dokümantasyonu README'ye göre geride kalabiliyor
- **Self-host ≠ tamamen yerel:** model çağrıları harici sağlayıcıya gidebilir; "veri tamamen bende" isteniyorsa ayrıca yerel model (Ollama vb.) kurulmalı ve ağ erişimi kısıtlanmalı
- **Ağırlık:** Python 3.12 + React panel + gömülü Chromium/uzak masaüstü bileşenleri nedeniyle küçük VPS'lerde değil, birkaç GB RAM'li makinede rahat çalışır

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **13.771** · Fork: **1.951** · Açık issue/PR: **750** · Son commit: **2026-12-21** · Son sürüm: **v1.0.3b13** (2026-12-21) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-21, son push 2026-12-22, son sürüm 2026-12-21 (v1.0.3b13); beta çizgisine rağmen günlük tempo ve 750 açık issue/PR ile aktif bakım sürüyor.

## Best practices
- **Pilot kurulum:** Tek satırlık betiği okumadan çalıştırma; `install.sh` içeriğini incele veya repodan `uv sync` ile kur. İlk denemeyi hassas olmayan tek makinede, `octop init` sonrası varsayılan ayarlarla yap.
- **Erişimi kilitle:** Paneli yalnızca localhost'a veya VPN/Tailscale arkasına al; `enable_api_docs` kapalı kalsın, ilk şifreyi güçlü seç, uzak masaüstü ve terminal özelliklerini yalnızca yönetici rolüne aç.
- **Sürümü sabitle:** `~/.octop/` altındaki veritabanını ve `.env`'i düzenli yedekle; beta sürümler arasında doğrudan atlamak yerine sürüm notlarını okuyup staging kopyada dene.
- **Model maliyetini ve gizliliği ayır:** Bulut sağlayıcı anahtarı yerine mümkünse yerel Ollama/OpenAI uyumlu uç nokta kullan; Ollama portunu dışarı açma (kimlik doğrulaması yok). Kullanıcı başına hangi uzmanın hangi sağlayıcıya eriştiğini sınırla.
- **Bilgi tabanı ve plugin hijyeni:** Paylaşılan bilgi tabanına eklenecek sayfalarda sır/URL token'ı olmasın; üçüncü taraf plugin ve connector'ları yalnızca kaynağına güvendiğin mağazadan kur.

## Alternatifler
- **Open WebUI** — sadece çok kullanıcılı sohbet arayüzü + bilgi tabanı istiyorsan; daha olgun, çok daha büyük topluluk, ama IM köprüsü/uzak masaüstü/ACP yok
- **LibreChat** — MIT lisanslı, çok sağlayıcılı ekip sohbeti ve agent/MCP yeterliyse; daha dar kapsam, daha öngörülebilir kurulum
- **Dify / Langflow** — AI uygulaması/akışı tasarlamak istiyorsan; Octop asistan platformu, bunlar görsel builder
- **n8n + AI nodları** — ağırlıklı olarak zamanlanmış iş ve IM otomasyonu istiyorsan, ajanı ayrı bir serviste tutarak
- **Düz script + Claude Code / OpenCode** — tek kullanıcı, tek makine ve hızlı deneme yeterliyse; platform kurmadan aynı iş çıkar

## Karar özeti
- ✅ **Kullan:** Ev/küçük ekip içinde kendi sunucunda çok kullanıcılı, çok kanallı (IM + web + cron) AI asistanı istiyorsan; ACP ile kodlama ajanlarını tek panele bağlamak ve MIT lisansıyla esnek kullanmak istiyorsan; beta riskini kabul edip düzenli güncelleme yapacaksan.
- ❌ **Kullanma:** Üretim kritik, 7/24 kesintisiz bir sistem arıyorsan veya kararlı API/olgun sürüm şartsa; güvenlik ekibi olmadan uzak masaüstü ve shell erişimini açacaksan; sadece sade bir sohbet arayüzü yeterliyse (Open WebUI daha güvenli seçim).
