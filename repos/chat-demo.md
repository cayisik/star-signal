# chat-demo — DeepSeek API'siyle konuşan, sunucusuz statik sohbet arayüzü

**Repo:** https://github.com/deepseek-ai/chat-demo · **Dil:** TypeScript (React 18 + rspack) · **Lisans:** MIT

## Ne işe yarar?
DeepSeek'in kendi API'si için yayımladığı resmî web sohbet istemcisi. Uygulama sunucusu yok: tarayıcı doğrudan `${apiOrigin}/anthropic/v1` adresine bağlanıyor, API anahtarı `localStorage`'da, sohbetler ve ekler IndexedDB'de duruyor. `pnpm build` statik bir `dist/` üretiyor; GitHub Pages'te canlı yayında, ayrıca v0.1.1 zip'ini indirip `index.html`e çift tıklayarak kurulumsuz açılabiliyor. Arayüz seviyesi ciddi: dallanan konuşmalar, akış, derin düşünme, web arama/link okuma, atıf, dosya eki, sesli giriş ve sesli okuma, KaTeX/Mermaid, iki dil, gece/gündüz.

## Kullanım alanları
- Kendi sohbet arayüzünü sıfırdan yazmadan önce çalışan bir referans almak
- DeepSeek API'sinin teli üzerindeki gerçek protokolü (SSE olayları, thinking imzası, sunucu araç blokları, atıf) koddan okumak
- Backend'siz, hosting maliyeti sıfıra yakın bir demo/prototip yayımlamak
- İç ekip için hızlı bir "kendi ChatGPT'miz" açmak (riskleri kabul ederek)
- Markdown/KaTeX/Mermaid/Prism render katmanını ve IndexedDB sohbet deposunu kendi projesine uyarlamak
- Mobilde ses kaydı + canlı spektrum gibi detayların nasıl yapıldığına bakmak

## Avantajlar
- **Resmî ve taze:** 12 Kasım 2026'da açıldı, ertesi gün v0.1.1. Protokol tipleri (`src/services/api/types.ts`, 260 satır) alan alan yorumlanmış; arama, link okuma, atıf ve `safety_check` uzantılarının ne beklediği tipten okunuyor.
- **Bağımlılık disiplini:** React 18.3 + zustand + rspack; sürümler pinli (`katex 0.16.22`, `mermaid 11.10.1`), devDeps'te oxlint/oxfmt. CI'da tip kontrolü ve lint var, GitHub Action'lar commit SHA'sına pinlenmiş — tedarik zinciri hijyeni bu yaşta bir repoya göre iyi.
- **Ürün seviyesi detay:** mesaj dalları (`branches.ts`), `latestReminder` (sistem bilgisi anlık görüntüsü), şifreli `read_link` sayfa imzası, ZIP geçmiş alım-satımı (`fflate` + `idb`), i18n, tema. Bunlar bir "merhaba dünya" demosunda olmayan şeyler.
- **Küçük çıktı:** v0.1.1 zip'i yalnız 1,9 MB; backend, veritabanı, konteyner yok. Statik hosting'te bedava çalışır.
- **MIT ve kolay yönlendirme:** fork'layıp `rspack.config.ts` içindeki `createConfig({ apiOrigin })` ile kendi ucuna çevirmek bir satırlık iş.
- **Sessiz resmî referans:** HN'de arama 0 sonuç veriyor — hype'la şişirilmiş değil; doküman ve kod kendi başına konuşuyor.

## Dezavantajlar
- **Test yok:** 166 dosyada tek bir `.test`/`.spec` yok; CI yalnız tip + lint + build çalıştırıyor. Geçmiş ZIP uyumu, dallanma, akış kesintisi gibi en riskli yerlerde regresyon güvencesi sıfır.
- **Tek kişi, iki commit:** "Initial commit" + "release v0.1.1"; tarihçe squashed, katkıcı 1 (`brickmaker`), açık issue 0, tartışma kapalı. Uzun ömürlü bir bağımlılık olarak planlanmamış.
- **Anahtar istemcide:** API anahtarı `localStorage`'da açık metin. Genel erişime açık bir kurulumda anahtarın çalınması demek; ekip kullanımında araya anahtar tutan bir proxy koymak şart. `file://` ile açılışta tarayıcı depolama ve CORS kısıtları var (README bunu açıkça kabul ediyor).
- **Sağlayıcıya kilitli:** API origin'i derleme zamanında sabit; Ayarlar'da base URL alanı yok, yalnız anahtar girilebiliyor. Model adları da sabit (`deepseek-flash`, `deepseek-v4-pro`). Başka sağlayıcı/gateway için yeniden derleme gerekir.
- **Sunucuya bağımlı yetenekler:** arama, link okuma, başlık üretimi ve `safety_check` `deepseek_web_search` / `deepseek_read_url` uzantılarını destekleyen servis ister; Anthropic-uyumlu başka bir API'de bu düğmeler sessizce işlevsiz kalabilir.
- **Uyarlama maliyeti:** 166 dosya, çok sayıda CSS modülü ve `.css.d.ts` ikizleri. Arayüzü kendi tasarımına çekmek "üç dosya değiştirmek" değil; mantığı taşıyıp görsel katmanı yeniden yazmak daha gerçekçi.
- **Olgunluk iddiası yok:** adı "demo", sürümü v0.1.x. SLA, güvenlik denetimi, erişilebilirlik beyanı ve performans bütçesi yok; veri kaybına karşı tek güvence dışa aktarma.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **5.624** · Fork: **1.365** · Açık issue/PR: **1** · Son push: 2026-11-24 · Son sürüm: **v0.1.4** (2026-11-24)
- Son commit: **13 Kasım 2026** (v0.1.1) · Yıldız: **89** · Açık issue: **0** · Son sürüm: **v0.1.1**
- 12 Kasım 2026'da açıldı; bir günde 89 yıldız / 34 fork. 2 commit, 1 katkıcı. Değerlendirme: **yeni ve canlı ama tek kişilik, sürümsüz** — referans olarak değerli, günlük bağımlılık olarak olgun değil.
- Doğrulama sınırı: sayılar 13 Kasım 2026 anlık görüntüsü; canlı site ve CI tanımı kontrol edildi, kodun tamamı çalıştırılmadı, bağımsız inceleme/HN tartışması yok.

