# pixelfx — görüntü dosyası kullanmadan JavaScript ile çizilen 244 hazır pixel art oyun efekti ve kendi efektini yapmak için Claude Code skill'i

**Repo:** https://github.com/patch-gg/pixelfx · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
pixelfx, oyunlarda kullanılan ateş, patlama, kılıç darbesi, buz, yıldırım, hava durumu, UI ve geçiş efektlerini PNG/sprite sheet yerine küçük JavaScript dosyaları olarak sunar: her efekt `src/fx/<kategori>/<ad>.js` içinde kodla piksel çizer, palet/ayna/seed ile yeniden renklendirilip canlı oynatılabilir. Tarayıcı oyunlarında (`createFx`/`createAct`) doğrudan çalışır; Godot, Unity, GameMaker gibi motorlar için `node tools/render.mjs` ile şeffaf PNG + Aseprite uyumlu JSON sprite sheet'e aktarılır. 244 efektin 61'i karakterli "acting" (hazırlık, temas dondurma, geri dönüş) ve 12'si tam hareket zinciri içerir; yanında Claude Code'un mevcut efekti bulup yenisini taslak-çiz-bak-düzelt döngüsüyle üretmesini sağlayan bir skill gelir.

## Kullanım alanları
- Tarayıcı (canvas, Phaser, PixiJS, Kaplay, three.js) pixel art oyunlarına sıfır bağımlılıkla canlı VFX eklemek
- Godot/Unity/GameMaker/Defold/LÖVE/Bevy için tüm kütüphaneyi veya seçili efekti sprite sheet + JSON olarak dışa aktarmak
- Tek bir efektin paletini değiştirip (ör. mavi ateş, pembe şifa) oyunun renk paletine uydurmak
- Claude Code ajanına `skills/pixelfx` skill'ini kurup oyuna özel efekt ürettirmek/düzenletmek ("bu vuruş havada kalmış, daha tok yap")
- Vuruş hissi için karakter animasyonu + temas dondurma + hedef tepkisi zamanlamasını (`act` verisi) kendi karakterine uyarlamak
- Öğrenme/deneysel iş: kodla piksel sanatı ve prosedürel VFX nasıl yazılır, kaynak koddan öğrenmek

## Avantajlar
- Çok geniş ve düzenli kapsam: 21 kategoride 244 efekt (moves, fire, explosions, water, ice, lightning, sci-fi, melee, impacts, projectiles, arcane, holy, shadow, status, nature, weather, ui, pickups, transitions, critters, spawn & death)
- Görüntü dosyası yok, sadece kod: palet/seed/flip/açı parametreleriyle sonsuz varyasyon, deterministik (aynı seed aynı kare) çıktı
- İki motor yolu birden: tarayıcıda gerçek zamanlı `createFx` + diğer motorlara sprite sheet export; JSON içinde fps, döngü, pivot ve `act` zamanlaması var
- Motor bağımsız MIT lisans (ticari kullanım dahil) ve Sprite Fusion VFX'leriyle aynı kare formatı (`{w,h,ox,oy,color,light}`), ikisi aynı tampona çizebilir
- Üretim araçları ciddi: `tools/new.mjs` iskelet, `tools/render.mjs` contact sheet/GIF/MP4, `tools/check.mjs` taşma/dikiş/rastgelelik/yavaş kare denetimi (topluluk raporunda 244/244 geçti)
- Claude Code skill'i sadece prompt değil: önce kütüphanede arama, 3-5 taslak, görüntüyü gerçekten açıp bakma ve düzeltme adımlarını dayatıyor

