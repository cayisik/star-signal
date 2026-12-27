# madison — Google ve Meta reklamlarınızı izleyen, değişiklik öneren ama onaysız reklam değiştirmeyen açık kaynak reklam ajanı

**Repo:** https://github.com/zernio-dev/madison · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
Madison, Google Ads ve Meta Ads hesaplarınızı saatlik/günlük/haftalık taramalarla izleyen, sorunları ve önerilen eylemleri gösteren açık kaynak bir yapay zekâ ajanıdır (agent — sizin adınıza karar ve eylem üreten yazılım). Sohbette kampanyalarınızı sorabilir, şirket klasörünüzün (marka/ses/hedef bilgisi) bilgisinden reklam metni yazdırabilir, bir isteği zamanlanmış rutin (routine — tekrar eden görev) olarak kaydedebilirsiniz. Temel kural: reklamı kendi başına değiştirmez; her değişikliği sahneler (stage — onay bekleyen taslak yapar) ve web uygulamasında siz onaylarsınız.

## Kullanım alanları
- Reklam izleme: saatlik taramalarla yorgun reklamları, artan sıklığı ve bütçe sorunlarını önem sırasına göre raporlama
- Kampanya sohbeti: "bu kampanyada ne oluyor?" sorusuna tablolar ve çalışmasının iziyle yanıt alma
- Reklam metni üretimi: şirket beyni (company brain — marka bilgisi klasörü) dosyasından sesinize uygun metin taslakları
- Zamanlanmış rutinler: haftalık rapor ve kontrol gibi istekleri bir kez yazıp kendi elleriyle koşturma
- Kendi kendine kurulum: `npx @zernio/madison` ile Docker'da tek komutla ayağa kaldırma ya da buluttaki sürümde anahtarınızla hesap bağlama

## Avantajlar
- Önce onay güvenliği: değişiklikler sahnelenir, siz onaylar/reddedersiniz; istisna yalnızca sizin açtığınız otonom kurallar — tek düğmeyle hepsi duraklatılır
- Şirket beyni akışı: "Build my brain" ile web sitenizi okuyup marka/hedef/ses dosyalarını taslaklayıp onayınızla klasöre yazar; reklam metni bu bilgiden beslenir
- Çok modeluldur: Claude, OpenAI ya da Gemini anahtarınız ya da doğrudan Claude/OpenAI girişiniz; kurulumda ajanınız (Claude Code/Codex/Gemini CLI) için AGENTS.md'li kurulum istemi belgelemiş
- Tek komut kurulum: `npx @zernio/madison` (Node 20+) ya da Nodesiz `install.sh`; Docker 28+/Compose 2.26+ ile tarayıcıda kurulum sihirbazı
- Açık lisans ve derin belgeler: Apache-2.0 kod, kendi kendine kurulum/güncelleme/yedekleme ile kontrol listelerinin varsayılanları ayrı belgelerde

