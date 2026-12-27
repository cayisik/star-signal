# cli-kit — Terminalde ajan durumları, ilerleme çubukları ve eğlenceli yükleyiciler için Python/Node/Rust/shell görsel bugünü (spinner — dönen küçük yükleniyor işareti) paketi

**Repo:** https://github.com/benjilx/cli-kit · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
cli-kit, terminal arayüzünüz için hazır görsel öğeler sunar: 44 yükleniyor durumu, 12 tqdm çubuğu (Python ilerleme çubuğu kitaplığı), 34 ajan spinner'ı (düşünüyor, araç çağırıyor, izin soruyor gibi durumlar), metin efektleri, grafikler ve minik oyuncaklar. Aynı çubuklar Python, Node, Rust ve shell (komut satırı) betiklerinde çalışır; `spinners.json` sayesinde kare kare animasyonları (animation frames) başka dillere de taşınabilir. Amaç bir durum çubuğu eklemek değil, uzun komutların artık düz, boş bir bekleyiş gibi görünmemesidir.

## Kullanım alanları
- Ajan CLI'ları (komut satırı arayüzü): düşünme, arama, araç çağırma, izin sorma ve bitirme durumları için hazır spinner setleri
- İndirme/kopyalama betikleri: `track(items, 'hearts')` ile döngüye çubuk sarma ya da yalnızca metni üreten `bar()` ile kendi çiziminizi yapma
- Shell betikleri: `cli-kit run installing -- brew install ffmpeg` ile komutu spinner içinde çalıştırma, çıktıyı ve başarı durumunu koruma
- Plop ve kurulum akışları: kod üreteci (generator) adımlarında yavaş adıma yükleyici, CI'da (sürekli entegrasyon) otomatik kapanma
- Eğlence/deney: `cli-kit cat`, `monitor` (ping'i kalp monitörüne çevirme), `push` (git push'u roket fırlatmasına çevirme), `charts`, `border` (pencere kenarından ilerleme)
- Başka dile taşıma: her spinner'ın kareleri ve milisaniye hızı `spinners.json` içinde

## Avantajlar
- Üç dilde aynı karakterler: Python (tqdm'li ya da tqdm'siz `track`), Node ve Rust aynı çubukları çizer; Rust sürümünün bağımlılığı yoktur, `tqdm` stilleri metin dizgisi olarak da alınabilir
- Geniş ve hazır kütüphane: 44 çubuk, 34 ajan spinner'ı, 12 yazdırma efekti, 6 grafik, izin/soru kartları, kullanım ölçeri, alt ajan ağacı ve makbuz gibi ajan odaklı parçalar tek yerde
- Log/CI dostu: log dosyasında ya da CI koşusunda animasyon kapanır, günlükler kirlenmez; `cli-kit run` komutu çıkış kodunu aynen geçirir, çıktıyı sonda gösterir
- Esnek kullanım: hem hazır döngü sarmalayıcıları (`track`, `spin`) hem yalnızca metin üretenler (`bar`, `effect`) var; indicatif (Rust ilerleme kitaplığı) kullananlar kareleri doğrudan ödünç alabilir
- Hafif kurulum: Python dosyasını kopyalamak yeterli; ama pip/npm kurulumu repo adresinden yapılır (aşağıya bakın)
- MIT lisansı, 0 açık issue, son gün yoğun commit temposu