## Best practices
- **Senaryo:** Kendi sohbet istemcini yazacaksın → önce yalnız `src/services/api/` altını oku (`sse.ts`, `parseEvent.ts`, `types.ts`). Protokolün kendisi bu üç dosya; UI'a hiç dokunmadan kendi istemcine taşıyabilirsin.
- **Senaryo:** DeepSeek API'sinin davranışını doğrulamak → `pnpm dev`, anahtarı gir, tarayıcının ağ panelinde dönen SSE olaylarını `types.ts` ile yan yana koy. Dokümanda yazmayan alan farklarını en hızlı böyle görürsün.
- **Senaryo:** Statik demo yayımlamak → `apiOrigin`i kendi ucuna çevir, `pnpm build`, `dist/`i statik sunucuya at. `file://` ile dağıtacaksan depolama ve CORS kısıtlarını kullanıcıya önceden söyle; "çalışmıyor" diye geri dönmesin.
- **Senaryo:** Arayüzü kendi ürününe uyarlamak → dallanma (`branches.ts`), `latestReminder` ve geçmiş ZIP formatını (`src/services/chat/history/README.md`) olduğu gibi koru; en kolay bozulan parçalar bunlar. `*.module.css` katmanını baştan yazmak, mantığı taşımaktan ucuz.
- **Senaryo:** Ekip içi kullanım → anahtarı tarayıcıya verme; senin anahtarını tutan ince bir proxy yaz ve `apiOrigin`i oraya çevir. Aksi hâlde anahtar her kullanıcının diskinde durur.
- **Senaryo:** Fork'a bağımlılık → commit SHA'sına pinle ve `main`i kendi diff'inle takip et; 2 commit'lik geçmişte "küçük değişiklik" diye bir şey yok.

## Alternatifler
- **Open WebUI** — çok kullanıcılı, sunucu tarafı, RAG ve araç eklentileri; kendi altyapını kurmaya razıysan.
- **LibreChat** — takım kullanımı, çoklu model ve agent özellikleri; kurumsal ihtiyaç varsa.
- **LobeChat / Chatbox** — çok sağlayıcılı, masaüstü/mobil istemciler; sağlayıcı bağımsızlığı istiyorsan.
- **NextChat** — hafif, tek sayfa, çok sağlayıcılı; hızlı kurulum ve geniş model desteği için.
- **Vercel AI Chatbot / AI SDK** — Next.js tabanlı, kendi front-end'ini modern stack'te kurmak istiyorsan.
- **anthropics/claude-quickstarts** — resmî API entegrasyon örnekleri; sohbet arayüzü değil, protokol örnekleri arıyorsan.

## Karar özeti
- ✅ **Kullan:** DeepSeek API'siyle sohbet arayüzü yazacaksan referans olarak, protokolü ve ürün detaylarını öğrenmek için, iç ekipte hızlı bir statik demo gerekiyorsa. MIT olduğu için fork + uyarlama serbest; anahtarı proxy'ye almayı baştan planla.
- ❌ **Kullanma:** Müşteriye/üretime açık bir ürün olarak (anahtar istemcide, test yok, tek kişilik bakım); sağlayıcıdan bağımsız bir istemci arıyorsan; çok kullanıcılı/yetkilendirmeli kurumsal kullanım için; SLA, güvenlik denetimi veya erişilebilirlik beyanı bekliyorsan.
- ↻ **2026-12-03 kontrolü:** ölçek değişti: 89 → **5.624** yıldız, v0.1.1 → **v0.1.4** (24 Kasım), 1 açık issue/PR. «Sürümsüz» ifadesi artık geçersiz; «tek kişilik, üretime hazır değil» değerlendirmesi duruyor. Yıldız sıçraması kod olgunluğu kanıtı değil.