## Dezavantajlar
- Çok yeni ve satıcı üstüne kurulu: 23 Aralık 2026'da açıldı, v0.1.6 (24 Aralık), tek kuruluş katkıcısı; reklam hesaplarına Zernio Ads API üzerinden bağlanır — Zernio hesabı ve anahtarı şart, anahtarını istemek ajanın tasarım tercihi
- Maliyet ve hesap zinciri: Zernio + modeli sağlayıcısı faturaları sizde; bulut sürümde giriş Zernio ile, kendi kendine kurulumda Docker ve anahtar dosyaları siz yönetirsiniz
- Ajanın kabuk yetkisi: Docker'da kendi Linux kullanıcısıyla koşar ama Docker'sız sizin kullanıcınız olarak çalışır; README `docs/user/agent-user.md`'yi önce okumanızı söyler — rutinlerin açacağı sayfalar kurulumda verdiğiniz sitelerle sınırlı
- Reklam riski sizin düğmenizde: otonom kural açarsanız onay kalkanı kalkar; yanlış bütçe/sıklık kararı gerçek para yakar — pause-all düğmesi kurtarma yoludur, önleme değildir
- Ticari marka sınırı: Madison/Zernio adları ve logoları lisans kapsamında değil (TRADEMARK.md); çatalda (fork) aynı markayla ürün satamazsınız

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **198** · Fork: **26** · Açık issue: **4** · Son commit: [2026-12-24](https://github.com/zernio-dev/madison/commit/12a4c389f0564110c7577801f8dfa3b903dbbb5e) · Son sürüm: [v0.1.6](https://github.com/zernio-dev/madison/releases/tag/v0.1.6) (2026-12-24) · Son push: 2026-12-24 · Arşiv: hayır · [GitHub](https://github.com/zernio-dev/madison)
- Değerlendirme (2026-12-27): **aktif ama v0.1.x** — 23 Aralık'ta açıldı, 24 Aralık'ta v0.1.6; tek kuruluş katkıcısı ve Zernio'ya bağımlılık bakım riskini belirler.

## Best practices
- **Senaryo:** Güvenli ilk kurulum → **Nasıl kullanılır:** Docker 28+ ile `npx @zernio/madison` ya da clones yolu (`scripts/setup`) çalıştırın; Zernio girişi ve model anahtarını sohbete/komut satırına yazmayın — her anahtarı dosyaya kendiniz koyun (AGENTS.md böyle söyler)
- **Senaryo:** Şirket beynini kurma → **Nasıl kullanılır:** Brain sayfasında "Build my brain"e tıklayın ya da sohbette deyin; sitenizi okutup taslakladığı her dosyayı onaylayın — reklam metinleri bu dosyalar doğruysa doğru olur
- **Senaryo:** Onay disiplinli çalışma → **Nasıl kullanılır:** Varsayılan sahnele-onayla akışında kalın; her önerinin sayıya dayalı gerekçesini sohbette sorun, otonom kuralı yalnızca küçük bütçeli test hesaplarında açın ve pause-all düğmesinin yerini bilin
- **Senaryo:** Rutin sınırı → **Nasıl kullanılır:** Zamanlanmış rutinin adını ve sitelerini kurulumda verdiğiniz listeyle sınırlayın; kendi kendine kurulumda komut/dosya yazma yetkisini yalnızca bilerek açın (docs/user/self-hosting.md)
- **Senaryo:** Ajanla kurulum → **Nasıl kullanılır:** Claude Code/Codex/Gemini CLI'a AGENTS.md adımlarını içeren hazır istemi yapıştırın; hesabı seçimi ve anahtarları kendiniz girin, ajana "anahtarları sen koy" demeyin

## Alternatifler
- **Zernio Ads API ile kendi ajanınızı yazma** — Madison'ın izleme/onay akışını kendinize göre eğmek istersen; tek API Google/Meta ve fazlasını kapsar, `docs/internals/building-on-zernio.md` küçük örnek verir
- **Google Performance Max / Meta Advantage+ (yerleşik otomasyon)** — platformun kendi otomasyonuna güveniyorsan; onay ekranı ve şirket beyni yoktur, bütçe/platform kurallarına teslim olursun
- **Zernio bulutu (app.madison.sh)** — kurulum istemiyorsan; Zernio ile giriş + kendi model anahtarınızla, altyapıyı satıcı yönetir
- **Genel sohbet ajanları (Claude/Codex) + CSV dışa aktarma** — aylık rapor yeterliyse; rutin izleme ve sahneleme/onay ekranı kendinize kalır

## Karar özeti
- ✅ **Kullan:** Google/Meta reklamlarınızı izleyip değişiklik öneren, onaysız reklam değiştirmeyen ve şirket beyninizden metin yazan açık kaynak ajanı kendi Docker'ınızda ya da bulutta koşturmak; Zernio ve model anahtarlarınızı ödemeyi kabul ediyorsan.
- ❌ **Kullanma:** v0.1.x ve tek kuruluş bakımını kritik reklam hesabına bağlayacaksan; Zernio bağımlılığını ve anahtar yönetimini istemiyorsan; ajan kabuğunun Docker'sız halini okumadan açacaksan; ya da Madison markasıyla kendi ürününü satacaksan.