## Dezavantajlar
- Çok yeni ve tek kişilik: 22 Aralık 2026'da açıldı, 27 Aralık itibarıyla 1 katkıcı ve 204 yıldız; sürüm (release) yok, tempo tamamen tek kişiye bağlı
- Kayıtlı paket değil: PyPI/npm listelemesi yok; kurulum `pip install git+https://github.com/benjilx/cli-kit` ya da `npm install benjilx/cli-kit` gibi repo adresinden yapılır, sürüm kilitleme (pinning) elle yönetilir
- Dil paritesi eksik: birçok parça (border, cat, monitor, push, reveal) Rust sürümünde yok; README bunu tek tek belirtir, üç dilde her şey aynı değil
- Ortam sınırları: Python 3.8+, Rust 1.70+ gerekir; iki renkli/braille çizimler bazı terminallerde farklı görünür, `border` modu tüm pencereyi alıp komut günlüğünü gizler
- Yeni bir görsel kütüphane olarak olgunluk riski: geniş yüzey (yüzlerce tek dosyalık JS parçası) var ama uzun vadeli bakım, uyumluluk testleri ve bağımsız kullanım kanıtı henüz yok
- Eğlence parçaları üretim CLI'sında gürültü yapabilir: kedi, Noel ağacı gibi oyuncaklar varsayılan değil ama yanlışlıkla dahil edilirse profesyonel görünümü bozar

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **204** · Fork: **9** · Açık issue: **0** · Son commit: [2026-12-27](https://github.com/benjilx/cli-kit/commit/4ff880639487ce61b8faf4e4def8e99a65bdea6e) · Son sürüm: yok · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/benjilx/cli-kit)
- Değerlendirme (2026-12-27): **aktif** — 22 Aralık'ta açıldı, 27 Aralık'ta aynı gün push ve commit var; ancak 1 katkıcı ve sürümsüzlük nedeniyle tempo tek kişiye bağlı, olgunluk henüz kanıtlanmadı.

## Best practices
- **Senaryo:** Ajan CLI'sına durum göstergesi ekleme → **Nasıl kullanılır:** Duruma göre hazır spinner seçin (`spin('searching', ...)`); bittiğinde `stop('Found it')` ile net bir bitiş mesajı verin, hata durumunda `fail()` kullanın
- **Senaryo:** Uzun bir döngüye ilerleme → **Nasıl kullanılır:** tqdm kullanıyorsanız `from cli_kit import tqdm` ve `style='hearts'`; yoksa `track(items, 'popcorn')` — genişliği en az 20, varsayılan 26 karakter bırakın
- **Senaryo:** Shell betiğinde komut çalıştırma → **Nasıl kullanılır:** `cli-kit run installing -- <komut>` kalıbını kullanın; çıktının sonda göründüğünü ve çıkış kodunun korunduğunu varsayın, CI'da animasyonun kapanması normaldir
- **Senaryo:** Kendi terminal fontunuzu zorlamadan kullanma → **Nasıl kullanılır:** Yalnızca metin lazımsa `bar(style, oran)` çıktısını kendiniz yazdırın (`\r` ile aynı satır); `spinners.json`'dan kareleri alıp başka dilde aynı görüntüyü üretin
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Repoyu klonlayıp `python3 cli_kit.py` (ya da `node bars.js`) ile hepsini izleyin; beğendiğiniz stili projeye tek dosya kopyalayarak taşıyın, önce eğlence parçalarını eklemeyin

## Alternatifler
- **tqdm** — Python'da standart, olgun ve her yerde kurulu ilerleme çubuğu yeterliyse; ajan spinner'ları, kartlar ve Node/Rust paritesi cli-kit'te
- **indicatif / spinoff (Rust), ora (Node)** — tek dilde derinleşmiş olgun spinner kitaplığı istiyorsan; üç dilde aynı kareler ve ajan durum setleri cli-kit'te
- **Rich (Python)** — terminalde tablo, panel ve zengin biçimlendirme bütünü istiyorsan; cli-kit tek amaçlı görsel öğe koleksiyonu olarak daha hafif
- **halo / cli-spinners (Node ekosistemi)** — yalnızca spinner kare listesi lazımsa; ilerleme çubukları, grafikler ve ajan kartları cli-kit'te

## Karar özeti
- ✅ **Kullan:** Ajan CLI'sı ya da betiklerinize düşünme/izin/bitirme durumlarını gösteren hazır, üç dilde tutarlı spinner ve çubuklar eklemek istiyorsanız; log ve CI'da kendiliğinden kapanması sizin için yeterliyse.
- ❌ **Kullanma:** PyPI/npm'de kayıtlı, sürümlü ve uzun süredir bakılan bir pakete kurulumu kilitlemek zorundaysanız; tek kişilik, 5 günlük bir repoyu kritik üretim CLI'ının tek görsel katmanı yapacaksanız; ya da Rust paritesi şartsa (birçok parça Rust'ta yok).
