# monid — "agent araçları için OpenRouter" platformunun açık konektör katmanı

**Repo:** https://github.com/monid-ai/monid · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Monid, AI ajanlarının tek bir bakiye ve anahtarla 2.000'den fazla ücretli araca (web arama, kazıma, şirket/kişi zenginleştirme, medya üretimi vb.) erişmesini sağlayan bir pazar yeri; bu repo ise onun **konektör katmanı**. Her sağlayıcı ve uç nokta, `defineProvider` / `defineEndpoint` ile bildirimsel (declarative) olarak tanımlanıyor: istek şeması, zaman aşımları ve kullanım (ücret) modeli kodun kendisinde yazılı. Motor bu tanımı çalıştırıp faturalamayı ham yanıt zarfı üzerinden yapıyor.

## Kullanım alanları
- Kendi API'nizi Monid kataloğuna konektör olarak eklemek (PR ile).
- Platformun ücret modellerini ve istek sözleşmesini incelemek, kendi entegrasyonunu yazmak.
- Motoru yerelde kendi sağlayıcı anahtarlarınızla çalıştırmak (`deno task engine:run`).
- Referans konektör (`connectors/exa`) üzerinden desen öğrenmek.
- Katalog ve uç nokta sözleşmelerini CLI'dan sorgulamak (`deno task catalog ...`).
- Fixture tabanlı test yapısını kendi konektörlerinize örnek almak.

## Avantajlar
- Tamamen bildirimsel yapı: istemci/adaptör kodu yok, ajanların konektör yazması kolay.
- TypeScript + Zod şemaları ve `deno check` ile derleme zamanı doğrulama.
- 188+ replay testi ağ erişimi olmadan çalışıyor; gerçek API anahtarı CI'da gerekmiyor.
- Ücret modeli (call / result / unit) tanımda açıkça yer alıyor; sağlayıcı hatası 0 ücretle sonuçlanıyor.
- MIT lisansı ve okunabilir klasör düzeni (`provider.ts`, `endpoints/<ad>/`).
- Hızlı gelişen, aktif bakılan bir proje (son commit Aralık 2026).

## Dezavantajlar
- Deno ekosistemine bağlı; Node.js alışkanlığı olan ekip için adaptasyon gerekir.
- Repo, ürünün tamamı değil: yalnızca konektör katmanı; barındırılan servis kapalı kaynak.
- Katalog sayıları tutarsız: README "2.000+ araç / 72+ sağlayıcı" derken site ve incelemeler 1.300–2.499 arasında farklı rakamlar veriyor.
- Katalog ağırlıklı olarak bir sağlayıcıda toplanmış (TikHub tek başına ~%56); "çeşitlilik" iddiası dikkatli okunmalı.
- `discover` sıralaması ücreti hesaba katmıyor: aynı iş için 26 kat pahalı uç noktayı ilk sıraya çıkarabildiği raporlandı.
- Eylül 2026 itibarıyla gizlilik politikası/şartlar eksikliği ve anahtar başına harcama limiti olmaması ciddi kurumsal engeller (sonradan kısmen düzelmiş olabilir).

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **6.070** · Fork: **831** · Açık issue/PR: **258** · Son commit: **2026-12-21** · Son sürüm: **catalog-v0.0.5** (2026-11-03) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-21 ve son push 2026-12-21 ile günlük geliştirme sürüyor; 6.070 yıldız ve 258 açık issue/PR hızlı büyümeyi gösteriyor (son sürüm 2026-11-03).

## Best practices
- **Senaryo:** Kendi API'nizi kataloğa eklemek → **Nasıl kullanılır:** `connectors/exa` konektörünü şablon alın, `provider.ts` + `endpoints/<ad>/endpoint.ts` yazın, fixture kaydedip `deno task check && deno task test` ile ağsız doğrulayın.
- **Senaryo:** Ajanın araç seçimini fiyata göre kontrol etmek → **Nasıl kullanılır:** `discover` sonucundaki fiyat alanını kendiniz sıralayın; sıralamaya güvenmeyin, `inspect` ile şema ve ücret modelini önce doğrulayın.
- **Senaryo:** Üretimde maliyet koruması → **Nasıl kullanılır:** Anahtar başına bütçe platform tarafında garanti değil; kendi harcama tavanınızı ve uç nokta allowlist'inizi çağrı öncesinde uygulayın.
- **Senaryo:** Sağlayıcı hatası davranışını anlamak → **Nasıl kullanılır:** `run` durumunu `FAILED` (Monid altyapısı) ve `COMPLETED` (sağlayıcı 4xx/5xx döndü ama ücret 0) olarak okuyun; boş/yanlış ama 200 dönen cevapların iadesi olmadığını unutmayın.
- **Senaryo:** Kendi anahtarınızla yerelde denemek → **Nasıl kullanılır:** `export <PROVIDER>_CREDENTIALS_API_KEY=...` ardından `deno task engine:run '<provider>#<endpoint>'` çalıştırın.

## Alternatifler
- **Composio** — Ajanın kullanıcının kendi uygulamalarında (Gmail, HubSpot vb.) işlem yapması gerekiyorsa; Monid ise "kimsenin hesabında olmayan veriyi satın alma" işini yapar.
- **Pipedream Connect** — Ürününüze kullanıcı başına OAuth bağlantı akışı gömmek istiyorsanız.
- **Arcade** — Kullanıcı başına yetkilendirme ve kurumsal politika/self-hosting ihtiyacı varsa.
- **treg** — Açık kaynaklı muadili; özel API kaydı ve kendi kimlik bilgilerinizle çalışma önemliyse.
- **Docker MCP Gateway / agentgateway** — Zaten çalıştırdığınız MCP sunucularının önüne tek uç nokta ve denetim kaydı koymak istiyorsanız.

## Karar özeti
- ✅ **Kullan:** Kendi API'nizi ajan-erişimli kataloğa açmak, ücretlendirme/şema desenini incelemek veya yerelde motoru denemek için.
- ❌ **Kullanma:** Deno kurmak istemiyorsanız, barındırılan ürünün tüm davranışını bu repodan bekliyorsanız ya da gizlilik/sözleşme garantisi olmadan müşteri kişisel verisi işleyecekseniz.
