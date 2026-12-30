# hairline — İşaretçiye tepki veren 33 izometrik çizgi figürü; React ve DOM için sıfır bağımlılıklı animasyon kitaplığı

**Repo:** https://github.com/lucasmarkes/hairline · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Bir hero görseli veya dokümantasyon süsü olarak kullanılan, ince çizgilerle çizilmiş izometrik figürler. Her figür fare/parmak hareketine göre canlanıyor: kart destesi parmakla açılıyor, 81 sütunluk arazi işaretçinin çevresinde yükseliyor, dört katmanlı uygulama penceresi açılıyor. React bileşenleri (`@lucasmarkes/hairline/react`) veya framework bağımsız fonksiyonlar (`terrain(el, opts)`) olarak kullanılıyor; `intensity`, `play`, tema token'ları ve `label` gibi seçenekler var. Sıfır bağımlılık, ESM, 5:4 oran; shadcn kaydı ve "kendi figürünü çiz" skill'i de pakette.

**Kurulum notu.** [package.json](https://github.com/lucasmarkes/hairline/blob/034f4bf9902c6adcf3cf39d82f85e6010cb4e094/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `node >=22`. Paketin tanımladığı betikler arasında `build`, `dev`, `typecheck` ve `test` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/lucasmarkes/hairline/tree/034f4bf9902c6adcf3cf39d82f85e6010cb4e094) GitHub tarafından listelenen 218 dosyanın 11 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `packages/` (93), `apps/` (73) ve `skills/` (14). `packages/` altında en sık görülen uzantıların dağılımı 65 `.ts`, 9 `.svg` ve 8 `.json`. Test adlandırmasına uyan 34 kaynak dosyası arasında [apps/site/test/docs.test.ts](https://github.com/lucasmarkes/hairline/blob/034f4bf9902c6adcf3cf39d82f85e6010cb4e094/apps/site/test/docs.test.ts) ve [apps/site/test/site.spec.ts](https://github.com/lucasmarkes/hairline/blob/034f4bf9902c6adcf3cf39d82f85e6010cb4e094/apps/site/test/site.spec.ts) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 3 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/lucasmarkes/hairline/blob/034f4bf9902c6adcf3cf39d82f85e6010cb4e094/.github/workflows/ci.yml) ve [.github/workflows/publish.yml](https://github.com/lucasmarkes/hairline/blob/034f4bf9902c6adcf3cf39d82f85e6010cb4e094/.github/workflows/publish.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Landing page/hero, ürün lansmanı ve portfolyo için hareketli, hafif görsel.
- Dokümantasyon ve blog yazılarında başlık görseli.
- React/Next.js bileşeni olarak tasarım sistemi vitrininde.
- Svelte/vanilla DOM projelerinde action benzeri API ile.
- shadcn temasına token'larla bağlanan tutarlı görsel dil.
- Ajanla yeni figür üretmek (`/hairline-create`) veya mevcut SVG'yi figure çevirmek (`/hairline-adopt`).

## Avantajlar
- **Erişilebilirlik ciddiye alınmış:** figürler `label` ile açıklanıyor; `Riffle` odaklanabilir grup, ok tuşlarıyla geziyor, live region kartı okuyor.
- **Reduced motion:** `prefers-reduced-motion` ile kendi kendine oynayan figürler duruyor; işaretçi etkileşimi korunuyor.
- **Performans:** tüm figürler tek `requestAnimationFrame` döngüsünü paylaşıyor; ekran dışındaki/durağan figür iş yapmıyor, loop duruyor.
- **SSR dostu:** sunucuda boş, 5:4 oranlı kutu render ediliyor; istemci çizince layout kaymıyor. Shadow DOM'da da stilini kuruyor.
- **Sıfır bağımlılık, ESM, React 18 opsiyonel peer:** `npm i` ile 844 KB unpacked; shadcn kaydı tek komut.
- **Yaratıcı araçlar:** `hairline-create` ve `hairline-adopt` skill'leri ile kendi figürünü üretmek/mevcut SVG'yi uyarlamak mümkün.
- **MIT ve tek yazarlı, tutarlı estetik.**

## Dezavantajlar
- **Dekoratif:** veri görselleştirme, grafik, tablo veya işlevsel diyagram değil; bilgi taşımıyor.
- **Bakım molası:** 194 commit ama **1 katkıcı**; son commit **14 Ekim 2026**, son sürüm v0.5.1 aynı gün. 5 açık PR birikmiş.
- **Sabit oran ve DOM bağımlılığı:** her figür 5:4; fonksiyonlar DOM ister, SSR'de yalnızca boş kutu çıkar (görsel yok).
- **Kapsam dar:** 33 figür; yeni bir şey istiyorsan skill'e veya elle çizime bağımlısın. Tüm figürleri aynı sayfaya koymak bundle/CPU açısından ölçülmeli.
- **Estetik tercih:** ince çizgi/izometrik stil her markaya uymaz; "AI üretimi görsel" hissine yakın duranlar olabilir.
- **Test/CI görünürlüğü sınırlı:** README CI rozeti var; ama sürüm temposu durduğu için uzun vadeli uyumluluk garantisi yok.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **5.227** · Fork: **347** · Açık issue/PR: **8** · Son commit: **2026-11-13** · Son sürüm: **v0.5.1** (2026-10-14) · Son push: 2026-11-13 · Arşiv: hayır
- Değerlendirme (2026-12-22): **bakımda** — Son commit ve son push 2026-11-13, son sürüm 2026-10-14 (v0.5.1, 2026-10-14); düzensiz aralıklı hafif bakım görünümünde.

## Best practices
- **Senaryo:** Hero görseli → **Nasıl kullanılır:** Tek bir figürü içe aktar (`Terrain`, `Riffle`...), 5:4 kapsayıcıya koy; `intensity` ile abartıyı ayarla; metin kontrastını figürün arkasında test et.
- **Senaryo:** Erişilebilirlik → **Nasıl kullanılır:** Her figüre anlamlı `label` ver; dekoratifse boş `label`/`aria-hidden` kullan; `Riffle` gibi etkileşimli figürlerde klavye sırasını kontrol et.
- **Senaryo:** Hareket hassasiyeti → **Nasıl kullanılır:** `prefers-reduced-motion` altında otomatik oynatmayı kapat; `play` seçeneğini kullanıcı etkileşimine bağla.
- **Senaryo:** Performans → **Nasıl kullanılır:** Aynı sayfada 2–3 figürden fazlasını koyma; görünür olduklarında mount et; `destroy()` ile temizle; bundle'da yalnızca kullanılan figürlerin kaldığını doğrula.
- **Senaryo:** Yeni figür → **Nasıl kullanılır:** `npx skills add lucasmarkes/hairline` sonrası `/hairline-create` ile üret; çıktıyı `hairline-adopt` ile mevcut SVG'den türet; sonucu tarayıcıda ve reduced-motion'da kontrol et.

**Uygulama örneği.** Bir figürü hem dokunmatik ekranda hem fareyle deneyin. İşaretçi hiç hareket etmediğinde anlamı kayboluyorsa statik bir başlangıç görünümü seçin. Aynı bileşeni liste içinde çoğaltıp sekme arka plana geçtiğinde animasyon maliyetini de gözleyin.

İlgili kaynak — [registry/build.mjs](https://github.com/lucasmarkes/hairline/blob/034f4bf9902c6adcf3cf39d82f85e6010cb4e094/registry/build.mjs).

## Alternatifler
- **Rive** — interaktif vektör animasyon; tasarımcı dostu, runtime bağımlılığı var.
- **Lottie** — After Effects animasyonlarını oynatma; dosya boyutu ve lisans konuları.
- **Spline** — 3B sahneler; daha ağır, WebGL.
- **Aceternity/Magic UI** — hazır React animasyon bileşenleri; genelde daha süslü.
- **CSS/SVG elle çizim** — tam kontrol; zaman alıcı.
- **Three.js** — gerçek 3D; bu kitaplığın izometrik illüzyonundan fazlası gerekirse.

## Karar özeti
- ✅ **Kullan:** Landing/docs için hafif, erişilebilir, hareketli bir görsel arıyorsan; React/Next veya vanilla DOM kullanıyorsan; izometrik ince çizgi estetiği markana uyuyorsa; sıfır bağımlılık önemliyse.
- ❌ **Kullanma:** Veri/diyagram anlatımı bekliyorsan; uzun vadeli aktif bakım gerekiyorsa (3 haftadır commit yok, tek katkıcı); SSR'de görselin ilk boyamada çıkması şartsa; 5:4 dışı oran veya tamamen özgün illüstrasyon gerekiyorsa.
