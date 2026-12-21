# Claude-Cage — Claude Code ve Claude Desktop'ı ağ ve parmak izi izolasyonlu yerel Debian VM'ine hapseden masaüstü çalışma tezgahı

**Repo:** https://github.com/Lee-xeo/Claude-Cage · **Dil:** Go · **Lisans:** MIT

## Ne işe yarar?
Claude Code ve Claude Desktop'ı ana bilgisayardan ayrı, hafif bir Debian 13 sanal makinesinde (Lima + gvisor-tap-vsock) çalıştırır; terminal, tarayıcı, code-server düzenleyici ve Claude Desktop'ı tek pencerede toplar. Ağ trafiğini kendi gömülü Mihomo çekirdeği ve kullanıcının proxy düğümü üzerinden geçirir; zaman dilimi/dil gibi parmak izi ayarlarını proxy IP'siyle eşitler. Amaç, Claude kullanırken hesap kısıtlaması ve ağ sızıntısı riskini azaltmak; ortam dışına çıkan her çağrı MCP eklentileriyle izin bildirimi ve onay altında yapılır.

## Kullanım alanları
- Claude Code'u ana makinedeki SSH anahtarları, oturum çerezleri ve kişisel dosyalardan ayrı bir VM'de koşturmak.
- Aynı çalışma tezgahında terminal + tarayıcı + düzenleyici ile proje geliştirmek; proje klasörünü bilinçli olarak paylaştırmak.
- Birden çok Claude Code aboneliğini yönetmek: kota takibi, yeni oturuma hesap atama, yetkiyle geçmiş oturumu sürdürme.
- Farklı çıkış IP'si ve parmak izi gereken senaryolarda Clash/Mihomo aboneliklerini içe alıp zincirleme proxy kurmak; kritik ağ kontrolü başarısızsa ortam çevrimdışı kalır.
- Telefondan (Android/iPhone) masaüstündeki oturumu sürdürmek, araç onaylarını vermek veya uzaktaki tarayıcıyı kullanmak.
- Ortamı SSH ile kendi Linux VPS'ine kurup veriyi ve görevleri sunucuda bırakmak; Tailscale ile özel ağdaki cihazlara bağlanmak.
- MCP tabanlı eklentilerle (masaüstü klavye/fare, Office belgeleri, Blender, komut satırı) Claude'a sınırlı ama denetimli biçimde ana makine yeteneği vermek.

## Avantajlar
- Kurulumu kolay: macOS/Windows/Linux için hazır paketler var; kullanıcının Go, Node.js, Docker ya da Clash kurması gerekmiyor; paket çalışma tezgahını ve proxy çekirdeğini içeriyor.
- Güvenlik yaklaşımı sağlam: "hata olduğunda kapalı kal" (fail-closed) ağ modeli, doğrudan bağlantıya geri dönüş yok; kritik kontroller geçilirse veya kanıt eksikse dış ağ duraklıyor.
- Üç platformda da aynı Debian 13 ortamı; Linux çekirdeğinde ek KVM gerektirmiyor.
- Geniş kapsam: terminal, tarayıcı, code-server, noVNC uzak masaüstü, Claude Desktop, mobil bağlantı, SSH/VPS dağıtımı, MCP eklenti marketi (cage-plugins ayrı repo).
- Şeffaf sınırlar: README; paylaşılan proje klasörünün doğrudan değiştirileceğini, aynı yapılandırmadaki projelerin ortamı paylaştığını ve ağ kontrolünün platform kısıtını garanti etmediğini açıkça yazıyor.
- Hızlı ve canlı geliştirme: kuruluşundan ~7 hafta sonra v0.2.7; neredeyse günlük commit, iki günde bir sürüm/aday sürüm.

## Dezavantajlar
- Proxy zorunlu: Cage proxy hizmeti veya Claude hesabı sağlamıyor; düzgün bir upstream düğüm kullanıcının sorumluluğunda. Clash/Mihomo/sing-box'ın ana makinedeki `127.0.0.1:7890` adresi upstream olamaz.
- Olgunlaşmamışlık: sürüm 0.2.x; açık issue'lar arasında Windows'ta Firefox ESR ile Google girişinde "güvenli olmayan tarayıcı" uyarısı, Linux'ta claude.ai girişinde tekrarlanan Turnstile (600010), Windows'ta Win+Space sonrası bozulan Backspace ve macOS'ta panodan görsel yapıştırma hatası var.
- Dürüst sınır uyarısı: izolasyon tam bir güvenlik denetimi değil; ağ kontrolleri hesap kısıtlamasını engellemeyi garanti etmiyor. README "yasal risk" yerine açıkça "platform kısıtları" diyor.
- Proje izolasyonu yok: aynı Cage yapılandırmasındaki tüm projeler aynı VM'i, araçları, hesapları ve dosya sistemi paylaşır; bir projedeki ajan diğerinin dosyalarına erişebilir.
- Güncelleme sürtünmesi: macOS ve imzalı Windows sürümleri proxy üzerinden güncellenebilirken, imzasız Windows önizleme ve Linux yalnızca elle güncellenir; güncellemeden önce görevleri durdurmak gerekir.
- Linux dağıtımında ek kurulum adımları ve Intel Mac'lerde ayrı doğrulama akışı var; hızlı hareket eden bir proje olduğundan kırıcı değişiklik riski yüksek.