## Dezavantajlar
- Çok genç ve tek atımlık gibi: 30 Ekim 2026'da açıldı, son commit 12 Kasım 2026 (bugün ~6 hafta sessiz); API 0.x, breaking değişim riski yüksek
- npm registry'de yok; `npm i github:patch-gg/pixelfx` ile kuruluyor, sürüm sabitleme/güncelleme akışı ham; resmi tag/release yok (package.json 0.3.1)
- Bilinen export hatası: sprite sheet'e yarı saydam pikseller ön-çarpılmış (premultiplied) RGB yazıyor, Aseprite/Godot/Unity/Phaser'da parlaklıklar koyu çıkıyor (issue #4; düzeltme PR #17 var, birleştirilmemiş)
- Karakter üstüne çizilen efektler 24×38 sabit kukla için yazılmış; kendi karakterinle kullanmak için yeniden üretmek gerekir
- GIF/MP4 önizleme ffmpeg ister; Claude Code skill'i Anthropic aboneliği/API ve her render'ı gözle değerlendirmeyi gerektirir
- 26 açık issue ve durgunlaşan ilgi (yıldız artışı durdu); galeri fontu Patch Pixel MIT kapsamı dışında
- Stok efektlerin süresi/ölçeği oyunun tempo ve kamerasına uymayabilir; hızlı dövüşte kırpmak neredeyse zorunlu (bağımsız inceleme)

## Repo sağlığı
- **Canlı (2026-12-21):** Yıldız: **13.525** · Fork: **1.682** · Açık issue/PR: **26** · Son commit: 2026-11-12 · Son push: 2026-11-13 · Son sürüm: **yok** (GitHub release 404; package.json **0.3.1**) · Arşivli: hayır
- Değerlendirme: **bakımda** — 7 haftada 13.5K yıldız toplayan çok popüler bir lansman, ancak son 5-6 haftadır yeni commit yok ve bilinen export hatası için açılan PR birleştirilmemiş; aktif geliştirme bekleniyorsa riskli.

## Best practices
- **Tarayıcı oyununa hızlı VFX:** `npm i github:patch-gg/pixelfx` → `createFrame`/`ImageData` kur → `createFx(effect, {x, y, palette, flip})` ile `fx.update(dt)` + `fx.draw(frame, "back"|"front")` + `composite(...)` döngüsü; karakterli vuruşlarda `createAct` kullanıp `act.shake` değerini kameraya uygula.
- **Motor tarafı (Godot/Unity):** Önce tek efekti `node tools/render.mjs ice/frost-nova --sheet` ile dene, çıkan PNG+JSON'u Aseprite importer ile al; issue #4 nedeniyle yarı saydam parlaklıkları canlı `createFx` çıktısıyla karşılaştır, koyu geldiyse PR #17'deki straight-alpha düzeltmesini kendi fork'unda uygula veya kenar renklerini elle doğrula.
- **Kendi efektini üretmek:** `node tools/new.mjs arcane/my-spell` ile başla → `node tools/render.mjs arcane/my-spell --all` ile contact sheet'e bak → en kötü sorunu düzelt → `node tools/check.mjs arcane/my-spell` ile taşma/dikiş/rastgelelik denetle → hareket için `--mp4` (ffmpeg) veya `tools/act.mjs` ile 12 fps adımlara bak.
- **Claude Code entegrasyonu:** `/plugin marketplace add patch-gg/pixelfx` + `/plugin install pixelfx@pixelfx`; önce `node tools/list.mjs <kelime>` ile mevcut efekti ara, çoğu istek palet/seed/ölçek değişikliğiyle çözülür; yeni efektte skill'e 3-5 taslak isteyip yalnızca seçtiğini oyuna al.
- **Kendi karakterinle acting:** JSON'daki `meta.pixelfx.act` alanından `windup`, `recovery`, `hits[].t` ve `freeze` değerlerini oku; kendi karakter animasyonunu bu sürelerle başlat, temas anında oyunu `freeze` saniye dondur.

## Alternatifler
- **Sprite Fusion Pixel Art VFX** — aynı kare formatında 25 MIT efekt + MCP sunucusu; daha az ama olgun ve orijinal kaynağa yakın kalmak istiyorsan
- **Pixelbolt** — ajan destekli efekt üretimi için ticari/rakip araç; kıyaslamada bazı bloklarda pixelfx'ten önde çıktı (satıcının kendi testi)
- **itch.io / Kenney / Humble pixel VFX paketleri** — AI veya kod istemeden sabit sprite sheet'lerle çalışmak isteyenler için
- **Özel Shader/partikül sistemi (Godot GPUParticles, Unity VFX Graph)** — motor içi gerçek zamanlı, tamamen kendi kontrolünde efektler gerekiyorsa
- **Elle yazılmış canvas/JS efekt kodu** — tek-iki efekt için 244'lük kütüphane ve Node araç zinciri fazlaysa

## Karar özeti
- ✅ **Kullan:** Pixel art tarayıcı oyununda hızlıca çeşitli ve yeniden renklendirilebilir VFX istiyorsan; Claude Code/ajanla efekt üretip mevcut 244 efektten referans almak istiyorsan; MIT lisans ve motor bağımsız sprite sheet export önemliyse; kod tabanını okuyup kendi efektini yazmaya hevesliysen.
- ❌ **Kullanma:** Uzun süreli bakım/API stabilitesi ve düzenli sürüm sözü arıyorsan; premultiplied alpha hatası düzeltilmiş bir sprite sheet export'una hemen ihtiyacın varsa (PR #17 birleşmemiş); resmi Godot/Unity portu veya npm paketi şartsa; AI aboneliği ve görsel iterasyon olmadan salt hazır asset paketi istiyorsan.
