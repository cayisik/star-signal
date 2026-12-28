# ui-skills — tasarım mühendisleri için ajan becerileri (skill) dizini, CLI ve MCP sunucusu

**Repo:** https://github.com/ibelick/ui-skills · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
ui-skills, kodlama ajanlarına (Claude Code, Cursor, Codex...) arayüz kuralları öğreten "beceri" (SKILL.md) dosyalarının küratörlü dizinidir: ~906 skill, 127 kayıt sahibinden (Anthropic, Emil Kowalski, shadcn vb.) tek yerde toplanır. Depo aynı zamanda bu dizini sunan Astro/Cloudflare sitesini (ui-skills.com), terminalden arama/okuma yapan `npx ui-skills` CLI'sını ve `list_skills` / `get_skill` araçlı MCP uç noktasını (`https://www.ui-skills.com/mcp`) barındırır. Yazarın kendi becerileri (baseline-ui, fixing-accessibility, improve-ui...) 2026'da `ibelick/skills` deposuna taşındı; burası artık ağırlıklı olarak rehber/site.

## Kullanım alanları
- Mevcut React/Tailwind arayüzünü "deslop" temizliğinden geçirmek (baseline-ui) veya erişilebilirlik/motion/metadata odaklı düzeltme turları yapmak
- Bir ajanı konuya, yığına ve niyete göre doğru beceriye yönlendirmek (`ui-skills-root` yönlendirme becerisi)
- Terminalden beceri keşfi: `npx ui-skills start`, `categories`, `list --category motion`, `get <slug>`
- MCP üzerinden ajanı dizine bağlamak (`list_skills`, `get_skill`)
- Ekipler için tasarım sistemi/ UI kurallarını DESIGN.md ve "Playbook" dersleriyle belgelemek
- Kendi becerisini yayınlayıp dizine ekletmek (`src/data/registry.ts`, katkı ve denetim betikleri)

## Avantajlar
- Çok geniş, tek tek seçilebilen küratörlü havuz: 906 beceri / 127 kaynak; tek repodan hem arama hem MCP hem CLI
- Hafif teslimat: beceriler saf Markdown, çalışma zamanı betiği yok; site, ajan-okunur `llms.txt`, `.well-known/agent-skills`, WebMCP ve registry JSON üretiyor
- Olgun mühendislik yüzeyi: Astro 7 + Cloudflare Workers/D1 + better-auth + React 19; 9 katkıcı, testler ve `npm run check` ile tip/şema/registry/smoke doğrulaması
- Açık lisans (MIT) ve güçlü topluluk sinyali: 12,6K yıldız, 602 fork; bağımsız incelemeler "önerilir" diyor
- `ibelick/skills` ile net ayrım: site/dizin bakımı ile beceri içeriği ayrı depolarda yönetiliyor

## Dezavantajlar
- Çift depo kafa karışıklığı: eski adresler `ui-skills`'i beceri deposu sanıyor; asıl beceriler `ibelick/skills`'te (3,8K yıldız) ve eski incelemeler o sürümü anlatıyor
- Çalışma zamanı güven riski: yönlendirme becerisi `npx ui-skills`'ı **sürüm sabitlemeden** çağırıp sunucudan üçüncü taraf beceri metni çekiyor; bağımsız güven notu B, "dizine giren metin istem enjeksiyonu yüzeyi"
- Bakım dengesizliği: site sürekli değişiyor (son commit 2026-12-22) ama son sürüm v0.2.3 (npm 0.2.4); 37 açık issue/PR'ın 30'u PR ve topluluk PR'ları yanıtsız kalabiliyor
- Görüşlü varsayılanlar: baseline-ui Tailwind + motion/react + Base UI şart koşuyor; farklı yığınlarda çatışma üretebilir, fixing-metadata gibi bazı becerilerde ölçülebilir katkı zayıf
- Registry kalitesi garanti değil: 127 kaynağın SKILL.md'leri dışarıda bakılıyor; kırık link ve güncelliğini yitirmiş beceriler görülebiliyor, içeriği kurmadan okumak gerek
- Node >= 22.19 ve modern araç zinciri gerektiriyor; katkı için Astro/Cloudflare/D1 ortamı öğrenme eğrisi

