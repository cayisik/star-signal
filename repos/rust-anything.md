# rust-anything — Mevcut uygulamanın davranışını kaydedip Rust portunu aynı çağrılarla karşılaştıran migrasyon doğrulama aracı

**Repo:** https://github.com/erkamyaman/rust-anything · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
`rust-anything`, eski bir programın (TypeScript/JS, Python, Go, Ruby, Java, C, C#, PHP, Kotlin, PowerShell, Swift) gerçek girdilere ne döndürdüğünü/neyi fırlattığını kaydeder (`record`). Sen veya kodlama ajanın Rust portunu yazar; araç aynı kaydı iki tarafta oynatıp farkları gösterir (`diff`), sonra biçim, derleyici uyarısı, test ve bilinen istisnaları kontrol eden `gate` kapısından geçirir. Amaç kod çevirmek değil, "davranış aynı mı" sorusunu ölçülebilir bir kanıta bağlamak; sonuçta çağıranlar `enable` ile Rust'a, sorun olursa `disable` ile eski koda döner.

## Kullanım alanları
- Büyük bir JS/TS, Python veya Go kod tabanında yalnızca sıcak (hot) fonksiyonu/modu parça parça Rust'a taşımak
- Kodlama ajanına (Claude Code, Codex vb.) "kayıt dışına çıkma" kuralıyla denetlenebilir port işi vermek
- Portun gerçekten hızlandırıp hızlandırmadığını ölçmek: `worth-it` tavanı, `bench` köprü maliyeti, `profile` sıcak noktalar
- CLI/sunucu düzeyinde kademeli geçiş: `app capture`/`record` ile HTTP trafiği ve yan etkileri kaydedip `app replay` ile eşleşme ve eski koda düşme oranını izlemek
- CI'da "kayıt hâlâ geçerli mi" ve "port hâlâ uyumlu mu" kontrolü (`diff`, `gate`, `drift`)
- Yerel MCP sunucusu ve ajan kurulumu (`setup`, `mcp`) ile ajanı kayıt-oynatma döngüsüne bağlamak

## Avantajlar
- Gerçek ölçüme dayalı yaklaşım: kayıt, fark, kapı ve geri dönüş anahtarı aynı akışta; "port ettim" iddiası test edilebilir hâle geliyor
- Ajan zorunlu değil: kayıt ve doğrulamayı elle de yapılabiliyor; yerelde çalışıyor, hesap ve telemetri yok
- Tek repo içinde geniş dil yelpazesi ve camin yanında npm/Homebrew/Scoop/Debian/Nix dağıtımı
- MIT lisansı: senin reponda ürettiğin portlar ve üretilen kod senin
- Hızlı geri bildirim döngüsü: çok sık sürüm ve hata düzeltmesi; `selftest` yanlış portları yakalayıp yakalamadığını kendin doğrulayabiliyorsun
- Şeffaflığa çalışan dokümantasyon: `docs/STATUS.md` Verified/Tested ayrımı ve "neyi yakalayamaz" bölümü var

## Dezavantajlar
- Çok genç (16 Kasım 2026'da açıldı) ve hızlı sürüm temposunda: yaklaşık 5 haftada v1'den v6.3.0'a; komut bayrakları ve ayarlar sürümle değişebilir
- Yakalama gücü kaydın kapsamıyla sınırlı: bağımsız bir mutasyon testinde (v5.1.0, vercel/ms portu) 88 davranış değiştiren düzenlemeden 17'si üç kapı turundan geçti; "kapı yeşil" = "doğru" değil
- Kayıt JSON şeklindeki girdilerle sınırlı: `random.Random` gibi nesne parametreleri hiç kaydedilemiyor; topluluk raporlarında 177/177 eşleşen bir port, gerçek uygulamada ilk çağrıda `unsupported argument type` ile çöktü
- Ödeme/ürün katmanı var: ücretsiz CLI'nin yanında ücretli "Pro" (hızlanma aralığı, token maliyeti, 52 migrasyon becerisi), ayrı Mac uygulaması Rustify ve danışmanlık; sponsor blokları README'de okumayı uzatıyor
- Kayıt orijinalin gerçek kodunu çalıştırır: `--sandbox` macOS'ta `sandbox-exec`, Linux'ta bubblewrap, bellek limiti yok; dokümana göre Linux yolu denenmemiş, Windows desteği yok
- Dil desteği eşit değil: bazı diller yalnız "Tested" (fixture) seviyesinde, shadow/benzeri akışlar her dilde yok; Rust `regex` lookaround/backreference desteklemediğinden böyle portlar kayıt dışında davranış değiştirebilir
- Yüksek yıldız ≠ yaygın kullanım: topluluk yorumları yıldızların çoğunlukla "fikir doğru"dan geldiğini, gerçek kullanımın başlangıçta sınırlı olduğunu söylüyor

## Repo sağlığı
- Canlı (2026-12-21): Yıldız: **17.808** · Fork: **1.504** · Açık issue (API, PR dahil): **63** (bunun 54'ü açık PR, 9'u normal issue) · Son commit: **2026-12-21** (`#2817`) · Son sürüm: **v6.3.0** (2026-12-18) · Arşivli: hayır
- Değerlendirme: **aktif** — 16 Kasım 2026'da açıldı, 35 günde ~17,8K yıldız ve v6.3.0; push aynı gün, günlük denebilecek hızda commit ve sürüm, açık normal issue sayısı düşük.

## Best practices
- **Senaryo:** Tek bir yavaş fonksiyonu güvenle taşımak → önce `worth-it . -- <komut>` ile tavan kazancı ölç, `analyze` ile adayı seç, `record --inputs` ile gerçek çağıranlardan alınmış örnekleri de kayda ekle (yalnız üretilmiş JSON girdiler yetersiz kalıyor), sonra `diff`/`gate`.
- **Senaryo:** Ajanla port yazdırmak → `setup` ile ajanı bağla, portu ajan bitirdikten sonra `gate` çıktısındaki "kabul edilen farklar / bilinen hatalar / atlanan girdiler" satırlarını insan gözüyle incele; `known-diffs.jsonl` istisnalarını tek tek onayla.
- **Senaryo:** Nesne parametreli veya rastgeleliğe bağlı fonksiyon → bu fonksiyonu kayda sokmaya çalışma; ince sarmalayıcı (adapter) yazıp niyet edilen dar arayüzü kaydet, ya da bu birimi port kapsamından çıkar.
- **Senaryo:** Hız beklentisi → `bench` ile köprü maliyetini gör; küçük fonksiyonda çağrı başına geçiş kazancı yiyebiliyorsa (`1.0x` altı) daha büyük birimi (döngüyü içine alacak şekilde) port et.
- **Senaryo:** Güvenli kayıt → repoyu geçici kopyada veya konteynerde aç, `--sandbox` kullan, hassas veriyle `--save-cases` çalıştırma; gerçek veritabanı yerine test veritabanına yönlendir.

## Alternatifler
- **PyO3 + maturin / napi-rs / C FFI elle yazımı** — tek bir sınır (boundary) için yeterliyse; kayıt-oynatma altyapısı istemiyorsan daha az bağımlılık
- **Cython / Numba** — kazanç yalnız Python içinde kalacaksa ve Rust yazmaya değmeyecekse
- **Kodu doğrudan yeniden yazım/transpilasyon araçları** — bir dilin sözdizimini çeviren araçlar (ör. ts2rust tarzı jeneratörler) — kod çevirisi + eski testlerin mevcut olduğu küçük projelerde daha doğrudan olabilir; davranış doğrulaması yine sana kalır
- **Kendi altın-dosya/regression testlerin + `cargo test`** — ekip zaten kapsamlı entegrasyon testlerine sahipse ve yeni araç öğrenmek istemiyorsan; rust-anything'in kaydı bu testlerin üstüne eklenir
- **Profile aracın (perf, py-spy, Clinic.js) tek başına** — yalnız "hızlanır mı" sorusu için; port etmeyeceksen

## Karar özeti
- ✅ **Kullan:** Ölçülmüş bir darboğazı parça parça Rust'a taşıyorsan, gerçek çağıran girdilerini toplayabiliyorsan ve ajan üretimi koda "davranış aynı mı" kanıtı arayan bir ekip/kapı istiyorsan; özellikle JS/TS/Python/Go/Ruby/Java'da birim düzeyi portta.
- ❌ **Kullanma:** Üretim kritik bir geçişi tek başına "yeşil gate"e emanet edeceksen; nesne/IO/rastgelelik içeren arayüzleri olan, kaydedilebilir girdisi az bir kod tabanında; kararlı komut satırı sözleşmesi ve uzun vadeli destek geçmişi arıyorsan; Linux sandbox veya Windows desteğini bugün garantiye alman gerekiyorsa; ticari üst katmana hiç bulaşmak istemiyorsan.
