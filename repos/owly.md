# owly — Apple olmayan cihazlara AirDrop: Linux ile iPhone arasında AWDL üzerinden dosya transferi

**Repo:** https://github.com/t4t5/owly · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
AirDrop, Apple cihazlarının AWDL adlı Wi-Fi bağlantısı üzerinden konuştuğu kapalı bir protokol. owly, Linux'ta Apple'ın Broadcom dışı Wi-Fi kartlarında AWDL'yi çalıştırıp iPhone'larla **iki yönlü AirDrop** yapıyor. `owlyd` küçük bir sistem servisi olarak kablosuz kartını devralıp `awdl0` arayüzünü uygulamaya veriyor; AirDrop kısmı (`owly receive` / `owly send`, ya da Omdrop bar eklentisi) kullanıcı olarak çalışıp TCP 8771 üzerinden konuşuyor. Kart, sürücü ve çekirdek sürümüne göre "shared", "exclusive" veya "active monitor" modları var.

**Kurulum notu.** [Cargo.toml](https://github.com/t4t5/owly/blob/b611c3024924cf9fa20a048dfeaaafd3ce1e39c2/Cargo.toml) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `Rust 1.88`.

**Depo yapısı.** [İncelenen sürümde](https://github.com/t4t5/owly/tree/b611c3024924cf9fa20a048dfeaaafd3ce1e39c2) GitHub tarafından listelenen 188 dosyanın 9 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `crates/` (100), `packaging/` (22) ve `hardware/` (16). `crates/` altında en sık görülen uzantıların dağılımı 80 `.rs`, 7 `.toml` ve 7 `.py`. Test adlandırmasına uyan 19 kaynak dosyası arasında [packaging/arch/aur-test.sh](https://github.com/t4t5/owly/blob/b611c3024924cf9fa20a048dfeaaafd3ce1e39c2/packaging/arch/aur-test.sh) ve [tests/vectors/gen_airdrop_vectors.py](https://github.com/t4t5/owly/blob/b611c3024924cf9fa20a048dfeaaafd3ce1e39c2/tests/vectors/gen_airdrop_vectors.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 5 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/t4t5/owly/blob/b611c3024924cf9fa20a048dfeaaafd3ce1e39c2/.github/workflows/ci.yml) ve [.github/workflows/release.yml](https://github.com/t4t5/owly/blob/b611c3024924cf9fa20a048dfeaaafd3ce1e39c2/.github/workflows/release.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- iPhone'dan Linux masaüstüne fotoğraf/dosya AirDrop ile almak (ve tersi).
- Omarchy/Arch bar'ında (Omdrop) tıklayarak dosya göndermek.
- AirDrop protokolünü kendi aracına gömmek: `owly-awdl`, `owly-airdrop`, `owly-radio` crate'leri.
- ESP32 gibi alternatif radyolarla denemeler (yeni backend yazmak).
- Apple ekosistemi olmayan ekipte hızlı, kablo/hesap gerektirmeyen transfer.

## Avantajlar
- **Gerçek boşluğu dolduruyor:** Linux + iPhone arasında AirDrop, Broadcom dışı kartlarda genelde çalışmıyor; owly bunu çözüyor.
- **Geniş donanım matrisi:** Intel (AX200/AX201/AX210/AX211/BE200…), MediaTek (MT7925, MT7921, MT7612U), Realtek (RTL8822BE/BE, RTL8852AE/BE/CE, RTL8922AE, RTL8851BE) ve Atheros AR9287 için test edilmiş durum tablosu.
- **Paketleme ve entegrasyon:** Arch AUR, NixOS modülü, .deb, .rpm, Omdrop; CLI ve sistem servisi ayrı.
- **Aktif topluluk:** 23 katkıcı, 114 commit, 7 sürüm, 43 birleşmiş PR; son sürüm v0.4.2 (31 Ekim).
- **Şeffaf dokümantasyon:** `owly doctor` kartına özgü bilinen sorunları söylüyor; protokol `docs/SPEC.md`'de.
- **MIT lisans ve yeniden kullanılabilir crate'ler.**

## Dezavantajlar
- **Donanım piyangosu:** yalnızca listedeki kartlar/test edilmiş çekirdekler; listede olmayan kartlar çalışmayabilir. Bazı kartlarda "shared" mod hiç çalışmıyor (#14).
- **Kanal kısıtı:** shared modda erişim noktası kanal 6, 44 veya 149 olmalı; başka kanalda radyo açılmıyor.
- **Wi-Fi'yi devralıyor:** exclusive/active monitor modunda kablosuz bağlantı kesiliyor; `owlyd` root sistem servisi olarak kartı alıyor — güvenlik ve kararlılık riski.
- **Ağ/firewall:** alıcı için `awdl0` üzerinde TCP 8771 açık olmalı; firewall iPhone'u görünmez yapabiliyor.
- **iPhone tarafı kırılgan:** cihaz bazen cevap vermiyor, paylaş menüsünde görünmüyor; iPhone'u yeniden başlatmak gerekiyor. Kanal 6'da 2,4 MB fotoğraf 10–17 s sürebiliyor.
- **Beta ve niş:** 876 indirme; Android yok; macOS/Windows yok; çekirdek/sürücü değişimlerine duyarlı.
- **Güvenlik yüzeyi:** AWDL/AirDrop protokol uygulaması; güvenilmeyen ağlarda ve kurumsal makinelerde dikkatli kullanılmalı.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **3.518** · Fork: **307** · Açık issue/PR: **50** · Son commit: **2026-12-08** · Son sürüm: **v0.5.0** (2026-12-02) · Son push: 2026-12-08 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-08 ve son sürüm v0.5.0 2026-12-02'de çıktı; 8 Ekim 2026'da açılan repo 3.518 yıldıza ulaştı, son iki haftadır yeni commit gelmedi.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/t4t5/owly/commits/b611c3024924cf9fa20a048dfeaaafd3ce1e39c2/) 2026-11-03 ile 2026-12-08 arasındaki 8 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

## Best practices
- **Senaryo:** Kurulum → **Nasıl kullanılır:** Önce `owly doctor` çalıştır; kartın ve kanalın desteklenip desteklenmediğini gör. Arch/Omarchy'de `yay -S owly` veya Omdrop; Debian/Ubuntu'da .deb.
- **Senaryo:** iPhone görmüyor → **Nasıl kullanılır:** Erişim noktasının kanal 6/44/149 olduğundan emin ol; `awdl0` için TCP 8771'i aç; iPhone'u yeniden başlat; dosyayı iPhone'dan bu bilgisayara göndermeyi dene.
- **Senaryo:** Wi-Fi kesilmesin → **Nasıl kullanılır:** Shared modu kullan (kart destekliyorsa); exclusive modda transfer bitince `owlyd`'nin kartı geri verdiğini doğrula.
- **Senaryo:** Kendi uygulamana gömme → **Nasıl kullanılır:** `owly-awdl`/`owly-airdrop` crate'lerini kullan; `Air` veya `Backend` trait'ini uygula; root gerektiren kısmı ayrı tut.
- **Senaryo:** Güvenlik → **Nasıl kullanılır:** `owlyd`yi yalnızca gerektiğinde çalıştır, transfer sonrası durdur; güvenilmeyen ağlarda AirDrop alıcısını açık bırakma.

**Uygulama örneği.** Kendi iki cihazınız arasında aynı adlı fakat farklı içerikli küçük dosyalar gönderin. Alıcıda oluşan adı ve dosya boyutunu kaydedin. Keşifte görünmek, aktarımı kabul etmek ve dosyanın gerçekten kaydedilmesi ayrı aşamalardır. Sorunu bildirirken hangi aşamaya kadar ilerlediğinizi belirtin.

İlgili kaynak — [docs/conformance.md](https://github.com/t4t5/owly/blob/b611c3024924cf9fa20a048dfeaaafd3ce1e39c2/docs/conformance.md).

## Alternatifler
- **LocalSend** — platformlar arası, uygulama tabanlı paylaşım; AirDrop protokolü değil, iPhone'da uygulama ister.
- **KDE Connect / GSConnect** — Linux↔Android/iPhone; dosya transferi ve bildirim, AirDrop değil.
- **Snapdrop / PairDrop** — tarayıcı üzerinden eşler arası transfer; hesap gerekmez, büyük dosyalarda sınırlı.
- **Warpinator** — Linux mint ağı; Apple cihaz desteği yok.
- **Syncthing** — sürekli senkron; anlık AirDrop deneyimi değil.
- **USB / iCloud Drive** — en basit ve desteklenen yol; kablo/hesap gerektirir.

## Karar özeti
- ✅ **Kullan:** Linux masaüstün ve iPhone'un varsa; kartın desteklenen listede ise; AirDrop benzeri hızlı, hesapsız transfer istiyorsan; Omdrop/CLI ile bar entegrasyonu arıyorsan.
- ❌ **Kullanma:** Wi-Fi kartın listede değilse; kesintisiz Wi-Fi şartsa (exclusive mod); kurumsal/güvenlik hassas makinede root servisi istemiyorsan; Android/Windows/macOS desteği bekliyorsan; kararlı, garantili bir protokol uygulaması arıyorsan.
