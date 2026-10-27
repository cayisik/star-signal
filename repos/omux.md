# omux — macOS’ta Claude Code oturumlarını yan yana yöneten yerel terminal

**Repo:** https://github.com/onurozcan/omux · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
omux, Claude Code oturumlarını proje ve oturumlar halinde tek bir macOS SwiftUI uygulamasında düzenler. Her oturum kendi konuşmasını koruyabilir; yan panel durumları gösterir, dosya paneli Markdown/kod ve Quick Look’un açabildiği dosyaları önizler. Claude Code yüklü değilse de normal shell oturumları açılabiliyor. Bu, genel amaçlı çoklu ajan orkestratörü değil; Claude Code odaklı yerel terminal arayüzü.

## Kullanım alanları
- Birkaç Claude Code oturumunu farklı proje klasörlerinde paralel yürütmek
- Uygulamayı kapatıp açtıktan sonra önceki Claude konuşmasına devam etmek
- Oturumun çalışıyor/bekliyor/bitti durumunu ve kullanıcı müdahalesi isteyen işleri izlemek
- Terminalde anılan dosyaları hızlıca önizlemek
- Finder, Dock veya `open -a omux <folder>` yoluyla proje klasörünü açmak

## Avantajlar
- SwiftUI ve SwiftTerm ile yerel macOS arayüzü; oturum, proje ve dosya görünümü tek yerde
- Claude konuşmalarını tekrar açıp sürdürme ve son konuşmaları listeleme desteği
- macOS Dock rozetiyle kullanıcıyı bekleyen oturumları görme
- Telemetri olmadığını belirtiyor; kullanım verisi için yaptığı tek ağ isteğini ve yerel dosyaları README’de açıklıyor
- MIT lisansı, küçük kod tabanı; normal shell oturumları Claude Code olmadan da kullanılabiliyor

## Dezavantajlar
- **Çok yeni:** Repo **27 Ekim 2026**’da oluşturulmuş; henüz release yok. Yıldız/issue sayıları ve bugünkü commit, uzun dönem bakım veya kararlılık hakkında kanıt sağlamıyor
- macOS 14+, Swift 5.9+ ve Xcode 15/Command Line Tools gerekiyor; Windows/Linux desteği yok
- Claude Code’a özgü konuşma devamı, canlı durum ve kullanım kotası gibi özellikler Claude ortamına bağlı
- Kota göstergesi için macOS Keychain’den Claude Code kimlik bilgisini okuyup Anthropic’in belgelenmemiş `/api/oauth/usage` uç noktasına istek gönderiyor; README’ye göre token diske yazılmıyor/loglanmıyor, ancak endpoint değişebilir
- **Build komutuna dikkat:** `./build.sh` yalnızca uygulamayı derlemiyor; `/Applications/omux.app` yolundaki mevcut uygulamayı silip yenisini kopyalıyor ve Finder kaydını güncelliyor
- Repo ağacında test dosyaları/CI iş akışı görünmüyor; davranış ve güncelleme güvenilirliği henüz bağımsız doğrulanmış değil

## Repo sağlığı
- Son commit: **27 Ekim 2026** · Yıldız: **7** · Açık issue: **0** · Son sürüm: **Yok**
- Değerlendirme: **İlk gününde/erken prototip aşamasında.** Repo bugün açılmış ve bugün commit almış; az issue, henüz kullanıcı geri bildirimi bulunmadığı anlamına gelebilir.

## Best practices
- **İlk deneme:** macOS 14+ üzerinde ayrı bir test projesiyle başla; Claude oturum devamını ve shell oturumlarını ayrı ayrı kontrol et.
- **Build:** `./build.sh` çalıştırmadan önce `/Applications/omux.app` içindeki mevcut uygulamanın üzerine yazılacağını hesaba kat; kendi build çıktısını test etmek için script’i bu davranışı bilerek incelemeden kullanma.
- **Gizlilik:** Kota göstergesini kullanırken Keychain erişimi ve ağ isteğinin ne yaptığını göz önünde bulundur; kota özelliğini kapatmanın mümkün olup olmadığını ayarlardan doğrula.
- **Gerçek iş akışı:** Kritik konuşmaları yalnızca uygulamanın yeniden açılmasına güvenerek bırakma; Claude Code oturumunu ve repo durumunu ayrıca kontrol et.
- **Ekip kullanımı:** Üretime/ekibe almadan önce imzalama, güncelleme, test ve release süreçlerini incele; release etiketi oluşana ve kendi denemelerin geçene kadar prototip gibi değerlendir.

## Alternatifler
- **cmux** — macOS’ta birden fazla terminal/ajan sekmesini ve durumunu yönetmek, Claude Code dışı komutlarla çalışmak için.
- **Ghostty, iTerm2 veya Terminal.app + tmux** — daha olgun, genel amaçlı terminal ve oturum yönetimi istiyorsan.
- **Claude Code’un kendi oturum/terminal akışı** — ayrı bir macOS uygulaması kurmadan temel kullanım için.

## Karar özeti
- ✅ **Kullan:** macOS’ta Claude Code oturumlarını görsel olarak düzenlemek ve erken sürümü denemek istiyorsan.
- ❌ **Kullanma:** Windows/Linux desteği, kanıtlanmış release/upgrade süreci, ekip ölçeğinde kararlılık veya çoklu ajan orkestrasyonu gerekiyorsa.
