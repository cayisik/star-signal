# crm — AI ajanının arka planda kendi kendine çalıştığı, açık kaynak "agentic-first" CRM

**Repo:** https://github.com/trycompai/crm · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Comp AI'ın geliştirdiği, MIT lisanslı, kendi sunucunda çalıştırdığın bir CRM: kişiler, şirketler ve anlaşmalar (deal) için klasik tablo/görünümlerin yanında, ayrı bir servis olarak çalışan bir araştırma ajanı var. Ajan kendi iş kuyruğundan görev alır, gelen kutusu ve takvimdeki e-postaları/imza bloklarını okur, kişi ve şirket kayıtlarını doldurur, zayıf kanıtı tahmin yerine insan onayına sunar ve "şu tarihte tekrar bak" diye kendi takibini planlar. Tarayıcıyı kapatsan da çalışmaya devam eder; model çağrıları Vercel AI Gateway üzerinden yapılır, Google/Microsoft e-posta erişimi salt okunurdur (CRM e-posta gönderemez). Kurulum Bun + Docker + Postgres ile üç servis (Next.js uygulama, NestJS API, ajan) ve Google/Microsoft OAuth istemcisi gerektirir.

## Kullanım alanları
- Küçük teknik satış ekiplerinin e-postadan kişi/şirket kaydını otomatik çıkarması ("yeni biriyle yazışma → kişi + şirket kartı")
- Satış öncesi araştırmayı ajana devretmek: unvan, işveren, LinkedIn ve şirket bilgisi için kanıt toplama
- Her kaydın "Agent" sekmesinde ajanın adımlarını, elediği lead'leri ve sorularını görmek; insanın zayıf kanıtlı önerileri onaylaması
- Kendi sitesindeki formları takip scriptiyle CRM'e kişi olarak aktarmak
- MCP/entegrasyon bağlantılarını (Slack, HubSpot vb.) salt okunur veya okuma-yazma olarak yönetip ajanlara araç bazlı yetki vermek
- Verinin kendi altyapısında kalması gereken, denetlenebilir bir araştırma ajanı prototipi çıkarmak

## Avantajlar
- Gerçekten ajan-merkezli mimari: API yalnızca olayı kuyruğa yazar, kararı ajan verir; kuyruk `FOR UPDATE SKIP LOCKED` ile lease tabanlı, çöküşte iş yeniden alınabilir
- Kanıt defteri (evidence ledger) ve "asla tahmin etme" kuralı: ajan kendi güven skorunu uydurmaz, güçlü kanıt alanı doldurur, zayıf kanıt öneriye düşer, insanın yazdığı alanın üzerine yazılmaz
- Güvenlik odaklı tasarım: ajan sandbox'ında ağ (`deny-all` egress) ve `DATABASE_URL` yok; e-posta erişimi salt okunur; ekip yönetimi README'de açıkça anlatılmış
- MIT lisansı + tamamen kendi barındırma; API anahtarı olmadan da e-posta/imza kanıtıyla çalışır, Perplexity/Context anahtarları opsiyonel
- Modern ve tip güvenli yığın: Turborepo, Bun, Next.js, NestJS + tRPC, Prisma, Better Auth; şema ve `docs/` belgeleri ayrıntılı
- Teknik olmayan bir hızlı kurulum: `docker compose up` + `.env` + seed ile yerelde çalışır hale gelir

## Dezavantajlar
- Tek kiracılı (single-tenant), bilinçli olarak organizations yok; tek kurulum = tek şirket. Ajans/çok müşterili kullanım için uygun değil
- Küçük domain modeli: tek sabit anlaşma aşaması enum'u, özel alan (custom field) yok; ikinci pipeline veya yeni alan için migration gerekir
- Vercel'e sıkı bağımlılık: ajan runtime'ı eve, model Vercel AI Gateway, prod sandbox Vercel Sandbox, dosyalar Vercel Blob; Vercel dışına çıkmak ciddi iş
- Self-host operasyon yükü: üç ayrı deployment + Postgres, Google/Microsoft OAuth uygulaması ve redirect ayarları; hazır bulut sürümü yok
- Genç ve yavaşlamış görünen proje: Temmuz 2026'da açıldı, son release Ekim 2026; varsayılan `release` dalında ~2 aydır commit yok, biriken PR'lar var
- Sessiz maliyet ve izleme riskleri: model tokenları + Context/Perplexity gibi opsiyonel servisler ücretli; varsayılan günlük anonim telemetri `CRM_TELEMETRY_DISABLED=1` ile kapatılmalı; süresi dolan Microsoft client secret e-posta senkronunu sessizce durdurabilir
- "AI slop" eleştirisi ve durability iddiasına dair bağımsız soru işaretleri var (topluluk yorumları); e-posta gönderme, gelişmiş filtre/kayıtlı liste yok

