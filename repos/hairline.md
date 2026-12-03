# hairline — İşaretçiye tepki veren 33 izometrik çizgi figürü; React ve DOM için sıfır bağımlılıklı animasyon kitaplığı

**Repo:** https://github.com/lucasmarkes/hairline · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Bir hero görseli veya dokümantasyon süsü olarak kullanılan, ince çizgilerle çizilmiş izometrik figürler. Her figür fare/parmak hareketine göre canlanıyor: kart destesi parmakla açılıyor, 81 sütunluk arazi işaretçinin çevresinde yükseliyor, dört katmanlı uygulama penceresi açılıyor. React bileşenleri (`@lucasmarkes/hairline/react`) veya framework bağımsız fonksiyonlar (`terrain(el, opts)`) olarak kullanılıyor; `intensity`, `play`, tema token'ları ve `label` gibi seçenekler var. Sıfır bağımlılık, ESM, 5:4 oran; shadcn kaydı ve "kendi figürünü çiz" skill'i de pakette.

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
- **Bakım molası:** 194 commit ama **1 katkıcı**; son commit **14 Ekim 2026** (3 hafta), son sürüm v0.5.1 aynı gün. 5 açık PR birikmiş.
- **Sabit oran ve DOM bağımlılığı:** her figür 5:4; fonksiyonlar DOM ister, SSR'de yalnızca boş kutu çıkar (görsel yok).
- **Kapsam dar:** 33 figür; yeni bir şey istiyorsan skill'e veya elle çizime bağımlısın. Tüm figürleri aynı sayfaya koymak bundle/CPU açısından ölçülmeli.
- **Estetik tercih:** ince çizgi/izometrik stil her markaya uymaz; "AI üretimi görsel" hissine yakın duranlar olabilir.
- **Test/CI görünürlüğü sınırlı:** README CI rozeti var; ama sürüm temposu durduğu için uzun vadeli uyumluluk garantisi yok.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **4.337** · Fork: **267** · Açık issue/PR: **7** · Son push: 2026-11-13 · Son sürüm: **v0.5.1** (2026-10-14)
- Son commit: **14 Ekim 2026** · Yıldız: **3.416** · Fork: 218 · Açık issue: **1** · Açık PR: 5 · Birleşmiş PR: 31
- Son sürüm: **v0.5.1 (14 Ekim 2026)**, toplam 6 · 194 commit · 1 katkıcı · npm'de 0.5.1
- Değerlendirme: **durgun** — ilk iki haftada olgunlaşmış, sonra durmuş; küçük ve kararlı bir görsel kitaplık olarak hâlâ kullanılabilir.

## Best practices
- **Senaryo:** Hero görseli → **Nasıl kullanılır:** Tek bir figürü içe aktar (`Terrain`, `Riffle`...), 5:4 kapsayıcıya koy; `intensity` ile abartıyı ayarla; metin kontrastını figürün arkasında test et.
- **Senaryo:** Erişilebilirlik → **Nasıl kullanılır:** Her figüre anlamlı `label` ver; dekoratifse boş `label`/`aria-hidden` kullan; `Riffle` gibi etkileşimli figürlerde klavye sırasını kontrol et.
- **Senaryo:** Hareket hassasiyeti → **Nasıl kullanılır:** `prefers-reduced-motion` altında otomatik oynatmayı kapat; `play` seçeneğini kullanıcı etkileşimine bağla.
- **Senaryo:** Performans → **Nasıl kullanılır:** Aynı sayfada 2–3 figürden fazlasını koyma; görünür olduklarında mount et; `destroy()` ile temizle; bundle'da yalnızca kullanılan figürlerin kaldığını doğrula.
- **Senaryo:** Yeni figür → **Nasıl kullanılır:** `npx skills add lucasmarkes/hairline` sonrası `/hairline-create` ile üret; çıktıyı `hairline-adopt` ile mevcut SVG'den türet; sonucu tarayıcıda ve reduced-motion'da kontrol et.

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
