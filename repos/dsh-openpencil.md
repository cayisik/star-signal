# dsh-openpencil — DSH sohbetinde gerçek `.op` tasarım dosyalarını önizleyen, denetleyen ve düzenleyen eklenti

**Repo:** https://github.com/ZSeven-W/dsh-openpencil · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
DeepSeek Harness ile OpenPencil'i (açık kaynak, Rust ile yazılmış AI-native vektör tasarım aracı) birbirine bağlıyor. Ajan, sohbetin içinde üretilmiş bir PNG yerine gerçek, düzenlenebilir bir tasarım tuvali üzerinde çalışıyor: çok kareli `.op` belgelerinin birebir önizlemesi, kaydırıp yakınlaştırılabilen salt okunur tuval ve sağ panelde katmanlar, özellikler, çizim araçları ve geri al/yinele içeren yönetilen editör. Ajan tarafında `openpencil_new`, `openpencil_pipeline_*`, `openpencil_create/edit/render/selection` araçlarıyla tasarımı doğrudan tuval üzerinde kuruyor.

## Kullanım alanları
- **UI/ürün taslağı:** "modern bir e-ticaret ana sayfası" gibi istemlerle gerçek düzen üretip katman katman düzenleme
- **Var olan tasarımı inceleme:** `.op` dosyasını sohbete atıp kareleri, iç içe düğümleri ve pasif sayfaları tarayıcıda açmadan gözden geçirme
- **Ajan destekli düzenleme:** seçili düğümü okuma (`openpencil_selection`), belirli bir düğümü değiştirme, tasarımı yeniden yapılandırma
- **Sunuma hazır çıktı:** belgenin her üst düzey karesini birebir PNG olarak dışa aktarma, snapshot ve SHA-256 ile sürümleme
- **Tasarım sistemi denemeleri:** stil/guide kataloğundan seçim yapıp aynı brief'i farklı görsel dillerde üretme
- **Çok platformlu ekip:** macOS (arm64/x64), Linux (glibc) ve Windows (x64/arm64) için ayrı paketlenmiş çalışma zamanı

## Avantajlar
- **Görsel değil, düzenlenebilir çıktı:** sonuç bir görüntü dosyası değil, katmanları ve özellikleri olan bir `.op` belgesi; sonradan elle de düzenlenebiliyor
- **Önizleme sadakati:** PNG'ler, dosyayı üreten aynı başsız dışa aktarıcıyla çiziliyor; "önizleme başka, dosya başka" sorunu tasarımca engellenmiş
- **Güvenlik modeli ciddi:** görsel/belge izinleri imzalı ve hash'e bağlı yetkiler; tarayıcı tarafına keyfî host yolu sızmıyor, imzalı yetkiler model bağlamına girmiyor
- **İşlemsel yayın:** belge, tüm kalite kapıları geçene kadar özel taslakta kalıyor; yayın mevcut dosyanın üzerine yazmıyor, iptal edilen parti boş hedef bırakmıyor
- **Kullanıcı için ağır derleme yok:** npm üzerinden platforma uygun ikili paket geliyor; OpenPencil masaüstü uygulamasını kurmak gerekmiyor, yönetilen çalışma zamanı kendi başına açılıyor
- DSH'nin dili ve açık/koyu temasını izliyor; MIT; test kapsamı geniş (istemci, host API, MCP, görüntüleyici varlıkları, tasarım kalitesi)

