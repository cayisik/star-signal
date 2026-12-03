# DS-Bot — DeepSeek Harness üzerinde kalıcı botlardan oluşan ekip: ana bot, bot-arası mesajlar ve grup sohbetleri

**Repo:** https://github.com/Fei-Craft/DS-Bot · **Dil:** JavaScript (Electron + Node.js) · **Lisans:** Apache-2.0

> ↻ 2026-12-03: repo yeniden adlandırıldı — `Fei2411/DS-Bot` → `Fei-Craft/DS-Bot`. Analiz 2026-11-05 tarihli; o gün 9.708 yıldız, son push 2026-12-03.

## Ne işe yarar?
DeepSeek Harness (DSH) için yazılmış bir eklenti: DSH'yi "bot ekibine" çeviriyor. Kendi botlarını oluşturup onlarla tek pencerede çalışıyorsun; her botun kalıcı hafızası, seçtiği model ve izin profili var. "Chief" adlı ana bot diğer botları ve grup sohbetlerini yönetiyor; grup sohbetinde bir admin varsayılan olarak yanıtlıyor, işi `@bot` ile devrediyor, botlar birbirine iş verip sonucu gruba yazıyor. Büyük işler için grup hedef belirleyip aşamalara bölüyor. İstersen masaüstü uygulaması (kendi DSH'siyle, ~212 MB), istersen DSH Web eklentisi ya da Docker imajı olarak çalışıyor — resmî DeepSeek ürünü değil, topluluk projesi.

## Kullanım alanları
- Tek kişilik "ekip" kurmak: yazar + kodcu + araştırmacı botları aynı projede çalıştırmak.
- Uzun ömürlü asistan: hafıza, zamanlanmış görevler, klasör bazlı çalışma alanı.
- Grup sohbetiyle paralel iş: botlara iş paylaştırma, @mention ile devir, sonuçları tek yerde toplama.
- Office üretimi: .docx/.pptx/.xlsx oluşturma, düzenleme, yapısal id ile kontrol, render önizleme.
- MCP sunucuları/skill/pack kütüphanesini bot başına yetkilendirme.
- NAS/always-on: Docker imajıyla 7/24 bot ekibi (konteyner sandbox sınırı).

## Avantajlar
- **Gerçek çoklu-ajan deneyimi:** ana bot hiyerarşisi, bot-arası mesajlaşma, grup hafızası, hedef/aşama yürütme, @mention devri; DSH'nin tek oturumluk subagent'ından farklı olarak kalıcı.
- **Kurulumu kolay:** Windows/macOS/Linux masaüstü uygulaması kendi DSH'sini getiriyor; Node/DSH kurmadan çalışıyor, kullanıcı klasörüne kuruluyor (admin gerekmez). Ayrıca `ds-bot` npm eklentisi ve GHCR Docker imajı.
- **İyi mühendislik izleri:** 1.576 commit, 16 sürüm (0.2.2→0.2.7 dokuz günde), 362 birleşmiş PR, iki dilli doküman, CHANGELOG, bilinen sorunlar, CI matrisi (Node 22/24, DSH 0.2.0-rc.2/0.2.1-rc.5, Linux/Windows).
- **Güvenlik modeli yazılı:** `SECURITY_MODEL.md` tehdit modelini (özellikle prompt injection), varlıkları, kontrolleri ve sınırları açıkça listeliyor; secret redaction, bot başına izin presetleri, private botlar, sandbox iframe'ler.
- **Office ve yetenekler:** docx/pptx/xlsx üretimi/düzenlemesi; MCP, skill ve pack'lerin paylaşımlı kütüphanesi; kullanım sayfasında token/maliyet takibi.
- **Yerel veri:** botlar ve oturumlar `~/.dsh` altında; bulut hesabı yok, veri kendi bilgisayarında.

