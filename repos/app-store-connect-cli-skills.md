# app-store-connect-cli-skills — App Store Connect işlerini `asc` CLI ile ajanlara yaptıran beceri paketi

**Repo:** https://github.com/rorkai/app-store-connect-cli-skills · **Dil:** Python (GitHub ana dili beyanı; içerik ağırlıkla Agent Skills yönergeleri/Markdown) · **Lisans:** MIT

## Ne işe yarar?
Bu repo, Rorkai’nin `asc` komut satırı aracını kullanarak App Store Connect ve Apple Ads işlerini otomatikleştirmeye yönelik Agent Skills koleksiyonu. Build ve TestFlight, metadata/yerelleştirme, imzalama, analitik, ekran görüntüleri, incelemeye gönderim ve yayın süreçlerinde ajana komut kullanımını ve iş akışını tarif ediyor. Tek başına Apple API istemcisi değil: `asc` CLI, Apple geliştirici hesabı ve yetkili API anahtarı gerekir. Paket topluluk yapımıdır, Apple tarafından resmen desteklenmez.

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
- **Canlı (2026-12-03):** Yıldız: **1.165** · Fork: **69** · Açık issue/PR: **2** · Son push: 2026-12-03 · Son sürüm: yok
- Son commit: **26 Ekim 2026** · Yıldız: **1.106** · Açık issue: **0** · Son sürüm: **GitHub Release yok**
- Değerlendirme: **Aktif** — aynı gün güncellenmiş, 67 fork’lu ve kullanım alanı geniş. Yıldız/issue sayıları kalite veya güvenlik garantisi değildir.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Önce yalnızca okuma yapan komutlarla `asc auth status --validate` ve listeleme işlemlerini dene; gereken en düşük Apple rolünü ver.
- **Senaryo:** App Store’a sürüm gönderme → **Nasıl kullanılır:** Dry-run/plan çıktısını incele; app ID, sürüm ve build’i doğrula; gerçek gönderim için açık onay al.
- **Senaryo:** CI/CD → **Nasıl kullanılır:** API anahtarını secret store’da tut, `.p8` dosyasını repoya koyma ve ayrı CI anahtarı kullan.
- **Senaryo:** Yerel workflow dosyası → **Nasıl kullanılır:** `.asc/workflow.json` içindeki shell komutlarını kod gibi incele ve çalıştırmadan önce doğrula.
- **Senaryo:** Skill güncellemesi → **Nasıl kullanılır:** CLI ve skill sürümlerini birlikte sabitle; kritik işler öncesi test hesabında doğrula.

## Alternatifler
- **Fastlane** — Ruby tabanlı, olgun ve yaygın CI/CD lane’leri gerekiyorsa.
- **App Store Connect API’yi doğrudan kullanmak** — özel, dar kapsamlı entegrasyon ve tam kontrol gerekiyorsa.
- **`claude-code-aso-skill`** — mağaza metadata/anahtar kelime taslakları odaklıysen; bu repo ise gerçek App Store Connect operasyonlarını CLI ile yürütmeye daha yakın.

## Karar özeti
- ✅ **Kullan:** `asc` CLI kullanan iOS/macOS ekibinde TestFlight, metadata, imzalama ve yayın işlerini ajanlarla tekrarlanabilir hale getirmek istiyorsan; işlemleri önce dry-run ile gözden geçir.
- ❌ **Kullanma:** Apple hesap yetkilerini ajana vermek istemiyorsan, komut/plan incelemesi olmadan canlı değişiklik bekliyorsan veya yalnızca basit ASO metni üretmek istiyorsan.
