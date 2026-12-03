# Pele — Mermaid diyagramlarını hızlı, temalanabilir SVG'ye çeviren sıfır bağımlılıklı TypeScript kitaplığı

**Repo:** https://github.com/obsidianmd/pele · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Mermaid metnini SVG'ye çeviriyor; ama Mermaid.js'in kendisini kullanmıyor: kendi parser, layout ve görsel stili var. Küçük, senkron, çalışma anında sıfır bağımlılık; renk ve fontlar CSS değişkenleriyle (`--pele-*`) veriliyor, tema değişince yeniden render gerekmiyor. Mermaid 12.1.0'ın yerleşik diyagram türlerinin tamamını hedefliyor (akış, sıra, sınıf, durum, ER, Gantt, git, zihin haritası, kanban, zaman çizelgesi, sankey, mimari, C4, blok, radar, treemap, wardley vb.; bazıları beta). Obsidian ekibinden kepano'nun projesi; MIT.

## Kullanım alanları
- Web uygulamasında/docs sitesinde Mermaid metninden hafif SVG üretmek.
- Obsidian/Markdown benzeri içerikte diyagram göstermek; koyu/açık temaya uydurmak.
- Kullanıcı girdili diyagramları güvenli biçimde çizmek (escape + link/style filtresi + boyut limitleri).
- Sunucu tarafında (Node/SSR) senkron `render()` ile önceden SVG üretmek.
- Paket boyutu kritik mobil/edge uygulamalarda Mermaid.js yerine kullanmak.
- Yalnızca gereken diyagram türlerini kaydederek (`pele/core` + `pele/diagrams/...`) bundle'ı küçültmek.

## Avantajlar
- **Belirgin boyut/hız farkı:** projenin sitesindeki ölçüme göre 230 kB gzip (Mermaid.js 1,6 MB), render 0,05–0,3 ms (Mermaid 6–82 ms), 0 bağımlılık (Mermaid 23). "6× küçük, 500×'e kadar hızlı" iddiası bu ölçüme dayanıyor.
- **Geniş tür kapsamı:** 30'dan fazla diyagram modülü; Mermaid 12.1.0'ın tüm yerleşik türleri + bazı beta türler (agentflow, railroad, wardley, cynefin, ishikawa, swimlane…).
- **Tema dostu:** CSS değişkenleriyle renk/font/radius; renk değişimi yeniden çizim gerektirmiyor; `mount()` kapsayıcı genişliğine göre yerleşimi adapte ediyor.
- **İyi paketleme:** ESM, tipler, CDN global build, `pele/core` ile tree-shaking, `renderAsync` ile lazy yükleme; 2,4 MB unpacked, sıfır çalışma zamanı bağımlılığı.
- **Güvenlik odaklı:** diyagram metni escape ediliyor; script/event handler/HTML label üretilmiyor; link şemaları (http/https/mailto/tel) ve görseller (http/https) varsayılan olarak filtreli, diğer şemalar bloklu; boyut limitleri var.
- **Ciddi test altyapısı:** 175 test dosyası; Mermaid parser spec'leri, diferansiyel fuzzing, corpus, stress/zoom/mount testleri, CI; `bench:mermaid` ile aynı diyagramlarda Mermaid.js'e karşı ölçüm.
- **MIT ve aktif bakım:** 22 sürüm, 424 commit, 13 katkıcı; Obsidian ekosistemine yakın.

