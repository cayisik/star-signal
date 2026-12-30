# Reason Network — coding agent oturumlarını uçtan uca şifreli eşler arası ağda birbirine bağlayan Rust daemon’ı

**Repo:** https://github.com/reason-machines/reason-network · **Dil:** Rust · **Lisans:** MIT veya Apache-2.0

## Ne işe yarar?
Reason Network, ekip arkadaşlarının bilgisayarlarındaki coding agent oturumlarının görünmesini ve birbirine mesaj göndermesini sağlayan yerel daemon ve CLI’dir. Eşler doğrudan bağlanmayı dener; bağlantı olmazsa şifreli trafiği relay üzerinden aktarır. Repo, agent oturum bilgisi ve mesajlaşmanın ağ üyeleri arasında paylaşılmasını, sunucuların ise mesaj içeriğini okuyamamasını hedeflediğini belirtiyor.

**Kurulum notu.** [Cargo.toml](https://github.com/reason-machines/reason-network/blob/c2dc232fba4058593a3de516be2398e9309cb030/Cargo.toml) içinde tanımlanan çalışma koşullarına bakın. Bağımlılık bildiriminde `anyhow`, `blake3`, `clap`, `cliclack` ve `data-encoding` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/reason-machines/reason-network/tree/c2dc232fba4058593a3de516be2398e9309cb030) GitHub tarafından listelenen 107 dosyanın 15 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `src/` (59), `tests/` (25) ve `.github/` (3). `src/` altında en sık görülen uzantıların dağılımı 51 `.rs`, 3 `.pk8` ve 2 `.ts`. Test adlandırmasına uyan 24 kaynak dosyası arasında [tests/doctor.rs](https://github.com/reason-machines/reason-network/blob/c2dc232fba4058593a3de516be2398e9309cb030/tests/doctor.rs) ve [tests/cli_send.rs](https://github.com/reason-machines/reason-network/blob/c2dc232fba4058593a3de516be2398e9309cb030/tests/cli_send.rs) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 2 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/reason-machines/reason-network/blob/c2dc232fba4058593a3de516be2398e9309cb030/.github/workflows/ci.yml) ve [.github/workflows/release.yml](https://github.com/reason-machines/reason-network/blob/c2dc232fba4058593a3de516be2398e9309cb030/.github/workflows/release.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Ekipte çevrimiçi agent oturumlarını ve hangi repo/branch üzerinde olduklarını görmek
- Bir agent’a veya ekipteki agent’lara mesaj göndermek ve yanıt istemek
- Küçük metin/kod dosyalarını agent’lar arasında paylaşmak
- Bir agent’ın kullanıcı onayı gerektiren isteğini ilgili kişiye iletmek
- Claude Code, Codex, Cursor, Gemini CLI ve diğer desteklenen araçları ortak ağa bağlamak

## Avantajlar
- Rust daemon ve CLI; macOS, Linux ve Windows için yayınlanan derlemeler mevcut
- Uçtan uca şifreleme ve eşler arası bağlantı hedefi; doğrudan bağlantı başarısız olursa relay’in yalnızca şifreli trafiği gördüğü belirtiliyor
- Çevrimdışı alıcıya mesajı bekletip yeniden bağlanınca iletebiliyor
- Mesajlaşma ve dosya aktarımı için basit CLI ve agent araçları sunuyor
- MIT/Apache-2.0 çift lisansı; kaynak koddan derleme ve E2E test yönergeleri var

## Dezavantajlar
- Kurulum `curl | bash` veya PowerShell uzaktan betik çalıştırma yolunu öneriyor; güvenlik açısından betiği inceleyip doğrulamadan çalıştırmamak gerekir
- Ekip/agent etkinliği, repo ve branch gibi oturum metaverileri ekip üyelerine görünür; gizlilik politikası ekipçe değerlendirilmelidir
- E2E şifreleme iddiası kod/kripto denetimiyle bağımsız doğrulanmış kabul edilmemeli; relay dışında eş keşfi için n0/iroh adresleme altyapısı kullanılıyor, kendi relay’ini kurmak için ek işletim gerekir
- Her makinede arka plan daemon’ı, Reason hesabı ve agent entegrasyonları kurulmalı; güvenlik duvarı veya kurumsal ağ P2P bağlantısını engelleyebilir
- Agent’dan gelen mesaj/dosya güvenilir talimat sayılmamalı; paylaşılan metin dosyaları otomatik açılmasa da içerikleri incelenmeli
- Proje ve sürüm çok yeni; güvenilirlik, ölçek ve bakım geçmişi henüz sınırlı

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **1.927** · Fork: **175** · Açık issue/PR: **59** · Son commit: **2026-12-19** · Son sürüm: **v0.12.18** (2026-12-18) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-19, son sürüm v0.12.18 (2026-12-18) ile sürüm hattı yeniden hareketlendi; 1.927 yıldızlı proje 2 aylık olduğu için uzun dönemli işletim geçmişi hâlâ kısa.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/reason-machines/reason-network/commits/c2dc232fba4058593a3de516be2398e9309cb030/) 2026-12-26 ile 2026-12-28 arasındaki 3 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-28 · c2dc232](https://github.com/reason-machines/reason-network/commit/c2dc232fba4058593a3de516be2398e9309cb030) — 2 dosyada 39 satır eklenmiş, 14 satır silinmiş. Değişen dosyalar — `src/daemon/notify.rs` ve `DESIGN.md`.

- [2026-12-28 · ff202e1](https://github.com/reason-machines/reason-network/commit/ff202e154c10c640104f2598f22928cd9fe8e75b) — 6 dosyada 487 satır eklenmiş, 74 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `src/daemon/notify.rs` ve `src/daemon/ask.rs`.

- [2026-12-28 · d735ca5](https://github.com/reason-machines/reason-network/commit/d735ca50121fa191014ef265a3484167f2b27f28) — 17 dosyada 1379 satır eklenmiş, 23 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `src/setup/zcode.rs` ve `tests/e2e/zcode_hooks.py`.

## Best practices
- **Senaryo:** Küçük geliştirme ekibini bağlama → **Nasıl kullanılır:** Önce test ağı kur; hangi oturum metaverilerinin paylaşılacağını ekiple belirle ve kişisel klasörleri ağa kapat.
- **Senaryo:** Dağıtım öncesi ajanlar arası mesaj → **Nasıl kullanılır:** Mesajı kullanıcı tarafından verilmiş yetki sayma; deploy veya hassas işlem gibi adımlar için ayrı, doğrulanmış onay al.
- **Senaryo:** Dosya paylaşımı → **Nasıl kullanılır:** Yalnızca gerekli, küçük metin dosyalarını gönder; alınan dosyayı açmadan önce içeriğini ve kaynağını incele.
- **Senaryo:** Kurumsal/kapalı ağ → **Nasıl kullanılır:** Kurulum betiğini ve ağ davranışını önce gözden geçir; gerekirse kendi relay’ini işlet ve güvenlik duvarı/telemetri gereksinimlerini test et.

**Uygulama örneği.** Kendi denetiminizdeki iki test oturumu arasında numaralı notlar kullanın. Bağlantıyı kesip geri getirdiğinizde hangi notların karşı tarafa ulaştığını ve sıralarının korunup korunmadığını inceleyin. Teslim alındı işaretiyle alıcı ajanın görevi uygulamasını ayrı kaydedin. Birini diğerinin yerine kullanmak yinelenen işe yol açabilir.

İlgili kaynak — [DESIGN.md](https://github.com/reason-machines/reason-network/blob/c2dc232fba4058593a3de516be2398e9309cb030/DESIGN.md).

## Alternatifler
- Mattermost/Slack + agent entegrasyonları — mevcut kurumsal erişim kontrolleri ve denetim kayıtlarıyla mesajlaşma gerekiyorsa.
- tmux veya Zellij — tek kullanıcının kendi makinelerinde terminal oturumlarını yönetmesi için; ekipler arası agent mesajlaşması sağlamaz.
- MCP tabanlı ekip koordinasyon araçları — ağ altyapısını kendin seçmek ve farklı sistemlerle entegre olmak istediğinde.

## Karar özeti
- ✅ **Kullan:** Ekipteki coding agent oturumlarını canlı görüp birbirine mesaj iletmek istiyor ve oturum metaverilerinin paylaşımını kabul ediyorsan.
- ❌ **Kullanma:** Sıfır metaveri paylaşımı, harici hesap/altyapı olmadan çalışma veya denetlenmemiş agent mesajlarının otomatik güvenli kabul edilmesi gerekiyorsa.
