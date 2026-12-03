# CCBaga — Claude kimliklerini, tarayıcı parmak izini ve bölge ayarlarını yöneten masaüstü araç seti (ToS riski yüksek)

**Repo:** https://github.com/liseami/CCBaga · **Dil:** Rust + Tauri (React arayüz) · **Lisans:** MIT

## Ne işe yarar?
İki uygulamadan oluşan bir macOS/Linux/Windows masaüstü araç seti. **CCBaga-A** yerel Claude kimliklerini arşivleyip değiştiriyor, sistem dilini/saat dilimini/bölgesini ayarlıyor, Claude Code CLI kurulumunu yönetiyor ve "gerçek ortam" kontrolleri yapıyor. **CCBaga-B**, ayrı bir Fingerprint Chromium profiliyle çalışıp tarayıcı parmak izini (seed, dil, saat dilimi) döndürüyor; ölçümler yerel oturumla ana uygulamaya dönüyor. Amaç, yurt dışında yaşayan/seyahat eden kullanıcının kendi Claude kimliklerini ve ortamını yönetmesi olarak açıklanıyor; proje, Anthropic ToS'unu ihlal eden kullanımı yasakladığını söylüyor.

## Kullanım alanları
- Kendi yerel Claude hesapları arasında geçiş yapmak (kimlik arşivleme/geri yükleme).
- Tarayıcı ortamını seçilen bölgeye göre (dil, saat dilimi, parmak izi) yeniden kurmak.
- Claude Code CLI'yi tespit edip kaldırmak/yeniden kurmak (npm/bun/Homebrew/WinGet).
- "Ölçüm–doğrulama" akışıyla tarayıcı ve makine ayarlarının gerçekten eşleştiğini kontrol etmek.
- Ağ çıkışını (IP/konum) ve sistem dilini karşılaştırmak.
- Ajan destekli ağ/VPS kurulumu için "Skill" paketi.

## Avantajlar
- **Native ve çok platformlu:** Tauri + Rust; macOS 12+ (Apple Silicon), Linux x86_64 (GTK3/WebKitGTK 4.1), Windows 10/11 x64; DEB/RPM/AppImage/NSIS/DMG paketleri.
- **İki uygulamalı ayrım:** kimlik yönetimi ile izole tarayıcı profili ayrılmış; değişiklik ve doğrulama ayrı adımlar.
- **Şeffaf veri sınırları:** kimlikler yerel; sırlar UI/log/komut satırına girmiyor; ağ kontrolünün ipwho.is/ipapi.co'ya gerçek istek attığı yazılı.
- **Aktif geliştirme:** 157 commit, 11 katkıcı, 48 birleşmiş PR, 4 sürüm; 36 bin indirme.
- **İki dilli arayüz ve dokümantasyon:** İngilizce/Çince; kullanım, Linux/Windows kurulum sınırları ayrı belgelerde.
- **Platform sınırlarını saklamıyor:** Intel macOS ve Linux ARM64 desteği yok; Windows imzasız (SmartScreen) uyarısı açıkça yazılı.