## Repo sağlığı
- **Veri tarihi 2026-12-23:** Yıldız: **12.604** · Fork: **602** · Açık issue/PR: **37** (search API: 7 issue + 30 PR) · Son commit: **2026-12-22** · Son sürüm: **v0.2.3** (2026-06-22) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-23): **aktif** — 2026-01'de açıldı, neredeyse her gün commit var, 9 katkıcı ve düzenli bakım betikleri; ancak sürüm etiketi 6 ay geride ve PR birikimi (30) bakım yükünü gösteriyor

## Best practices
- **Senaryo:** Var olan React + Tailwind + shadcn/Base UI ürününde ajanın ürettiği dağınık arayüzü toparlamak → **Nasıl kullanılır:** `npx skills add ibelick/skills` ile önce `baseline-ui`'yi kurun; yalnız Tailwind yoksa skill metnindeki "unless explicitly requested" kaçışlarını gözden geçirin, farklı yığınlarda kural yerine referans olarak okuyun
- **Senaryo:** Animasyon kasan veya erişilebilirlik açığı olan sayfa → **Nasıl kullanılır:** `fixing-motion-performance` / `fixing-accessibility` becerilerini tek dosyada inceleme turu olarak çağırın; tessl ölçümleri motion'da 1,23x, erişilebilirlikte 1,06x katkı bildiriyor, sonucu kendi testinizle doğrulayın
- **Senaryo:** Ajana "hangi UI becerisi lazım?" dedirtmek → **Nasıl kullanılır:** `npx ui-skills list --category motion` ile adayları listeleyin, `npx ui-skills get <slug>` çıktısını **önce siz okuyun**; MCP kullanıyorsanız `get_skill` döndürdüğü metne güvenilir girdi değil, dış metin olarak yaklaşın
- **Senaryo:** Kurumsal projede tekrarlanabilir ajan kurulumu → **Nasıl kullanılır:** Becerileri repoyu fork'layıp commit SHA'ya pinleyin veya ekip içi bir markdown deposuna kopyalayın; `npx ui-skills`'ı üretim ajanlarına doğrudan açık bırakmayın, dizin JSON'unu iç ağdan servis edin
- **Senaryo:** Siteyi/dizini kendi barındırmak → **Nasıl kullanılır:** Astro + Cloudflare Workers/D1 gerektirir; `src/data/registry.ts`'e kayıt ekleyip `npm run digests && npm run check:skills` çalıştırın, `npm run check` ile tüm hattı doğrulayın

## Alternatifler
- **ibelick/skills** — Yazarın kendi 9-14 becerisi burada yaşıyor; yalnız baseline-ui, improve-ui gibi çekirdek becerileri istiyorsanız site/CLI bağımlılığı olmadan doğrudan buradan kurun
- **skills.sh / `npx skills add`** (Vercel ekosistemi) — Dizin sitesi yerine becerileri doğrudan GitHub depolarından, sürüm pinleyerek kurmak istiyorsanız; ui-skills de zaten bu CLI'ı öneriyor
- **emilkowalski/skills, anthropics/skills** — Motion/animasyon veya genel ajan becerileri gibi tek bir uzmanlıkta derinleşmek istiyorsanız; ui-skills'in dizinlediği kaynakların orijinalleri
- **skillcritic / verifyaiskills gibi inceleme siteleri** — Bir beceriyi kurmadan önce güvenlik ve ölçülmüş katkı raporu okumak istiyorsanız; ui-skills yalnız listeler
- **shadcn/ui, 21st.dev** — İhtiyaç beceri metni değil, doğrudan hazır React bileşeni/kodu ise

## Karar özeti
- ✅ **Kullan:** Ajanlarınızla arayüz kalitesini düzenli denetlemek istiyorsanız (React/Tailwind ekibi), beceri dizinini keşfetmek veya ajanınıza MCP ile bağlamak istiyorsanız; self-host edilebilir, MIT lisanslı, ajan-okunur bir dizin/CLI istiyorsanız
- ❌ **Kullanma:** Yalnız becerileri kurup çalışmak istiyorsanız (doğrudan `ibelick/skills` + `npx skills add` daha kısa), farklı bir tasarım sistemi/yığın kullanıyorsanız ve görüşlü kuralları uygulamak istemiyorsanız, çalışma zamanında dış metin çekmeyi güvenlik politikası gereği yasakladıysanız ya da sürüm pinli, test edilmiş tek bir paket arıyorsanız