## Repo sağlığı
- Yıldız: **12.192** · Fork: **1.413** · Açık issue: **221** (9 açık PR) · Son commit: **2026-12-21** · Son sürüm: **v0.2.7** (2026-12-19) · Ön sürüm: v0.2.8-rc (2026-12-20) · Oluşturma: 2026-10-31 · Arşivde değil · MIT lisansı; gömülü Mihomo GPL-3.0
- Değerlendirme: **aktif** — kurulduğundan 7 haftada 12 binden fazla yıldız; commit'ler ve sürümler birkaç günlük aralıklarla sürüyor, issue yükü hızlı büyüyor.

## Best practices
- **Riskli hesapla ilk deneme:** Önce hassas olmayan bir proje klasörü ve yeni bir Claude hesabıyla dene; Cage'in içindeki ağ ve izolasyon kontrol panelinde tüm kritik kontrollerin "geçti" göründüğünü doğrula. Dış ağın gerçekten proxy IP'sinden çıktığını kontrol ilkesiyle karşılaştır.
- **Proxy zincirini önceden hazırla:** Clash/Mihomo YAML aboneliğini veya yerel yapılandırmayı içe al, düğüm seç, gerekirse önce aktarma sonra çıkış düğümü ekle. Ana makinedeki `127.0.0.1:7890` adresini upstream olarak kullanma; Cage bunu kabul etmiyor.
- **Paylaşılan klasörü bilinçli seç:** Projelerdeki değişiklikler ana makinedeki dosyaları doğrudan etkiler; Git kullan ve her proje için ayrı Cage yapılandırması/ortamı aç. SSH anahtarları, tarayıcı profili ve Claude oturum çerezleri içeri aktarılmaz; bunların bilinçli olarak taşınması gerekir.
- **Eklentilerde en az yetki:** Host eklentileri izin beyanı ve onay penceresiyle gelir; yalnız ihtiyaç duyduğun eklentiyi kur, "her zaman izin ver" seçeneğini ve MCP araç izinlerini bilinçli seç.
- **Güncelleme öncesi durdur ve yedek al:** Kalıcı diskteki çalışma ve oturum verileri sanal disktedir; güncellemeden önce görevleri kaydet ve varsa çalışan ajanları durdur. Linux'ta güncellemenin elle kurulum gerektirdiğini unutma.

## Alternatifler
- **agent-vm (sylvinus)** — Cage'in çıkış yaptığı daha yalın taban; yalnız Claude Code + temel dosya izolasyonu yeterliyse ve ağ/parmak izi yönetimi istemiyorsan.
- **zbateson/claude-cage** — dosya sistemi izolasyonu, git filtresi ve iptables tabanlı izin listesi/engel listesi yeterliyse (sudo gerektirmez, daha hafif).
- **jcdentonintheflesh/claude-cage** — Docker tabanlı, tek klasöre kilitleyen basit sandbox istiyorsan.
- **Düz Lima / Docker + devcontainer** — zaten bu altyapıyı biliyor, ağ, parmak izi ve mobil yönetimi kendin kurmak istiyorsan.
- **Anthropic'in resmi sandbox/izin mekanizmaları** — platform kısıtlamasız, resmî destekli ve basit bir sınır yeterliyse; Cage'in proxy ve hesap yönetimi katmanına ihtiyacın yoksa.

## Karar özeti
- ✅ **Kullan:** Claude Code/Desktop'u ana makineden ağır biçimde ayırmak, farklı çıkış IP'si ve parmak izi kullanmak, birden çok Claude aboneliğini tek yerden yönetmek veya telefondan oturumu sürdürmek istiyorsan; hazır proxy düğümün varsa ve 0.2.x sürümlerinin kırılganlığını göze alıyorsan.
- ❌ **Kullanma:** Proxy/hesap yönetimi istemiyor, yalnızca basit dosya sandbox'ı arıyorsan; üretim ortamında kararlı, API'si oturmuş ve düşük issue yükü olan bir araç şartsa; her projeyi ayrı güvenlik sınırıyla izole etmeyi zorunlu tutuyorsan (aynı yapılandırmada projeler aynı VM'i paylaşır).
