# ohmyGO — Go projelerinde ajanların yaptığı değişiklikleri denetleyen araçlar

**Repo:** https://github.com/boracomet/ohmyGO · **Dil:** Go · **Lisans:** MIT

## Ne işe yarar?
ohmyGO, yapay zekâ ajanlarının yazdığı Go kodunda sık çıkan hataları arayan komut satırı aracı ve ajan becerisidir. Yok sayılan hata, durmayan goroutine veya kitaplık içinde `panic` gibi 18 kuralı kontrol eder. `gate` komutu testleri ve diğer denetimleri tek sırada çalıştırır.

`audit` bütün Go dosyasını okuyup yazılı sözdizimine göre kurallara bakar. Metinde yalnız "panic" sözcüğünü aramaz; hangi işlevin hangi tür içinde bulunduğunu görebilir. Buna karşılık bir veritabanı isteğinin yanlış sonucu veya kullanıcı yetkisinin eksikliği, 18 hazır kuralın kapsamında değildir. Bu yüzden rapor kod incelemesine başlamak için uygundur, bitirmek için değil.

`gate` ise başka araçları sırayla çalıştırır. Bilgisayarda golangci-lint yoksa adımı "geçti" değil "degraded" yazar. Eski kodu parça parça taşırken önce profil, sonra aynı girdili karşılaştırma öneriyor. Bu sıra, bütün programı sırf moda diye Go'ya çevirmekten daha temkinlidir.

Örnek projede iki hata ve yedi uyarı vardır. Bunlar düzeltilince puan 70'ten 100'e çıkar. İlginç olan, `go vet` komutunun iki hâli de kabul etmesidir. Yani araç, derlenen ama bakımı zor olabilecek düzeni yakalamaya çalışır. Buna karşılık 100 puan yalnız bu kuralların temiz olduğunu söyler; programın doğru sonuç verdiğini kanıtlamaz.

## Kullanım alanları
- Ajanın yazdığı Go kodunu denetlemek.
- CI içinde ortak kalite kapısı kurmak.
- Eski uygulamayı parça parça Go'ya taşımak.
- Go önbelleğinin kapladığı yeri ölçmek.
- Yeni ekip kuralını ayrıntılı bir pakete geçmeden önce denemek.
- Ajanın eklediği üçüncü taraf modülü PR içinde yakalamak.
- Uzun süreli derleme önbelleğini silmeden önce kaynağını görmek.

## Avantajlar
- **Kodun yapısını okur:** kurallar düz metin araması yerine Go sözdizimi ağacını kullanıyor.
- **Eksik aracı gizlemez:** kurulu olmayan denetim `pass` değil `degraded` diye görünüyor.
- **Yeni bağımlılığı fark eder:** ajanın eklediği paket önceki `go.mod` ile karşılaştırılıyor.
- **Ajansız da çalışır:** tek Go programı; GitHub Action ve JSON çıktısı var.
- **Örnek kendi testinde tekrarlanıyor:** kötü ve düzeltilmiş kod, beklenen uyarı ve 70'ten 100'e çıkan puanla sürekli denetleniyor.
- **Düzeltme yetkisi dar tutuluyor:** `fix --apply` iki kesin biçimlendirme işini yapıyor, riskli `panic` veya kaynak düzeni için ajanın yargısını istiyor.
- **Tek ikili dosya kurulabiliyor:** Homebrew, GitHub paketi veya `go install` ile alınabiliyor; ajan becerisi de ayrı kurulum komutuyla ekleniyor.
- **CI sonucu makineyle okunuyor:** çıkış kodu ve JSON raporu, insanın terminaldeki renkli yazıya bağlı kalmasını azaltıyor.