## Dezavantajlar
- **ToS/hesap kapatma riski (en önemli):** kimlik değiştirme + parmak izi döndürme + bölge gizleme birlikte, hizmet şartlarında "bölgesel kısıtı aşma/çoklu hesap" olarak değerlendirilebilir. Proje "ToS ihlali yasak" dese de araç doğası gereği bu çizgiye çok yakın; hesap kaybı ve ödeme sorunları kullanıcıya ait. Açık issue #75 ("tarayıcı giriş yapamıyor, Anthropic projeyi fark etti mi?") bu riskin somut işareti.
- **Veri kaybı hatası:** #76 — bir kimlik silindiğinde tarayıcı bağlamı sahipsiz kalıyor, profil verisi erişilemez hale geliyor.
- **Parmak izi savaşı:** Fingerprint Chromium tabanlı gizleme, site/bot tespitine karşı kalıcı bir garanti değil; yanlış yapılandırma daha da "şüpheli" görünüm üretir.
- **Gizlilik nüansı:** ağ kontrolü IP'yi üçüncü taraf konum servislerine gönderiyor; "Skill" kısmı kullanıcı VPS'ine bağlanıyor; ajan sağlayıcısı veriyi işliyor.
- **Platform sınırları:** Intel Mac ve Linux ARM64 yok; Windows paketi imzasız; macOS'ta saat dilimi değişikliği yönetici izni istiyor; bazı özellikler Accessibility izni gerektiriyor.
- **Tek satıcıya bağlı:** Anthropic'in kimlik/CLI davranışı değişince araç kırılabilir; resmî destek yok, bağımsız proje.
- **Güven modeli:** kimlik kasası ve tarayıcı profili yerelde hassas veri tutuyor; kaynak kodu denetlenmeden kurumsal makinede çalıştırılmamalı.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **3.839** · Fork: **389** · Açık issue/PR: **19** · Son push: 2026-11-15 · Son sürüm: **v0.2.50** (2026-10-28)
- Son commit: **1 Kasım 2026** · Yıldız: **3.428** · Fork: 350 · Açık issue: **3** (7 sayısı PR'lar dahil) · Açık PR: 4 · Birleşmiş PR: 48
- Son sürüm: **v0.2.50 (28 Ekim 2026)**, toplam 4 · 157 commit · 11 katkıcı · 36.280 indirme
- Değerlendirme: **aktif** — sürüm ve indirme hacmi yüksek; ancak ToS riski ve tek platform bağımlılığı üretim/kurumsal kullanımı sınırlıyor.

## Best practices
- **Senaryo:** Yalnızca kendi hesabını yönetmek → **Nasıl kullanılır:** Değişiklikten önce kimliği arşivle, çalışma klasörünü yedekle; parmak izi/bölge değişimini hesap güvenliği için değil, ortam tutarlılığı için kullan.
- **Senaryo:** ToS uyumu → **Nasıl kullanılır:** Bölgesel kısıtı aşmak, çoklu hesap veya ödeme kaçınma amacıyla kullanma; kurumsal kullanımda hukuk/uyum ekibine danış.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Ağ kontrolünü bilinçli çalıştır; hangi IP'nin üçüncü tarafa gittiğini bil; Skill/VPS adımını yalnızca güvendiğin sunucuda yap.
- **Senaryo:** Windows/macOS kurulum → **Nasıl kullanılır:** Yalnızca resmî Releases'ten indir; Windows SmartScreen'de kaynağı doğrula; macOS'ta iki uygulamayı da Applications'a taşı.
- **Senaryo:** Bakım → **Nasıl kullanılır:** Güncellemeden önce kimlik/profil yedeği al; sürüm notlarını oku, çünkü profil formatı değişebilir.

## Alternatifler
- **Resmî Claude uygulaması/CLI** — kimlik ve oturum yönetimini resmî yoldan yap; ToS riski yok.
- **Ayrı kullanıcı profili / işletim sistemi kullanıcısı** — kimlik ve tarayıcıyı ayırmanın desteklenen yolu.
- **Firefox Multi-Account Containers** — site bazlı oturum ayrımı; parmak izi döndürmez.
- **Brave/Ghostery** — reklam ve izleme engelleme; kimlik yönetimi değil.
- **1Password / pass** — kimlik bilgisi kasası; oturum/parmak izi yönetimi yok.
- **Yasal danışman** — bölgesel erişim/hesap politikası için; araç bunun yerini tutmaz.

## Karar özeti
- ✅ **Kullan:** Yalnızca kendi hesabın için yerel kimlik/ortam yönetimi yapıyorsan; ToS'u okuduysan ve riski kabul ediyorsan; macOS Apple Silicon veya Windows x64/Linux x86_64 kullanıyorsan.
- ❌ **Kullanma:** Bölgesel kısıtı aşmak, çoklu hesap veya ödeme kaçınma amacıyla; kurumsal uyum gerekiyorsa; Intel Mac/Linux ARM64'tesin; veri kaybı riskini taşıyamıyorsan; imzasız Windows paketi kabul edilemiyorsa.