## Dezavantajlar
- **Ön sürüm hattı:** `0.1.0-rc.14`, 11 release, üç ayda hızlı değişen araç şemaları. README'nin "Current Limits" bölümü bile takip eden düzenlemelerin açık editör gerektirdiğini, tuvalin salt okunur olduğunu ve önbellek saklama politikasının henüz tanımlanmadığını söylüyor
- **Model kalitesine aşırı duyarlı:** iki partili üretim bütçesi (ilk partide en fazla 32 `I`/`K` çağrısı ve 8 KiB, tek onarım hakkı) sıkı bir sözleşme. README açıkça zayıf/hızlı modellerde düzen ve metin kalitesinin düştüğünü, reasoning'li üst sürüm önerdiğini yazıyor; küçük modellerle araç çağrıları boşa gidebilir
- **Ağır geliştirme ortamı:** Node 24.11+, pnpm; kaynaktan derlemek için Rust/Cargo, `wasm32-unknown-unknown`, `wasm-bindgen`, `wasm-opt`, Bash ve gzip gerekiyor. Kurulum tarafı hafif olsa da katkı vermek veya yamalamak uzmanlık istiyor
- **Tek ekosisteme bağlı:** her şey OpenPencil'in `.op` biçimine ve çalışma zamanına dayanıyor; OpenPencil tarafında bir kırılma doğrudan eklentiyi vurur
- **Platform hatası henüz açık:** Windows'ta `openpencil_render`, ikili dosya ararken `.exe` uzantısını denemediği için `spawn jian ENOENT` ile ölüyor (issue #9); düzeltme PR #10 açık ama birleşmemiş
- **DSH sürüm kapısı yok:** `package.json` yalnızca Node sürümünü zorluyor, DSH aralığı bildirilmiyor; uyumsuz bir DSH'ye kurulum engellenmiyor
- **Dokümantasyon yoğun:** 15 dilde README var ama İngilizce metin son derece teknik ve uzun; ilk kez bakan biri için "nereden başlamalı" hissi zayıf
- Yerel daemon, loopback proxy ve imzalı yetki akışı güvenlik açısından iyi düşünülmüş olsa da saldırı yüzeyini büyütüyor; hata ayıklaması sıradan bir eklentiye göre zor

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **271** · Fork: **16** · Açık issue/PR: **0** · Son push: 2026-11-10 · Son sürüm: yok
- Son commit: **28 Ekim 2026** · Yıldız: **220** · Açık issue: **1** (+1 açık PR) · Son sürüm: **v0.1.0-rc.14 (28 Ekim 2026)**
- Değerlendirme: **Aktif, ama ön sürüm.** Son 100 commit üç hesap arasında dağılıyor; Ağustos'tan bu yana 11 release çıkmış. Son commit'in üzerinden 11 gün geçmiş — sürüm hattı ilerliyor olsa da tempo yavaşlamış görünüyor. Üretimde kullanacaksan sürümü sabitle.

## Best practices
- **Basit iş:** Tek satırlık "bir landing page tasarla" isteğinde `openpencil_new` yolunu kullan; üretim kalitesi gereken işlerde iki partili `pipeline_begin → batch → finish` akışına geç.
- **Model seçimi:** Tasarım turlarını hızlı/flash katmanda değil, reasoning açık güçlü bir modelde çalıştır; profil varsayılanını buna göre ayarla, yoksa sözleşme ihlalleri ve boşa giden partiler artar.
- **Sürüm sabitleme:** `@latest` yerine test ettiğin `0.1.0-rc.x` sürümünü profile yaz; yükseltmeyi ayrı bir profilde dene, DSH'yi tamamen yeniden başlat.
- **Windows:** #10 birleşene kadar Windows'ta `openpencil_render` çağrısına güvenme; önizleme için PNG üretimini macOS/Linux tarafında yap ya da yamayı yerel olarak uygula.
- **Var olan tuval:** Takip düzenlemeleri için yönetilen editörün açık olması gerekiyor; `create`/`edit` sonuçları editörde "Save" denene kadar kaydedilmiyor — kullanıcıya bunu açıkça söyle.

## Alternatifler
- **Figma + Figma skill/MCP** — tasarım zaten Figma'da yaşıyorsa ve ekip orada çalışıyorsa; `.op` ekosistemi ve yerel daemon yükü olmadan aynı işi yapar.
- **dsh-guizang-design** — çıktı sunum, sosyal kart veya web sayfasıysa; kod (HTML/CSS) tabanlı üretim, vektör tuval düzenlemesi sunmaz ama kurulumu daha hafif.
- **dsh-mermaid** — yalnızca diyagram/akış şeması gerekiyorsa; tasarım dosyası ve editör olmadan sohbette çizer.
- **Doğrudan OpenPencil masaüstü** — ajan entegrasyonu istemiyorsan, tasarımı elle yapacaksan eklenti gereksiz katman.
- **Görsel üretim modelleri** — tek seferlik konsept görsel yeterliyse, düzenlenebilir dosya derdi olmadan daha hızlı sonuç alırsın.

## Karar özeti
- ✅ **Kullan:** DSH içinde tekrar eden UI/ürün tasarımı üretiyorsan, çıktının düzenlenebilir dosya olması şartsa, güçlü bir model ve Node 24.11+ ortamın varsa, ön sürüm riskini kabul ediyorsan.
- ❌ **Kullanma:** Kararlı API ve garanti edilmiş davranış istiyorsan; zayıf/hızlı modellerle çalışıyorsan; Windows'ta render'a ihtiyacın varsa (düzeltme henüz birleşmedi); ya da sadece birkaç kez sunum/kart üreteceksen — o iş için fazla ağır.