## Dezavantajlar
- **Kanca kurulumu çökebilir:** ayar dosyasının içi yalnız `null` ise `hooks.Install` hata veriyor; düzeltme listesi açık ([#3](https://github.com/boracomet/ohmyGO/issues/3)).
- **Windows testinde sorun var:** aynı incelemede `hooks.TestStop` başarısız olmuş.
- **Puan kalite kanıtı değil:** 100 almak iş mantığının doğru olduğunu göstermez.
- **Eski projede çok uyarı çıkarabilir;** hepsini aynı gün düzeltmek riskli olur.
- **Bakım kısa:** 8 Aralık'tan beri ana dal değişmemiş.
- **Dil sürümü ilerledikçe kural eskiyebilir:** yeni Go sözdizimi eski çözümleyicide hatalı uyarı veya kaçan sorun yaratabilir.
- **Fazla otomatik düzeltme anlamı değiştirebilir:** biçim olarak doğru `fmt.Errorf` düzenlemesi, dışarı gösterilmek istenmeyen hata ayrıntısını koruyabilir.
- **Çok yönlü kurulum ajan ayarlarına dokunabilir:** beceri ve kanca isteyen kişi hangi klasörün değiştiğini, var olan ayarla birlikte kontrol etmelidir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **146** · Fork: **6** · Açık issue/PR: **1** · Son commit: [2026-12-08](https://github.com/boracomet/ohmyGO/commit/da37be8e19d9a715259c2c26d3ee485f0db5c95f) · Son sürüm: [v0.3.1](https://github.com/boracomet/ohmyGO/releases/tag/v0.3.1) (2026-12-07) · Son push: 2026-12-08 · Arşiv: hayır · [GitHub](https://github.com/boracomet/ohmyGO)
- Değerlendirme (2026-12-30): **durgun** — 5 Aralık 2026'da açıldı, son değişiklik 8 Aralık'ta; v0.3.1 yayımlandı. Belgeler ve kayıt incelendi, denetim çalıştırılmadı.

## Best practices
- **Senaryo:** İlk denetim → **Nasıl kullanılır:** `ohmygo audit --cwd` ile yalnız rapor al, otomatik düzeltmeyi sonraya bırak.
- **Senaryo:** CI → **Nasıl kullanılır:** `gate` çıktısında `degraded` görürsen eksik aracı kur; bunu başarı sayma.
- **Senaryo:** Taşıma → **Nasıl kullanılır:** Eski programın gerçek çıktılarını sakla ve her Go parçasını bunlarla karşılaştır.
- **Senaryo:** Raporu azaltmak → **Nasıl kullanılır:** Bir paketi seç ve beş ağır uyarıyı düzelt. Eski kodda yüz uyarıyı aynı gün temizlemek yeni hataya yol açabilir.
- **Senaryo:** Kurala istisna → **Nasıl kullanılır:** Bilerek kullanılan bir `init()` için neden ve tarih yaz. Yalnız uyarıyı susturup nedeni silme.
- **Senaryo:** CI geçişi → **Nasıl kullanılır:** İlk hafta `audit` raporunu bilgi amaçlı tut, sonra kritik kuralları engelleyici yap. Bütün ekibi bir anda 18 kuralla durdurma.
- **Senaryo:** Yeni modül → **Nasıl kullanılır:** `go.mod` farkını, paketin sahibi ve kullanılan işleviyle birlikte incele. Uyarı bağımlılığın kötü olduğunu değil, görülmesi gerektiğini söyler.
- **Senaryo:** Performans → **Nasıl kullanılır:** Taşıma öncesi iki gerçek iş yükü al. Tek hızlı fonksiyonun yazdığı 2 kat sayısını bütün servis kazancı sayma.
- **Senaryo:** Kanca → **Nasıl kullanılır:** Var olan Claude veya Codex ayarını yedekle. `null` dosyasıyla oluşan açık hata düzelene kadar yeni ayarı kurup açılışı ayrı test et.
- **Senaryo:** Pull request → **Nasıl kullanılır:** `--base origin/main` ile yalnız değişen işe bak. Eski sorunları ayrı listede tut; yeni katkıyı yapan kişiye bütün geçmişi temizletme.
- **Senaryo:** Önbellek → **Nasıl kullanılır:** `doctor` çıktısını okumadan `clean` çalıştırma. Büyük derleme önbelleği diski açar, fakat sonraki derlemenin neden yavaşladığını da bilmelisin.

## Alternatifler
- **golangci-lint** — Geniş kural seçimi ve olgun Go denetimi istiyorsan.
- **go vet** — Go ile gelen temel kontroller yeterliyse.
- **Staticcheck** — Ajan akışı olmadan güçlü statik inceleme arıyorsan.
- **Revive** — Go için kendi seçtiğin biçim ve davranış kurallarını daha esnek kurmak istiyorsan.
- **govulncheck** — Asıl hedefin kullanılan modüldeki bilinen güvenlik açıklarını taramaksa.

## Karar özeti
- ✅ **Kullan:** Go kodunu ajanlarla yazıyor ve aynı denetimleri her değişiklikte çalıştırmak istiyorsan.
- ❌ **Kullanma:** golangci-lint, yarış testi ve güvenlik taraması zaten CI'da düzenli çalışıyorsa.