## Dezavantajlar
- **DSH sürümüne sıkı bağlı:** uygulama DSH **0.2.1-rc.5**'e pinli; farklı sürümlerde kırılma bildirildi (#922: DSH 0.2.2-alpha.3 ile her tur "Cannot read properties of undefined"; #926: rc yükseltmesi sonrası oturumlar okunamıyor). DSH hızlı değişen bir harness; eklenti her rc'de geride kalabilir.
- **0.x erken sürüm:** v0.2.7, 1.0 öncesi minor sürümlerde breaking değişiklik olabilir; 133 açık issue, 41 açık PR. 6 katkıcı ve fiilen tek bakımcı — sürdürülebilirlik riski.
- **İmzasız paketler:** Windows kurulumu imzasız (SmartScreen/Smart App Control engelleyebilir), macOS Gatekeeper "Open Anyway" ister; antivirüs yanlış pozitifleri olabilir.
- **Maliyet katlanır:** her bot ve her tur ayrı model çağrısı; grup sohbetleri "açıkça daha pahalı" (README). Token kullanımı DeepSeek hesabından/API anahtarından gider; uzun hedefler ve bot-arası devirler bütçeyi hızla tüketir.
- **Güvenlik yüzeyi büyük:** botlar dosya okur/yazar ve komut çalıştırır; ana tehdit prompt injection (web sayfası, dosya, MCP sonucu, başka botun mesajı). Docker modunda `DSH_PERMISSION_MODE=danger-full-access` ve onay "never" — güvenlik sınırı yalnızca konteynerin kendisi; yanlış mount host'u açar. Main Bot yüksek yetkili.
- **Gizlilik nüansı:** dosyalar yerelde kalsa da içerik model çağrılarına girer; secret redaction kapsamlı ama mutlak değil. Kaldırma veriyi silmez (`~/.dsh` elle temizlenmeli).
- **Platform pürüzleri:** Linux'ta glibc 2.28+, AppImage için FUSE 2; Ubuntu 24.04'te AppImage başlamayabilir (.deb önerilir); CentOS 7 gibi eski sistemlerde Docker şart.
- **Grup koordinasyonu kırılgan olabilir:** botlar "Got it" ping-pong'una girerse 6 turda duruyor; Office render/oluşturma DSH Web'de kısıtlı.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **9.714** · Fork: **976** · Açık issue/PR: **391** · Son push: 2026-12-03 · Son sürüm: **v0.4.6** (2026-12-03)
- Son commit: **5 Kasım 2026** · Yıldız: **5.629** · Fork: 519 · İzleyici: 11 · Açık issue: **133** (174 sayısı PR'lar dahil) · Açık PR: **41** · Birleşmiş PR: **362**
- Son sürüm: **v0.2.7 (3 Kasım 2026)**, toplam 16 · npm'de 17 sürüm · 1.576 commit · 6 katkıcı · ~18 MB repo · 46.219 indirme
- İlk sürüm: 10 Ekim 2026 · Değerlendirme: **çok aktif ama erken (0.2 preview)** — haftalık sürüm ve yüksek indirme var; DSH'ye bağımlılık ve tek bakımcı ana risk.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Windows'ta `DS-Bot-<sürüm>-win-x64.exe`; macOS'ta arm64/x64 zip; Linux'ta .deb (Ubuntu 24.04'te AppImage yerine). Kurulumdan sonra Chief'e tek cümleyle bot ekibini kurdurt; model ayarını Settings'ten yap.
- **Senaryo:** DSH sürüm uyumu → **Nasıl kullanılır:** Uygulamanın getirdiği pinli DSH'yi kullan; DSH'yi ayrıca güncelliyorsan eklenti sürümüyle uyumunu kontrol et (#922/#926 gibi kırılmalar var), güncellemeden önce `~/.dsh` yedeği al.
- **Senaryo:** Maliyet kontrolü → **Nasıl kullanılır:** Tek bot + tek modelle başla; grup sohbetini yalnızca gerçekten paralel iş için aç; Settings → Usage'ı izle; hedef/aşama yürütmeyi küçük tut.
- **Senaryo:** Güvenlik → **Nasıl kullanılır:** Botlara yalnızca gereken klasörü ver; MCP/komut eklemelerini onayla; Docker'da mount'ları en aza indir ve portu LAN'a açma; gizli anahtarları `$DSH_SECRET_*` ile ver.
- **Senaryo:** Office işleri → **Nasıl kullanılır:** Masaüstü uygulamasında docx/pptx/xlsx üretimi ve render tam; DSH Web'de yalnızca inceleme/düzenleme komutlarını bekle.
- **Senaryo:** Katkı → **Nasıl kullanılır:** `AGENTS.md`, `CONTRIBUTING.md` ve `SECURITY_MODEL.md`'yi oku; `ds-bot/` altında testleri çalıştır; büyük değişiklikte issue aç.

## Alternatifler
- **DSH'nin kendi subagent/workflow'u** — tek oturum içinde paralel iş; kalıcı bot ekibi ve grup hafızası yok.
- **Claude Code subagents / agent teams** — Claude ekosisteminde benzer ekip fikri; DSH'ye bağlı değil.
- **CrewAI / AutoGen / LangGraph** — kodla çoklu-ajan orkestrasyonu; daha fazla kontrol, daha fazla kurulum.
- **MetaGPT / ChatDev** — rol tabanlı yazılım ekibi simülasyonu; üretim aracından çok araştırma.
- **OpenMausBot / Hermes Bot Mode** — benzer grup/@mention desenleri; DS-Bot bunlardan fikir almış.
- **Cursor background agents / Codex cloud tasks** — bulut tabanlı arka plan ajanları; yerel veri ve Office desteği yok.

## Karar özeti
- ✅ **Kullan:** DSH kullanıyorsan ve kalıcı bot ekibi/grup sohbeti istiyorsan; Windows'ta kurulum kolaylığı önemliyse; Office üretimi ve MCP yeteneklerini botlara dağıtmak istiyorsan; 0.2 preview olduğunu bilerek geri bildirim vereceksen.
- ❌ **Kullanma:** Kararlı sürüm ve uzun vadeli bakım garantisi arıyorsan; DSH'yi sık güncelliyorsan (pin uyumu kırılabilir); API maliyetini kontrol edemeyeceksen; güvenlik/kurumsal uyum için imzalı paket ve denetlenmiş sandbox şartsa; tek bakımcı riskini taşımak istemiyorsan; Linux'ta eski glibc/FUSE sorunlarıyla uğraşmak istemiyorsan.
