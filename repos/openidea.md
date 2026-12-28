# openidea — IntelliJ IDEA'nın tuş düzeni ve çalışma biçimini Rust çekirdekli masaüstü IDE'ye taşıyan açık kaynak deneme

**Repo:** https://github.com/l0ng-ai/openidea · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
OpenIDEA, IntelliJ IDEA kullanıcılarının alıştığı tuş haritasını, araç pencerelerini ve "her yerde ara" akışını korumayı hedefleyen çapraz platform (macOS, Windows, Linux) bir masaüstü IDE. Editör, kod içgörüsü, hata ayıklayıcı, Git, terminal, veritabanı ve HTTP istemcisini 60+ dil için tek uygulamada topluyor; eklentileri kum havuzlu WebAssembly bileşenleri olarak çalışıyor. Tanıtımına göre Tauri tabanlı bir kabuk üzerinde Rust çekirdeği ve TypeScript arayüzden oluşuyor; Homebrew (`brew install --cask l0ng-ai/tap/openidea`) ve GitHub Releases ile kuruluyor. JetBrains ile bağlantılı değil.

## Kullanım alanları
- IntelliJ alışkanlıklarını bırakmadan daha hafif bir editör denemek isteyen geliştiriciler
- Aynı pencerede editör + Git + terminal + veritabanı + HTTP istemcisi isteyen küçük/orta proje çalışmaları
- Python, Java/Kotlin, JS/TS gibi dillerde açılış hızı ve bellek tüketimini karşılaştırmak isteyenler
- WASM eklenti yazmayı veya tema/dil eklentisi denemeyi planlayanlar (eklenti API'si hâlâ önizleme)
- Rust/Tauri tabanlı masaüstü IDE mimarisini merak edip kaynak kodunu inceleyecekler

## Avantajlar
- IntelliJ'e aşina kullanıcı için sıfır öğrenme eğrisi hedefi: tuş haritası, araç pencereleri, global arama
- README'deki kendi ölçümüne göre freqtrade projesiyle açılış 0,9 sn, hazır olma 1,1 sn, bellek 169 MB (IntelliJ IDEA 2026.2.3: 3,1 sn / 13,2 sn / 2.011 MB)
- Apache-2.0 lisansı; resmi olarak 7 dilde README (Türkçe dahil) ve aktif topluluk kanalları (Discord, QQ, WeChat)
- Tek uygulamada geniş kapsam: 60+ dil, LSP/DAP, veritabanı, HTTP ve Git istemcileri
- Çok hızlı geliştirme temposu: 21 Aralık 2026'da hem ana sürüm hem gece sürümü yayınlandı, aynı gün commit var
- Sandbox'lı WASM eklenti modeli, eklentilere geniş sistem erişimi vermemeyi hedefliyor

## Dezavantajlar
- Çok genç ve aceleci: 21 Ekim 2026'da açıldı, 2 ayda 16 bin yıldıza ulaştı; 525 açık issue/PR ve 1.500'ü aşkın issue numarası ciddi hata/eksik yükünü gösteriyor
- Topluluk güveni sarsılmış: Hacker News'te proje "AI slop / IntelliJ kopyası" olarak ağır eleştirildi; bir geliştirici 500 bin satırlık kurumsal projede satır numaralarının kaybolduğu bozulmalar bildirdi (kişisel deneyim)
- "Rust'ta yeniden yazıldı" iddiası tartışmalı: GitHub dil dökümünde TypeScript ~49,5 MB ile Rust ~38,5 MB'ın önünde; HN'de "aslında web arayüzü + yerel bağlantı" eleştirisi var
- Benchmark'a güven sorusu: karşılaştırma Windows 11, 32 çekirdek, 62 GB RAM'de ve IDEA varsayılan eklentileriyle; HN'de bir kullanıcı boş uygulamanın 4 süreçte ~600 MB yediğini söyledi. Ölçümler kendi ortamlarında yeniden doğrulanmalı
- Özellik eşdeğerliği yok: IntelliJ'deki derin Java/Kotlin analizi, eklenti ekosistemi ve olgunluk yok; eklenti API'si önizleme aşamasında
- Olgunlaşmamış ürün riski: günlük sürüm/gece derlemesi temposu kırıcı değişiklik ve regresyon ihtimalini artırıyor; isimlendirme ve arayüz benzerliği nedeniyle hukuki/etik tartışma da sürüyor

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **16.262** · Fork: **1.604** · Açık issue/PR: **554** · Son commit: **2026-12-22** · Son sürüm: **v0.1.62** (2026-12-21) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve son push 2026-12-22'de (2026-12-22), son sürüm v0.1.62 2026-12-21'de yayınlandı; 21 Ekim 2026'da açılan repo 2 ayda 16.262 yıldıza ulaştı ve günlük sürüm temposu sürüyor.

## Best practices
- **Senaryo:** IntelliJ'den sıkıldın ama geçiş maliyeti istemiyorsun → **Nasıl kullanılır:** Önce güncel ana sürümü (v0.1.62) kur, bir hafta boyunca asıl projenle değil, küçük bir yardımcı repoda dene; tuş haritası ve Git/terminal akışını kendi iş akışınla karşılaştır.
- **Senaryo:** Hız ve bellek iddiasını doğrulamak → **Nasıl kullanılır:** README'deki `perf/compare` ölçümünü kendi projende çalıştır; `main` çalışma zamanında sistem aktivite monitöründen toplam USS'e bak, tek bir "açılış süresi" değerine güvenme.
- **Senaryo:** Ekipte değerlendirme yapacaksın → **Nasıl kullanılır:** 500 bin+ satırlık bir repoda satır numarası/arama/Git diff gibi çekirdek akışları test et; eksikleri issue olarak paylaşmadan önce mevcut 525 issue içinde tekrar var mı diye ara.
- **Senaryo:** Eklenti geliştirmek → **Nasıl kullanılır:** `openidea-plugin new` ile başla, WASM API'sinin önizleme olduğunu kabul et ve sürüm yükseltmelerinde kırılabileceğini varsay; üretim eklentisini şimdilik yayınlama.
- **Senaryo:** Kurumsal/takım kullanımı → **Nasıl kullanılır:** Ana IDE olarak değil ikincil deneme olarak kur; sürüm sabitle, gece sürümlerini kullanma, lisans ve üçüncü taraf bileşen listesini (`THIRD_PARTY_LICENSES.md`) gözden geçir.

## Alternatifler
- **IntelliJ IDEA Community / Ultimate** — Java/Kotlin ve büyük kurumsal projelerde olgunluk, derin analiz ve eklenti ekosistemi şartsa
- **VS Code / VSCodium** — en geniş eklenti ekosistemi ve olgun kararlılık istiyorsan (IntelliJ tuş haritası eklentisiyle)
- **Zed** — Rust tabanlı, performans odaklı ve daha oturmuş bir editör istiyorsan
- **JetBrains Fleet / WEEP** — IntelliJ akışına yakın, farklı bir JetBrains deneyimi arıyorsan
- **Neovim / Helix** — terminalde klavye ağırlıklı, hafif ve tam denetimli bir çalışma istiyorsan
- **CLion / PyCharm / GoLand** — dil bazlı derin araçlar ve debugger öncelikliyse

## Karar özeti
- ✅ **Kullan:** IntelliJ kısayollarına alışkınsın, hafif/tek pencerede çok araç denemek istiyorsun ve deneysel bir projeyi küçük repoda test etmeye açıksın; Rust/Tauri masaüstü IDE mimarisini incelemek veya erken geri bildirim vermek istiyorsan.
- ❌ **Kullanma:** Üretimde büyük kurumsal kod tabanında günlük ana IDE olarak; Java/Kotlin'de derin analiz ve olgun eklenti ekosistemi gerekiyorsa; topluluk güveni ve uzun vadeli bakım istikrarı senin için belirleyiciyse; "Rust native" iddiasını veya benchmark sayılarını sorgusuz kabul edeceksen.
