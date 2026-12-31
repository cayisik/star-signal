# Harp — Claude Code ve Codex oturumlarını tek kenar çubuğunda izleyen macOS terminali

**Repo:** https://github.com/dominikmartn/harp · **Dil:** Rust · **Lisans:** AGPL-3.0 (README’ye göre `warpui` ve `warpui_core` crate’leri MIT)

## Ne işe yarar?
Harp, açık kaynak Warp terminalinin gayriresmî bir fork’udur. Sekme çubuğunu, birden fazla Claude Code ve Codex oturumunun çalışıyor, sizden yanıt bekliyor veya tamamlanmış durumlarını gösteren kenar çubuğuyla değiştirir; tmux grupları ve kullanım limiti göstergeleri gibi ekler sunar. Upstream Warp’ın AI ve bulut özellikleri aynen kalır; README’ye göre Harp kendi sunucularını eklemez ve Warp oturum açmanın test edilmediğini belirtir.

**Kurulum notu.** [Cargo.toml](https://github.com/dominikmartn/harp/blob/31eed50bae059afca03c0d4989c38af99c667ff1/Cargo.toml) içinde tanımlanan çalışma koşullarına bakın. Bağımlılık bildiriminde `ai`, `ai_types`, `app-installation-detection`, `asset_cache` ve `asset_macro` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/dominikmartn/harp/tree/31eed50bae059afca03c0d4989c38af99c667ff1) GitHub tarafından listelenen 6497 dosyanın 27 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `app/` (3187), `crates/` (2367) ve `specs/` (521). `app/` altında en sık görülen uzantıların dağılımı 2330 `.rs`, 454 `.svg` ve 134 `.png`. Test adlandırmasına uyan 1065 kaynak dosyası arasında [script/test_factory_files_skill.py](https://github.com/dominikmartn/harp/blob/31eed50bae059afca03c0d4989c38af99c667ff1/script/test_factory_files_skill.py) ve [app/src/lib_tests.rs](https://github.com/dominikmartn/harp/blob/31eed50bae059afca03c0d4989c38af99c667ff1/app/src/lib_tests.rs) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 21 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/dominikmartn/harp/blob/31eed50bae059afca03c0d4989c38af99c667ff1/.github/workflows/ci.yml) ve [.github/workflows/repo-sync.yml](https://github.com/dominikmartn/harp/blob/31eed50bae059afca03c0d4989c38af99c667ff1/.github/workflows/repo-sync.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Aynı anda birden fazla Claude Code/Codex oturumunu takip etmek
- Uzun süren veya arka planda çalışan ajanları gruplandırmak
- tmux oturumlarını Harp kenar çubuğuyla eşleştirmek
- Claude ve Codex kullanım limitlerini arayüzde görmek
- Var olan Warp tabanlı terminal deneyimini ajan oturumlarına göre düzenlemek

## Avantajlar
- Ajanların durumunu ve kullanıcı müdahalesi gerekip gerekmediğini tek bakışta gösterir
- tmux entegrasyonu ile grupları ve sıralamayı oturumlar arasında koruyabilir
- macOS için hazır DMG yayımlıyor; ayrıca kaynak koddan derleme yönergeleri var
- Sürüm notlarına göre güncelleme paketini indirip imza ekibini doğruluyor
- Üst projeden gelen geniş terminal özelliklerini korumayı hedefliyor

## Dezavantajlar
- Yalnızca macOS’u hedefliyor; Linux/Windows kullanımı belgelenmiyor
- Çok genç bir fork (20 Ekim 2026’da oluşturulmuş) ve Warp’a yakın upstream değişikliklerine bağımlı; bakım ve uyumluluk riski yüksek
- Gayriresmî; Warp tarafından yapılmıyor, desteklenmiyor veya onaylanmıyor. Warp oturum açma akışı test edilmemiş
- Ana kod AGPL-3.0; değiştirilmiş sürümü ağ üzerinden başkalarına sunarken kaynak paylaşımı yükümlülükleri doğabilir. Dağıtım öncesi lisansı inceleyin
- İndirilen uygulamanın davranışına güvenmeden önce kaynak, imza ve ağ özellikleri değerlendirilmelidir; Harp’ın kendi sunucusu olmaması, upstream Warp hizmetlerinin kullanılmadığı anlamına gelmiyor

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **732** · Fork: **45** · Açık issue/PR: **9** · Son commit: **2026-11-10** · Son sürüm: **v0.1.8** (2026-10-29) · Son push: 2026-11-10 · Arşiv: hayır
- Değerlendirme (2026-12-22): **bakımda** — son commit 10 Kasım 2026 (2026-11-10), son sürüm 29 Ekim 2026; 6 haftadır yeni commit/sürüm yok, 9 açık issue/PR duruyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/dominikmartn/harp/commits/31eed50bae059afca03c0d4989c38af99c667ff1/) 2026-10-15 ile 2026-11-10 arasındaki 9 ayrı güne dağılıyor. Bunların 1 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-11-10 · 163bd65](https://github.com/dominikmartn/harp/commit/163bd652acac300662db3ba505197a381d048af2) — 1 dosyada 8 satır eklenmiş, 0 satır silinmiş. Değişen dosyalar — `README.md`.

- [2026-10-29 · 54c5286](https://github.com/dominikmartn/harp/commit/54c5286078484ab38304bf8be1052f9c60f26a90) — 9 dosyada 74 satır eklenmiş, 9 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `app/src/terminal/cli_agent_sessions/mod_tests.rs` ve `script/release_status_check`.

- [2026-10-29 · 38bef05](https://github.com/dominikmartn/harp/commit/38bef052ad58cb95cd64e666b62412d50976b767) — 31 dosyada 1369 satır eklenmiş, 15 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `script/release_status_check` ve `app/src/terminal/cli_agent_sessions/mod_tests.rs`.

## Best practices
- **Senaryo:** macOS’ta Claude Code ve Codex’i paralel çalıştırma → **Nasıl kullanılır:** Önce ayrı bir test ortamında kur; “needs you” ve tamamlandı durumlarını gerçek görevlerle doğrula.
- **Senaryo:** Ajanları tmux ile uzaktan yönetme → **Nasıl kullanılır:** Tmux entegrasyonunu başlangıçta kapalı tut; kullanacağın `@warp_*` seçeneklerini ve grup/sıra senkronizasyonunu test ederek aç.
- **Senaryo:** Günlük Warp kullanan ekip → **Nasıl kullanılır:** Harp’ın ayrı uygulama kimliği/ayar klasörü olduğunu ve upstream bulut özelliklerinin sürdüğünü hesaba kat; Harp girişini test edilmemiş kabul et.
- **Senaryo:** Fork’u değiştirme veya dağıtma → **Nasıl kullanılır:** AGPL-3.0 ve MIT istisnalarını doğrula; ağ üzerinden sunulan değiştirilmiş sürümde kaynak sunma yükümlülüklerini hukuk/uyum ekibiyle incele.

**Uygulama örneği.** Bir Claude Code oturumu yanıt beklerken Codex tarafında kısa bir işi tamamlayın. Kenar çubuğundaki işaretin hangi olayı temsil ettiğini ve tıklamanın hangi kabuğa döndüğünü doğrulayın. Kullanım halkasını yorumlarken sağlayıcının hesap ekranındaki zaman aralığıyla eşleştirin. Farklı yenilenme saatleri benzer görünen iki yüzdeyi yanıltıcı kılabilir.

İlgili kaynak — [FAQ.md](https://github.com/dominikmartn/harp/blob/31eed50bae059afca03c0d4989c38af99c667ff1/FAQ.md).

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/dominikmartn/harp/blob/31eed50bae059afca03c0d4989c38af99c667ff1/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CONTRIBUTING.md](https://github.com/dominikmartn/harp/blob/31eed50bae059afca03c0d4989c38af99c667ff1/CONTRIBUTING.md), [FAQ.md](https://github.com/dominikmartn/harp/blob/31eed50bae059afca03c0d4989c38af99c667ff1/FAQ.md) ve [SECURITY.md](https://github.com/dominikmartn/harp/blob/31eed50bae059afca03c0d4989c38af99c667ff1/SECURITY.md).

## Alternatifler

- **[cmux](https://star-signal.winternai.workers.dev/repos/cmux/)** — AI kodlama ajanları için Ghostty tabanlı macOS terminali.
- **[omux](https://star-signal.winternai.workers.dev/repos/omux/)** — Mac'te Claude Code ve Codex oturumlarını filo halinde yöneten yerel terminal.
- **[herdr](https://star-signal.winternai.workers.dev/repos/herdr/)** — kodlama ajanlarının içinde yaşadığı terminal çalışma ortamı.

## Karar özeti
- ✅ **Kullan:** macOS’ta birden fazla Claude Code/Codex oturumunu tek görünümde yönetmek isteyen ve erken aşamadaki gayriresmî fork risklerini kabul eden kullanıcılar.
- ❌ **Kullanma:** Resmî Warp desteği, Linux/Windows uyumluluğu, kanıtlanmış kararlılık veya izin/uyum incelemesi olmadan dağıtım şartsa.
