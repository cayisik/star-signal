# Reason Network — coding agent oturumlarını uçtan uca şifreli eşler arası ağda birbirine bağlayan Rust daemon’ı

**Repo:** https://github.com/reason-machines/reason-network · **Dil:** Rust · **Lisans:** MIT veya Apache-2.0

## Ne işe yarar?
Reason Network, ekip arkadaşlarının bilgisayarlarındaki coding agent oturumlarının görünmesini ve birbirine mesaj göndermesini sağlayan yerel daemon ve CLI’dir. Eşler doğrudan bağlanmayı dener; bağlantı olmazsa şifreli trafiği relay üzerinden aktarır. Repo, agent oturum bilgisi ve mesajlaşmanın ağ üyeleri arasında paylaşılmasını, sunucuların ise mesaj içeriğini okuyamamasını hedeflediğini belirtiyor.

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
- **Canlı (2026-12-03):** Yıldız: **1.862** · Fork: **166** · Açık issue/PR: **69** · Son push: 2026-12-02 · Son sürüm: **v0.12.17** (2026-10-30)
- Son commit: 23 Ekim 2026 · Yıldız: 1.116 · Açık issue: 4 · Son sürüm: v0.12.11 (23 Ekim 2026)
- Değerlendirme: **Aktif, erken aşamada** — son commit ve sürüm aynı gün; sık sürüm yayımlanıyor. Yine de uzun dönemli işletim ve güvenlik geçmişi kısa. Veriler 23 Ekim 2026 tarihli GitHub API görünümünden alınmıştır.

## Best practices
- **Senaryo:** Küçük geliştirme ekibini bağlama → **Nasıl kullanılır:** Önce test ağı kur; hangi oturum metaverilerinin paylaşılacağını ekiple belirle ve kişisel klasörleri ağa kapat.
- **Senaryo:** Dağıtım öncesi ajanlar arası mesaj → **Nasıl kullanılır:** Mesajı kullanıcı tarafından verilmiş yetki sayma; deploy veya hassas işlem gibi adımlar için ayrı, doğrulanmış onay al.
- **Senaryo:** Dosya paylaşımı → **Nasıl kullanılır:** Yalnızca gerekli, küçük metin dosyalarını gönder; alınan dosyayı açmadan önce içeriğini ve kaynağını incele.
- **Senaryo:** Kurumsal/kapalı ağ → **Nasıl kullanılır:** Kurulum betiğini ve ağ davranışını önce gözden geçir; gerekirse kendi relay’ini işlet ve güvenlik duvarı/telemetri gereksinimlerini test et.

## Alternatifler
- Mattermost/Slack + agent entegrasyonları — mevcut kurumsal erişim kontrolleri ve denetim kayıtlarıyla mesajlaşma gerekiyorsa.
- tmux veya Zellij — tek kullanıcının kendi makinelerinde terminal oturumlarını yönetmesi için; ekipler arası agent mesajlaşması sağlamaz.
- MCP tabanlı ekip koordinasyon araçları — ağ altyapısını kendin seçmek ve farklı sistemlerle entegre olmak istediğinde.

## Karar özeti
- ✅ **Kullan:** Ekipteki coding agent oturumlarını canlı görüp birbirine mesaj iletmek istiyor ve oturum metaverilerinin paylaşımını kabul ediyorsan.
- ❌ **Kullanma:** Sıfır metaveri paylaşımı, harici hesap/altyapı olmadan çalışma veya denetlenmemiş agent mesajlarının otomatik güvenli kabul edilmesi gerekiyorsa.