## Repo sağlığı
- **Canlı (2026-12-21):** Son commit: 22 Ekim 2026 (release; main 28 Ekim 2026) · Yıldız: **12.504** · Fork: 1.864 · Açık issue/PR: 23 · Son sürüm: **v1.16.0** (22 Ekim 2026) · Son push (herhangi bir dal): 1 Kasım 2026 (dependabot)
- Değerlendirme: **bakımda** — Temmuz 2026'da açılıp 5 ayda 12,5K yıldıza ulaştı; Ekim sonundan beri ana dallarda commit yok, Aralık'ta hâlâ topluluk PR'ları geliyor ve issue'lar açılıyor, yani ölü değil ama tempo belirgin şekilde yavaş.

## Best practices
- **İlk deneme (üretim verisi değil):** `release` dalını klonla, `.env`'e en az `BETTER_AUTH_SECRET`, `ALLOWED_SIGN_IN` ve Google/Microsoft OAuth çiftini koy, `docker compose up -d` + `bun run db:deploy` + `bun run db:seed` ile örnek pipeline'ı aç. Ajanın yazdıklarını bir hafta Agent sekmesinden izlemeden gerçek müşteri verisi bağlama.
- **Maliyeti ve veri sızıntısını kontrol et:** `CRM_TELEMETRY_DISABLED=1` (veya `DO_NOT_TRACK=1`) koy; `PERPLEXITY_API_KEY` ve Context anahtarını yalnızca gerekiyorsa ekle. Ajanın model çağrıları Vercel AI Gateway'de ücretlenir; araştırma bütçesini ve `schedule_recheck` sıklığını buna göre ayarla.
- **E-posta senkronu:** Google Workspace'te OAuth consent ekranını "Internal" yap; Microsoft tarafında client secret süresini (varsayılan 6 ay) takvime yaz, `ALLOWED_SIGN_IN`'i alan adı listesiyle sıkı tut ve `CRON_SECRET` ile `POST /internal/sync/mailboxes` zamanlayıcısını kur.
- **Ajan yetkileri:** Settings → Connections'ta önce tüm servisleri "Read only" bağla; yazma gereken aracı (ör. Slack mesajı) ayrı bir ajan sürümüne ve parmak izi onaylı tek tek araç iznine ver. Sandbox'a ağ/DB erişimi eklemeye çalışma; bu tasarımın güvenlik sınırı.
- **Çoklu ekip/pipeline ihtiyacı doğarsa:** Özel alan ve ikinci pipeline için Prisma şemasını çatallayıp migration yazmayı planla; tek kurulumda birden fazla şirkete hizmet vereceksen bu repoyu temel alma.

## Alternatifler
- **Twenty** — olgun, özelleştirilebilir açık kaynak CRM ve çok kiracılı/ekip yönetimi istiyorsan (ajan-merkezli değil)
- **Open Mercato** — modüler, çok müşterili SaaS temeli arayanlar için; Comp AI CRM'in ajan fikrini ödünç alıp geniş CRM çatısı isteyenlere
- **HubSpot / Salesforce + AI eklentisi** — satış ekibi hazır, yönetilen ve destekli bir CRM istiyorsa, kendi sunucunu yönetmek istemiyorsa
- **EspoCRM / SuiteCRM** — klasik, kendi barındırdığın CRM yeterliyse; AI ajanı opsiyonel olsun istiyorsan
- **n8n + kendi veritabanın** — sadece "e-postadan kayıt çıkarma ve takip planlama" otomasyonu yeterliyse, CRM arayüzü şart değilse

## Karar özeti
- ✅ **Kullan:** Küçük, teknik bir satış ekibindeysen; e-posta tabanlı araştırmayı denetlenebilir bir ajana devretmek, veriyi kendi Vercel/Postgres altyapında tutmak ve MIT lisanslı bir çekirdeği çatallayıp geliştirmek istiyorsan.
- ❌ **Kullanma:** Hazır (hosted) veya çok şirketli/çok kiracılı bir CRM arıyorsan; özel alan, çoklu pipeline ve olgun filtreleme şart ise; Vercel bağımlılığı olmadan sade bir VPS'te çalışması gerekiyorsa; bakım temposu ve release sıklığı kanıtlanmış bir proje istiyorsan.
