# codex-chatgpt-web — ChatGPT Web modellerini (Pro dahil) Codex'in kendi model seçicisine yerleştiren resmî olmayan başlatıcı

**Repo:** https://github.com/miuuyy/codex-chatgpt-web · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Gömülü tarayıcısı olan bir Electron başlatıcı (launcher) ile ChatGPT Web hesabındaki modelleri Codex'in model/Effort listesine ekler; mesajlar ChatGPT Web oturumundan gider, Codex kotası harcanmaz. "Full harness" modu, resmi `openai/tunnel-client` üzerinden dışa dönük bir tünel ve MCP köprüsüyle ChatGPT'yi o Codex görevinin dosya, terminal, araç ve onaylarına bağlar. "Zero Risk" modu ise tarayıcı otomasyonunu tamamen kapatıp hazırlanan prompt'u elle yapıştırıp göndermene izin verir. Kurulum: macOS 13+ (arm64/x64), Windows x64, Linux x64 (AppImage) için indirilebilir launcher; kaynaktan çalıştırmak için Bun 1.4.0.

## Kullanım alanları
- ChatGPT Web modelini (README'ye göre Free/Go'da Luna/Think; ücretli hesaplarda Sol/Pro sürümleri) Codex görevlerinde kullanıp Codex yerine ChatGPT Web limitlerini tüketmek
- Kodlama görevinde ChatGPT'ye yerel dosya, terminal, araç ve onay erişimi vermek (Full harness + MCP)
- Tarayıcı otomasyonundan çekinenler için elle yapıştır-gönder akışı (Zero Risk)
- Codex içinden Web'den Web'e alt görev devri (Compatibility V1 / Native subagent protokolleri)
- Geçmişi kirletmeden deneme yapmak (Temporary Chat varsayılan açık)
- Yerel teşhis: Activity paneli, Settings → Run doctor, browser smoke test

## Avantajlar
- ChatGPT Web modelleri Codex'in model seçicisinde "(Web)" sonekiyle görünür; arayüz, görsel ve akış aynı kalır
- Full harness tüneli dışa dönük: genel IP, gelen port veya router yönlendirmesi gerekmez; proxy ayarlarını kullanır
- Üç risk kademesi (Browser-only / Full harness / Zero Risk) ile ihtiyaca göre otomasyon seviyesi seçilir
- Olgun mühendislik: üç platformda CI, SHA-256 manifesti doğrulayan installer'lar, sürüm sırasında profili koruyan güncelleme, dört dilde README, architecture/security-model/TROUBLESHOOTING dokümanları
- MIT lisansı; aktif geliştirme (haftalık sürüm: v6.2.0 → v6.2.1 → v6.2.2) ve 97 tartışmalık topluluk
- Zero Risk modunda `--auto-approve-tool-calls` kapalıyken onaylar "Allow once" ile verilir; beklenmeyen onaylar güvenli tarafta kalır

## Dezavantajlar
- Resmî değil: ChatGPT arayüzünü tarayıcı otomasyonuyla kullandığı için OpenAI ToS/workspace politikası ihlali ve hesap kısıtlaması riski taşır; README de "unofficial browser automation" diyor
- Toplulukta hesap kısıtlaması raporları var: issue #119 "Account banned", #312 "Suspicious activity" uyarısı, #575 cooldown/limit tartışması; maintainer bunları kötüye kullanım veya başka hesap kullanımına bağlıyor, kesin nedensellik kanıtlanmış değil
- ChatGPT UI değişikliklerinde seçiciler kırılır (v6.2.2 düzeltmesi model satırı yeniden adlandırıldığı için gelmiş); her değişiklikte güncelleme gerekir
- İkili dosyalar platform imzalı değil: macOS Gatekeeper ve Windows SmartScreen uyarı üretir
- Hassas giriş verisi: tarayıcı profili çerezleri içerir, loopback listener aynı kullanıcının diğer süreçlerine açıktır; güvenilir tek makine şart
- Bakım tek geliştiriciye bağlı (394 katkı; diğer katkılar az sayıda) ve config ağır: Full harness için Developer Mode, workspace yönetici izni, tünel + API anahtarı + "Codex Native2" connector (~adım adım video anlatımlı) gerekir

