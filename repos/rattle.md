# rattle — Rust benzeri sözdizimine sahip, bağımlı tipli ve uçtan uca doğrulanmış (verified) sistem programlama dili

**Repo:** https://github.com/anthropics/rattle · **Dil:** Rust · **Lisans:** Apache-2.0

## Ne işe yarar?
Anthropic'in araştırma önizlemesi olarak yayınladığı Rattle, Rust'a benzeyen ama bağımlı tipler (dependent types) ekleyen bir dildir: fonksiyonlara `requires`/`ensures` sözleşmeleri yazılıyor, bu sözleşmeler AnTT adlı ispat yardımcısıyla kanıtlanıyor ve derleyicinin backend'i kanıtı taşınabilir dosyanın baytlarına, yani x86-64 Linux çalıştırılabilirine kadar indiriyor. Hedefi, LLM'lerin yazdığı kodun doğruluğunu biçimsel ispatla güvenceye almak. README'de depo açıkça **"Research preview. Not maintained and not accepting contributions"** (araştırma önizlemesi, bakım yapılmıyor, katkı kabul edilmiyor) olarak işaretli ve güvenlik denetimi yapılmadığı, güvenilmeyen/kötü niyetli kodda kullanılmaması gerektiği uyarısı var.

## Kullanım alanları
- Biçimsel doğrulanmış programlama araştırması: sözleşme yazma, MIR üzerinde ispat yükümlülükleri, taktik/elle ispat
- Rust koduna yakın sözdizimiyle bellek güvenliği kanıtlanmış düşük seviyeli sistem kodu öğrenmek
- Örnek doğrulanmış uygulamaları incelemek: doğrulanmış zlib (~libdeflate hızında), doğrulanmış ışın izleyici (ray tracer), küçük bir ifade dili için doğrulanmış derleyici
- AnTT ile ispat mekanizasyonu: Lean Mathlib'in 230.000+ teoremini ve Genelleştirilmiş Riemann Hipotezi kanıtını denetleyen proof checker'ı denemek
- x86-64/Linux biçimsel modeli üzerinde Linux çekirdeği önyüklemesi, GCC/Python/Java/Doom çalıştırma denemeleri
- Kendi doğrulanmış kodunuzu modül olarak dışarıdan kullanmak (`tests/outside`)

