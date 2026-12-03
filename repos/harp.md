# Harp — Claude Code ve Codex oturumlarını tek kenar çubuğunda izleyen macOS terminali

**Repo:** https://github.com/dominikmartn/harp · **Dil:** Rust · **Lisans:** AGPL-3.0 (README’ye göre `warpui` ve `warpui_core` crate’leri MIT)

## Ne işe yarar?
Harp, açık kaynak Warp terminalinin gayriresmî bir fork’udur. Sekme çubuğunu, birden fazla Claude Code ve Codex oturumunun çalışıyor, sizden yanıt bekliyor veya tamamlanmış durumlarını gösteren kenar çubuğuyla değiştirir; tmux grupları ve kullanım limiti göstergeleri gibi ekler sunar. Upstream Warp’ın AI ve bulut özellikleri aynen kalır; README’ye göre Harp kendi sunucularını eklemez ve Warp oturum açmanın test edilmediğini belirtir.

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
- **Canlı (2026-12-03):** Yıldız: **726** · Fork: **45** · Açık issue/PR: **9** · Son push: 2026-11-10 · Son sürüm: **v0.1.8** (2026-10-29)
- Son commit: 21 Ekim 2026 · Yıldız: 589 · Açık issue: 8 · Son sürüm: v0.1.3 (21 Ekim 2026)
- Değerlendirme: **Aktif, fakat erken aşamada** — yeni oluşturulmuş repo ve hızlı değişim işaretleri var; kararlılık ve uzun dönemli destek henüz kanıtlanmış değil. Veriler 23 Ekim 2026’da GitHub API’den alındı.

## Best practices
- **Senaryo:** macOS’ta Claude Code ve Codex’i paralel çalıştırma → **Nasıl kullanılır:** Önce ayrı bir test ortamında kur; “needs you” ve tamamlandı durumlarını gerçek görevlerle doğrula.
- **Senaryo:** Ajanları tmux ile uzaktan yönetme → **Nasıl kullanılır:** Tmux entegrasyonunu başlangıçta kapalı tut; kullanacağın `@warp_*` seçeneklerini ve grup/sıra senkronizasyonunu test ederek aç.
- **Senaryo:** Günlük Warp kullanan ekip → **Nasıl kullanılır:** Harp’ın ayrı uygulama kimliği/ayar klasörü olduğunu ve upstream bulut özelliklerinin sürdüğünü hesaba kat; Harp girişini test edilmemiş kabul et.
- **Senaryo:** Fork’u değiştirme veya dağıtma → **Nasıl kullanılır:** AGPL-3.0 ve MIT istisnalarını doğrula; ağ üzerinden sunulan değiştirilmiş sürümde kaynak sunma yükümlülüklerini hukuk/uyum ekibiyle incele.

## Alternatifler
- Warp — resmi ve üretici tarafından desteklenen Warp deneyimi öncelikliyse.
- Ghostty veya iTerm2 + tmux — ajan farkındalığı yerine olgun terminal, oturum çoğullama ve upstream Warp bulut özelliklerinden bağımsızlık isteniyorsa; ajan durumlarını ayrıca yönetmek gerekir.
- Zellij veya tmux — platformlar arası/uzak oturum çoğullama önemliyse; Harp’taki özel ajan kenar çubuğunun yerini doğrudan tutmaz.

## Karar özeti
- ✅ **Kullan:** macOS’ta birden fazla Claude Code/Codex oturumunu tek görünümde yönetmek isteyen ve erken aşamadaki gayriresmî fork risklerini kabul eden kullanıcılar.
- ❌ **Kullanma:** Resmî Warp desteği, Linux/Windows uyumluluğu, kanıtlanmış kararlılık veya izin/uyum incelemesi olmadan dağıtım şartsa.