## Repo sağlığı
- Son commit: 7 Aralık 2026 · Yıldız: **16.262** · Fork: **1.250** · Açık issue: **14** (12 issue + 2 PR) · Son sürüm: **v6.2.2** (7 Aralık 2026)
- Değerlendirme: **aktif** — 26 Temmuz 2026'da açıldı, ~4,5 ayda 16,2K yıldız; haftalık sürüm ve üç platform CI var; karşı tarafta açık issue'ların bir kısmı hesap güvenliği/kısıtlaması konusunda

## Best practices
- **İlk kurulum:** Releases'ten platformuna uygun dosyayı (veya `install-launcher.sh` / `install-launcher.ps1`, manifest doğrulamalı) indir → gömülü tarayıcıda ChatGPT'ye giriş yap → browser smoke test → modelleri yükle → Codex'i bir kez yeniden başlat.
- **Riskten kaçınan başlangıç:** Önce Browser-only; araç erişimi gerekince Full harness. Hesap güvenliği öncelikliyse Zero Risk modunu seç (sayfa otomasyonu yok, prompt'u sen yapıştırıp gönderirsin).
- **Full harness güvenliği:** MCP sayfasından tüneli kur, ChatGPT Developer Mode'da `Codex Native2` connector'ını (Authentication: None, Allow all actions) ekle, "Verify runtime" ile doğrula; `--auto-approve-tool-calls`'ı açma, onayları elle ver.
- **Hesap hijyeni:** Tek hesap, tek güvenilir makine; profili paylaşma, oturumu çok cihazda eşzamanlı uzun otomasyona sokma; "Too many requests" / "Suspicious activity" görürsen akışı durdur.
- **Teşhis ve güncelleme:** Güncellemeden önce launcher'ı kapat; sürüm sonrası Settings → Run doctor, sorunlarda TROUBLESHOOTING.md ve `codex-chatgpt-web subagents status`.

## Alternatifler
- **Resmî OpenAI Codex kotası / ChatGPT planı** — ToS güvenli ve otomasyon riski yok; ekstra Web kota havuzu peşinde değilsen.
- **ChatGPT Developer Mode + MCP/tünel doğrudan** — tarayıcı otomasyonu olmadan resmi connector ile araç bağlanır; ama Web modelleri Codex seçicisine eklenmez.
- **Bu repodaki Zero Risk modu** — tam otomatik istemiyorsan aynı araç içinde tarayıcı otomasyonunu kapatır.
- **Elle kopyala-yapıştır bağlam taşıma** — tek seferlik işlerde bağımlılık ve risk istemiyorsan; sürekli akışa uymaz.
- **Diğer tarayıcı köprüsü / eklenti sarmalayıcıları** — bu repo kadar olgun değildir; kullanmadan önce kodu ve bakım durumunu incele.

## Karar özeti
- ✅ **Kullan:** Elinde ChatGPT (Pro) aboneliği varsa ve Codex'te kendi kotan yerine Web modelini araç erişimiyle aynı arayüzde kullanmak istiyorsan; resmî olmama ve hesap kısıtlaması riskini bilinçli kabul ediyorsan; MIT lisanslı, aktif geliştirilen ve üç platformda paketlenmiş bir çözüm arıyorsan.
- ❌ **Kullanma:** Hesap askıya alma riskini hiç alamıyorsan; kurumsal/şirket hesabın ve katı ToS politikası varsa; imzasız ikili ve çerez içeren tarayıcı profilini güvenilir olmayan makinede çalıştıracaksan; sıfır konfigürasyon veya garantili kota bekliyorsan.