## Avantajlar
- Uçtan uca iddia: sözleşmeler MIR'e, oradan doğrulanmış O3 backend ile x86 baytlarına iniyor; backend teoremi LLVM O3 ile yarışmayı hedefliyor
- `unsafe` blokları da doğrulanıyor; yabancı kod yoksa tanımsız davranış (UB) kalmıyor
- Rust diyalekti: sıradan Rust kodundan sözleşme yazmadan başlayıp bellek güvenliği ispatı alınabiliyor
- Rust araç zincirine göre 10 kat hızlı debug derlemesi ve <100 ms artımlı derleme hedefi; kendi kendini bootstrapping (AnTT → ilk derleyici → 4 tur kendi kendine derleme, son iki O3 çıktı bayt bayt aynı)
- Apache-2.0 lisansı (üçüncü taraf bildirimleri `NOTICE`'da), tehdit modeli ve bilinen delikler açıkça belgelenmiş
- Güçlü akademik temel: Iris/RustBelt program mantığı, CompCert tarzı doğrulanmış derleme, x86-TSO bellek modeli

## Dezavantajlar
- **Bakımlı değil:** README "not maintained, not accepting contributions"; 17 Aralık 2026'da yayınlandı, o günden beri yeni push yok, yayınlanmış sürüm/etiket yok
- **Kurulum çok ağır:** Hazır binary yok. Kaynaktan bootstrap 12 çekirdekte **4-6 saat** ve **32 GiB RAM**, testler ~90+45 dakika ve **100 GB disk** istiyor; yalnızca x86-64 Linux + AVX2, Bazelisk, gcc, rustup
- **Olgunluk yok:** Dil ve standart kütüphane eksik; paket kaydı/registry yok, monorepo + Bazel varsayıyor; sadece x86-64 Linux, glibc'siz hedef
- **Güvenilirlik sınırlı:** AnTT çekirdeği ve elaboratörü yeni, kimse satır satır okumamış; frontend, makine modeli ve `rattle` çalıştırılabilirinin kendisi güvenilen tabanda; yabancı (FFI) çağrı sözleşmeleri aksiyom, tek yanlış aksiyom tüm garantiyi geçersiz kılıyor
- **Bilinen delikler:** Bayat AnTT önbelleği, özel aksiyomlar, derleme sırasında dosya düzenleme ve yanıltıcı sözleşmeler tehdit modelinde listeleniyor; ispat yine de yığın/heap taşmasını engellemiyor (her çağrıda stack overflow'a izin var), zamanlama/yan kanal garantisi yok
- **Topluluk tepkisi:** Repoda "No Thanks" başlıklı, tüm depoyu silmeyi öneren PR #27 açık ve 1.473 yorum almış durumda (17-21 Aralık 2026 arası); Hacker News'te de projeye yönelik sert tartışmalar var. Repo hızla yıldız toplasa da benimsenme sinyali değil, tartışma sinyali

## Repo sağlığı
- **Canlı (2026-12-21):** Yıldız: **27.700** · Fork: **2.168** · Açık issue/PR: **522** · Son commit: 17 Aralık 2026 · Son sürüm: yayınlanmış sürüm yok (releases 404) · Oluşturma: 17 Aralık 2026
- Değerlendirme: **durgun** — dört günlük yeni bir araştırma önizlemesi, ancak README bakım yapılmayacağını ve katkı alınmayacağını açıkça söylüyor; son push 17 Aralık 2026'da kalmış, sürüm çıkarılmıyor.

## Best practices
- **Önce ispat yardımcısını dene:** Tüm derleyiciyi kurmadan `antt/` klasörünü Cargo ile derle (16 dakika civarı, yazara göre) ve doğru/yanlış iddiaları denetleyerek AnTT'nin ne yaptığını gör; 32 GiB RAM'lik Rattle bootstrap'ına ancak araştırma hedefin netse gir.
- **Kodu asla üretimde kullanma:** README uyarısına uy; çalıştırılabilir üretirken `--unproved` bayrağı ispatları atlar ve güvenli kodda bile bellek bozulmasına izin verir — yalnızca hızlı iterasyon için, güvenlik iddiası olmadan.
- **İspatları doğru okumak:** `rattle` çalıştırılabilirini kendini denetlerken güvenmek yerine `bootstrap/recheck` ile backend ispatlarını yalnızca AnTT ile yeniden denetle; FFI kullanıyorsan `NAME.verdict.axioms` dosyasındaki aksiyomları tek tek incele, sahte bir aksiyom tüm garantiyi sıfırlar.
- **Ortam ve önbellek disiplini:** Doğrulanmış derlemeleri güvendiğin kişilerle/job'larla paylaş; kütüphanede bir şey değiştirince eski dosyaları ve tüm `.cache` klasörlerini sil, derleme sırasında kaynak dosyaları kaydetme; testleri sandbox içinde çalıştır.
- **Rust'tan kademeli geçiş:** Sıfırdan Rattle yazmak yerine `rattle/tests/dialect` örneğindeki gibi sözleşmesiz Rust diyalektiyle başlayıp bellek güvenliği ispatı al, sonra kritik fonksiyonlara `requires`/`ensures` ekle. Yeni projede paket yönetimi beklemeyin; Bazel modül yapısını (`tests/outside`) örnek alın.

## Alternatifler
- **Rust + Kani / Prusti / Creusot** — olgun, bakımlı ve topluluğu olan bir araçla mevcut Rust kodunu doğrulamak istiyorsan
- **F* / Lean 4** — genel amaçlı ispat ve doğrulanmış yazılım araştırması yapıyorsan; Rattle'ın AnTT'si yerine olgun ekosistem ve Mathlib
- **Verus** — Rust içinde SMT tabanlı doğrulama ile pratik, endüstriyel kullanıma daha yakın sonuç istiyorsan
- **CompCert / CakeML** — doğrulanmış derleyici fikrini üretim kalitesinde bir araçta görmek istiyorsan
- **Standart Rust** — sadece bellek güvenliği yeterliyse; bakım, paket yönetimi ve platform desteği hazır

## Karar özeti
- ✅ **Kullan:** Biçimsel doğrulama, bağımlı tipler veya doğrulanmış derleyici araştırması yapıyorsan; 32 GiB RAM ve saatler ayırabiliyorsan; Rattle örneklerini, AnTT'yi veya x86 modelini inceleyip öğrenmek istiyorsan; LLM çağında ispat destekli kod geliştirme yönünü erken denemek istiyorsan.
- ❌ **Kullanma:** Üretim, güvenlik açısından kritik veya güvenilmeyen kod doğrulaması için (README açıkça yasaklıyor); bakımı sürecek, sürüm çıkan, katkı alan bir proje arıyorsan; x86-64 Linux dışı hedef veya hazır binary/paket yöneticisi istiyorsan; düşük kaynaklı makinede veya kısa sürede sonuç gereken işlerde.
