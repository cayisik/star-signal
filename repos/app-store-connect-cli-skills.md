# app-store-connect-cli-skills — App Store Connect işlerini `asc` CLI ile ajanlara yaptıran beceri paketi

**Repo:** https://github.com/rorkai/app-store-connect-cli-skills · **Dil:** Python (GitHub ana dili beyanı; içerik ağırlıkla Agent Skills yönergeleri/Markdown) · **Lisans:** MIT

## Ne işe yarar?
Bu repo, Rorkai’nin `asc` komut satırı aracını kullanarak App Store Connect ve Apple Ads işlerini otomatikleştirmeye yönelik Agent Skills koleksiyonu. Build ve TestFlight, metadata/yerelleştirme, imzalama, analitik, ekran görüntüleri, incelemeye gönderim ve yayın süreçlerinde ajana komut kullanımını ve iş akışını tarif ediyor. Tek başına Apple API istemcisi değil: `asc` CLI, Apple geliştirici hesabı ve yetkili API anahtarı gerekir. Paket topluluk yapımıdır, Apple tarafından resmen desteklenmez.

**Depo yapısı.** [İncelenen sürümde](https://github.com/rorkai/app-store-connect-cli-skills/tree/da95dd9813fc8f8b8f26d6f65a3213c6b3d7d68b) GitHub tarafından listelenen 47 dosyanın 3 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `skills/` (36), `.claude-plugin/` (2) ve `scripts/` (2). `skills/` altında en sık görülen uzantıların dağılımı 36 `.md`. Test adlandırmasına uyan 1 kaynak dosyası arasında [tests/test_validate_plugin_packaging.py](https://github.com/rorkai/app-store-connect-cli-skills/blob/da95dd9813fc8f8b8f26d6f65a3213c6b3d7d68b/tests/test_validate_plugin_packaging.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 1 iş akışı tanımı var. [.github/workflows/validate-plugin-packaging.yml](https://github.com/rorkai/app-store-connect-cli-skills/blob/da95dd9813fc8f8b8f26d6f65a3213c6b3d7d68b/.github/workflows/validate-plugin-packaging.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Xcode build’lerini yükleme ve TestFlight dağıtımı hazırlama
- App Store metadata’sını çekme, düzenleme ve yerelleştirme
- İmzalama varlıkları ve provisioning profile yönetimi
- Gönderim engellerini teşhis etme ve yayın akışını yürütme
- Ekran görüntüsü, crash/feedback ve Analytics raporlarıyla çalışma
- Apple Ads kampanyaları ve App Store iş akışlarını CLI ile otomatikleştirme

## Avantajlar
- Birçok dar görev için ayrı skill; ajan doğru `asc` komutlarını ve parametreleri bulabiliyor
- Kurulum seçenekleri `asc install-skills`, Agent Skills yükleyicisi ve Claude Code plugin’i içeriyor; Codex için de kurulum yolu belgelenmiş
- Birçok işlemde önce plan/dry-run ve açık onay yaklaşımı tarif ediliyor
- `asc` JSON çıktısı, pagination ve workflow yönlendirmeleri otomasyona uygun
- MIT lisansı ve canlı, düzenli güncellenen repo; 26 Ekim 2026’da son commit yapılmış

## Dezavantajlar
- Skill talimatları doğru ve güvenli çalışmayı garanti etmez; kullanılan ajan, CLI sürümü ve Apple API davranışına bağlıdır
- Yayınlama, imzalama, metadata ve Ads becerileri gerçek hesapta değişiklik yapabilir. Yanlış komutun etkisi prod uygulamaya veya harcamaya uzanabilir
- `asc` kurulumu, Apple API anahtarı/özel anahtar ve uygun hesap rolü gerekir; ilk kurulum ve yetki yönetimi ek iştir
- `asc` CLI de ayrıca güncellendiğinden beceri yönergeleriyle sürüm uyumsuzluğu oluşabilir
- Geniş kapsamlı paket; yalnızca ASO metni hazırlamak isteyen kullanıcı için gereğinden fazla araç ve yetki isteyebilir
- Repo README’si açıkça topluluk yapımı ve Apple’dan bağımsız olduğunu belirtiyor; resmi Apple desteği yok

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **1.199** · Fork: **74** · Açık issue/PR: **1** · Son commit: **2026-12-18** · Son sürüm: **yok** · Son push: 2026-12-18 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit ve son push 18 Aralık 2026 (2026-12-18), 1.199 yıldız ve 74 fork ile son güncelleme Ekim sonundan bu yana tazelenmiş; sürüm etiketi yok.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/rorkai/app-store-connect-cli-skills/commits/da95dd9813fc8f8b8f26d6f65a3213c6b3d7d68b/) 2026-11-30 ile 2026-12-28 arasındaki 10 ayrı güne dağılıyor. Bunların 12 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-28 · c19ff99](https://github.com/rorkai/app-store-connect-cli-skills/commit/c19ff997046162c0b1301c0cb4e25b5c1f32e39a) — 1 dosyada 2 satır eklenmiş, 2 satır silinmiş. Değişen dosyalar — `skills/asc-aso-audit/SKILL.md`.

- [2026-12-28 · 6dbb0b6](https://github.com/rorkai/app-store-connect-cli-skills/commit/6dbb0b6f40374f87224efa6e8215f546f4aae968) — 1 dosyada 1 satır eklenmiş, 1 satır silinmiş. Değişen dosyalar — `skills/asc-aso-audit/SKILL.md`.

- [2026-12-28 · 90bfa07](https://github.com/rorkai/app-store-connect-cli-skills/commit/90bfa077ddf95aee18d40951c3ccc02d1a671b3e) — 2 dosyada 7 satır eklenmiş, 7 satır silinmiş. Değişen dosyalar — `skills/asc-aso-audit/SKILL.md` ve `skills/asc-aso-audit/references/aso_rules.md`.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Önce yalnızca okuma yapan komutlarla `asc auth status --validate` ve listeleme işlemlerini dene; gereken en düşük Apple rolünü ver.
- **Senaryo:** App Store’a sürüm gönderme → **Nasıl kullanılır:** Dry-run/plan çıktısını incele; app ID, sürüm ve build’i doğrula; gerçek gönderim için açık onay al.
- **Senaryo:** CI/CD → **Nasıl kullanılır:** API anahtarını secret store’da tut, `.p8` dosyasını repoya koyma ve ayrı CI anahtarı kullan.
- **Senaryo:** Yerel workflow dosyası → **Nasıl kullanılır:** `.asc/workflow.json` içindeki shell komutlarını kod gibi incele ve çalıştırmadan önce doğrula.
- **Senaryo:** Skill güncellemesi → **Nasıl kullanılır:** CLI ve skill sürümlerini birlikte sabitle; kritik işler öncesi test hesabında doğrula.

**Uygulama örneği.** Bir uygulamanın iki yerelleştirmesini salt okunur listeleyin. Paket kimliği, sürüm ve mağaza dili birlikte doğruysa değişiklik taslağı hazırlayın. Aynı uygulamanın test ve üretim kayıtlarını görünen ada bakarak ayırmak kolayca yanlış hedef seçimine yol açabilir.

İlgili kaynak — [scripts/validate-plugin-packaging.py](https://github.com/rorkai/app-store-connect-cli-skills/blob/da95dd9813fc8f8b8f26d6f65a3213c6b3d7d68b/scripts/validate-plugin-packaging.py).

## Alternatifler
- **Fastlane** — Ruby tabanlı, olgun ve yaygın CI/CD lane’leri gerekiyorsa.
- **App Store Connect API’yi doğrudan kullanmak** — özel, dar kapsamlı entegrasyon ve tam kontrol gerekiyorsa.
- **`claude-code-aso-skill`** — mağaza metadata/anahtar kelime taslakları odaklıysen; bu repo ise gerçek App Store Connect operasyonlarını CLI ile yürütmeye daha yakın.

## Karar özeti
- ✅ **Kullan:** `asc` CLI kullanan iOS/macOS ekibinde TestFlight, metadata, imzalama ve yayın işlerini ajanlarla tekrarlanabilir hale getirmek istiyorsan; işlemleri önce dry-run ile gözden geçir.
- ❌ **Kullanma:** Apple hesap yetkilerini ajana vermek istemiyorsan, komut/plan incelemesi olmadan canlı değişiklik bekliyorsan veya yalnızca basit ASO metni üretmek istiyorsan.