## Dezavantajlar
- **Mermaid'in birebir yerine geçmiyor:** kendi layout motoru ve görsel stili var; mevcut diyagramlar farklı görünecek. Site "differences from Mermaid" bölümünde layout, boyutlandırma, etiketler, etkileşim, ikon ve matematik farklarını listeliyor — geçişte görsel regresyon testi şart.
- **Sürüm bağı:** hedef Mermaid **12.1.0**; Mermaid ilerledikçe sözdizimi/özellik boşluğu açılabilir. Pele'nin kendi 1.x sürümleri de hızlı değişiyor (25 günde 22 sürüm), API/çıktı garantisi düşük.
- **Tek kişiye yakın:** 424 commit'in 384'ü kepano'da; 13 katkıcı. Uzun vadeli bakım ve kurumsal destek garantisi yok.
- **Kenar durumları:** canvas olmayan ortamda emoji genişliği yanlış ölçülüyor (#124); `<s>/<del>/<strike>` etiketleri etiketlerde desteklenmiyor (#123); Gantt genişlik regresyonu (#121); tek taraflı self-loop etiketinde boşluk (#119).
- **Benchmark kendi sitesinde:** "500×" mikro render ölçümü; gerçek sayfada font yükleme, layout ve etkileşim maliyeti eklenir. Kendi diyagramlarınızla `npm run bench`/`bench:mermaid` çalıştırmadan karar vermeyin.
- **SSR/font ölçümü:** tarayıcıda `mount()` CSS fontlarını okur; Node/SSR'de canvas yoksa metin/emoji ölçümü sapabilir — sunucu çıktısını tarayıcıyla karşılaştırın.
- **Ekosistem eksikleri:** Mermaid eklentileri, directive'lar ve tema değişkenleri birebir aynı değil; bazı gelişmiş etkileşimler (tıklama callback'leri) güvenlik gereği yok sayılıyor.
- **230 kB gzip yine de boş değil:** tüm türler ana girişte; yalnızca gereken modülleri kaydetmezseniz mobil bütçede hissedilir.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **4.965** · Fork: **158** · Açık issue/PR: **60** · Son push: 2026-10-31 · Son sürüm: **1.13.0** (2026-10-31)
- Son commit: **31 Ekim 2026** · Yıldız: **4.280** · Fork: 127 · Açık issue: **11** (19 sayısı PR'lar dahil) · Açık PR: **8** · Birleşmiş PR: **20**
- Son sürüm: **v1.13.0 (31 Ekim 2026)**, toplam 22 · 424 commit · 13 katkıcı · ~2,9 MB repo · 175 test dosyası · ~53 bin satır TypeScript
- İlk commit: 5 Ekim 2026 · Değerlendirme: **aktif, hızlı sürüm** — API henüz 1.x ve tek ana geliştiriciye bağlı; üretimde sürüm pinlemek gerekir.

## Best practices
- **Senaryo:** Mermaid'den geçiş → **Nasıl kullanılır:** Kendi diyagram setinizi (en karmaşık 10–20 örnek) Pele ile çizip ekran görüntüsü diff'i alın; layout farklarını kabul edilebilir bulmadan kodu değiştirmeyin.
- **Senaryo:** Paket boyutu → **Nasıl kullanılır:** `pele/core` + yalnızca kullandığınız `pele/diagrams/*` modüllerini `register()` edin; nadir türleri `pele/lazy` ile `renderAsync` üzerinden yükleyin; bundle'ı ölçün.
- **Senaryo:** Tema → **Nasıl kullanılır:** `--pele-bg/fg/muted/surface/border/accent/font/radius` değişkenlerini uygulamanızın token'larına bağlayın; koyu/açık temada ve grafik serilerinde (`--pele-series-1..8`) kontrol edin.
- **Senaryo:** Kullanıcı girdisi → **Nasıl kullanılır:** Girdi boyutunu sınırlayın, `linkSchemes`i daraltın, ikon/math markup'ını kendi sanitizer'ınızdan geçirin; hata gösterimini uygulamada yönetin (Pele hata nesnesi döner, sayfa bozulmasın).
- **Senaryo:** SSR → **Nasıl kullanılır:** Sunucuda `render()` ile SVG üretip tarayıcıda `mount()` ile hidrasyonu karşılaştırın; emoji/CJK içeren etiketlerde metin ölçümünü test edin (#124).
- **Senaryo:** Sürüm yönetimi → **Nasıl kullanılır:** Pele'yi tam sürüme pinleyin, güncellemede `npm test` + görsel regresyon çalıştırın; Mermaid sözdizimi hedef sürümünü (12.1.0) not edin.

## Alternatifler
- **Mermaid.js** — tam ekosistem, eklentiler ve Mermaid ile birebir çıktı; daha büyük ve yavaş.
- **D2** — farklı diyagram dili, Go tabanlı derleyici; layout ve tema modeli farklı.
- **Graphviz** — güçlü otomatik layout; DOT dili, tarayıcı dostu değil.
- **PlantUML** — UML odaklı, Java sunucu; kurumsal dokümantasyonda yaygın.
- **Kroki** — çoklu diyagram servisi (Mermaid, Graphviz, PlantUML…); self-host edilebilir, ek servis.
- **draw.io / Excalidraw** — elle çizim ve düzenleme; otomatik render değil.
- **Cytoscape.js / vis-network** — interaktif ağ grafikleri; statik diyagram değil.

## Karar özeti
- ✅ **Kullan:** Mermaid sözdizimini koruyup daha küçük/hızlı SVG ve CSS ile tema istiyorsan; kullanıcı girdili diyagramlarda güvenlik ve boyut sınırı önemliyse; kendi diyagram setinle görsel farkı test edebiliyorsan; sürüm pinleyip hızlı hareket eden bir 1.x projesini kabul ediyorsan.
- ❌ **Kullanma:** Mermaid.js ile piksel düzeyinde aynı çıktı gerekiyorsa; Mermaid eklentilerine/directive'larına bağımlıysan; uzun vadeli API garantisi ve çok bakımcı istiyorsan; görsel regresyon testi kuramayacaksan; erişilebilirlik/etkileşim davranışının Mermaid ile aynı olması şartsa.
