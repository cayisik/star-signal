# claude-show-your-work — Claude Code terminalinden çıkmadan ajanın görsel işlerini (görsel, video, QA kaydı) görüp yorumlamanızı sağlayan eklenti

**Repo:** https://github.com/iamumeransari/claude-show-your-work · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Claude Code'un ürettiği görselleri ve ekran kayıtlarını, kitty grafik protokolünü destekleyen terminallerde (Ghostty, kitty, Warp vs.) doğrudan sohbet akışının içinde gösterir. Playwright test kayıtları için "önce/sonra" karşılaştırması, tıklanabilir değişiklik işaretleri ve video ilerledikçe yeşil/kırmızıya dönen test kontrolleri sunar. Amaç: tarayıcıya veya log dosyalarına geçmeden Claude'un yaptığı işi gözle doğrulamak.

**Depo yapısı.** [İncelenen sürümde](https://github.com/iamumeransari/claude-show-your-work/tree/af6e50f4fea69b02f1d598823a2f3df8adc9517a) GitHub tarafından listelenen 88 dosyanın 6 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `hooks/` (20), `docs/` (16) ve `tests/` (15). `hooks/` altında en sık görülen uzantıların dağılımı 15 `.ts`, 4 `.tsx` ve 1 `.json`. Test adlandırmasına uyan 17 kaynak dosyası arasında [tests/fit.test.ts](https://github.com/iamumeransari/claude-show-your-work/blob/af6e50f4fea69b02f1d598823a2f3df8adc9517a/tests/fit.test.ts) ve [tests/page.test.ts](https://github.com/iamumeransari/claude-show-your-work/blob/af6e50f4fea69b02f1d598823a2f3df8adc9517a/tests/page.test.ts) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 3 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/iamumeransari/claude-show-your-work/blob/af6e50f4fea69b02f1d598823a2f3df8adc9517a/.github/workflows/ci.yml) ve [.github/workflows/promote.yml](https://github.com/iamumeransari/claude-show-your-work/blob/af6e50f4fea69b02f1d598823a2f3df8adc9517a/.github/workflows/promote.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Frontend geliştirme: Claude'un yaptığı UI değişikliğini test ettirip kaydını terminalde izleme
- Bug fix doğrulama: aynı test adımlarının eski ve yeni sürümdeki kaydını yan yana, senkron izleme
- Tasarım iterasyonu: birkaç arayüz konseptini yan yana gösterip aralarından seçme
- Video/animasyon/reklam çıktılarını terminaldeki oynatıcıda izleme
- `/img` ile bir görsel dosyasını modele göndermeden hızlıca açma (token tasarrufu)

## Avantajlar
- Görsel + video + görsel QA'yı tek pakette sunan ilk Claude Code eklentisi (README iddiası; launch videosu 275 bin+ izlenme)
- Token dostu: görüntü kitty protokolüyle doğrudan terminale çizilir, görüntü verisi context'e girmez
- macOS/Linux/Windows destekli; SSH üzerinden de görsel gösterebiliyor (son PR'larla eklendi)
- Çok aktif geliştirme: ilk haftasında 137 commit, günde neredeyse sürüm; issue'lar genelde 1 gün içinde kapanıyor
- MIT lisanslı ve ücretsiz; eklenti kendini otomatik güncelliyor
- Zengin inceleme akışı: zaman damgalı değişiklik işaretleri, video ile senkron yeşil/kırmızı kontroller, sürüm geçmişi

## Dezavantajlar
- Çok genç repo (8 Ekim 2026'da açıldı) ve olgun değil: yayınlanan sürümlerde iki kez tam çöküş yaşandı (hook modülü yüklenmiyor → araçlar hiç görünmüyor; hata arayüzde sessizce kayboluyor, debug log gerekiyor)
- Terminal kısıtı: kitty grafik protokolü şart → iTerm2, macOS Terminal.app ve VS Code entegre terminali desteklenmiyor
- Telemetri (PostHog) varsayılan açık ve kurulumda sorulmuyor; kapatmak için ayar veya ortam değişkeni gerekiyor
- Otomatik güncelleme: main'e yapılan her sürüm artışı ~1 gün içinde tüm kurulumlara ulaşıyor; sürüm sabitlemek isteyenler için riskli
- Geçmişte ciddi bir hata: proje yolunda boşluk varsa `.show-your-work` dışındaki dosyaları sildi (düzeltildi) — erken sürümlerin kalite riskini gösteriyor
- Yalnızca Claude Code için; Codex, Cursor gibi diğer ajanlarda çalışmaz. Video için ffmpeg şart, 5 dk / 3600 kare sınırı var

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **354** · Fork: **31** · Açık issue/PR: **0** · Son commit: **2026-12-21** · Son sürüm: **show-your-work--v1.2.2** (2026-12-21) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit 2026-12-21, son sürüm show-your-work--v1.2.2 aynı gün çıktı; Ekim'deki açılıştan bu yana 354 yıldız ve düzenli sürüm var.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/iamumeransari/claude-show-your-work/commits/af6e50f4fea69b02f1d598823a2f3df8adc9517a/) 2026-11-14 ile 2026-12-26 arasındaki 9 ayrı güne dağılıyor. Bunların 8 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

## Best practices
- **Senaryo:** Ghostty/Warp kullanan frontend geliştiricisi → kurduktan sonra Claude'a "bileşeni yap, Playwright ile test et, kaydı göster" diye iste; önce/sonra karşılaştırmasıyla değişikliği gözle doğrula
- **Senaryo:** Gizlilik gerektiren iş ortamı → kurulumdan hemen sonra `/show-your-work` ile telemetriyi kapat veya `SHOW_YOUR_WORK_TELEMETRY=0` / `DO_NOT_TRACK=1` tanımla; güncellemeyi elle yönetmek için `SHOW_YOUR_WORK_AUTO_UPDATE=0`
- **Senaryo:** Eklenti kurulu ama `show_image`/`show_video` araçları görünmüyor → `claude --debug-file debug.txt` ile hook yükleme hatasını bul; sürüm yükseltme/düşürme genelde çözer (bu hata daha önce iki kez yaşandı)
- **Senaryo:** Çok makineli ekip → sürümü sabitle ve her makinede aynı terminali kullan; sürüm farkları sorun çıkarabiliyor
- **Senaryo:** Medya birikimi → depo ~1 GB'a ulaşınca en eski kayıtlar silinir; önemli çıktıları oynatıcıdaki Save butonuyla hemen indir

**Uygulama örneği.** Bir ekranın dar ve geniş sürümünü ayrı dosya adlarıyla üretin. İkinci üretimden sonra önizlemedeki görselin gerçekten son dosyaya ait olduğunu zaman damgasıyla kontrol edin. Ekip arkadaşına göndermeden önce kayıtta bildirim veya özel sekme görünmediğinden emin olun.

İlgili kaynak — [PRIVACY.md](https://github.com/iamumeransari/claude-show-your-work/blob/af6e50f4fea69b02f1d598823a2f3df8adc9517a/PRIVACY.md).

## Alternatifler
- **Playwright Trace Viewer / HTML raporu** — tarayıcı tabanlı QA tercih ediliyorsa: olgun ve kalıcı, ama terminalde değil
- **iTerm2 imgcat** — iTerm2 kullanıyorsan sadece görsel göstermek için (bu eklenti iTerm2'de çalışmaz)
- **kitty icat / chafa / viu** — Claude entegrasyonu olmadan terminalde hızlı görsel önizleme
- **Anthropic'in yerleşik desteği (beklemede)** — claude-code issue #2266; native destek gelirse eklentinin bir bölümü gereksizleşebilir
- **Manuel akış (OS ekran görüntüsü + Preview)** — kurulumsuz basit çözüm, ama QA otomasyonu yok

## Karar özeti
- ✅ **Kullan:** Claude Code'u Ghostty/kitty/WezTerm/Warp gibi kitty protokolü destekleyen bir terminalde kullanıyorsan ve UI/QA işlerini terminalden çıkmadan görmek istiyorsan (özellikle frontend + Playwright akışlarında)
- ❌ **Kullanma:** iTerm2 veya macOS Terminal'deysen (çalışmaz); üretim kritik ortamda sürüm sabitlemek istiyorsan; telemetri/otomatik güncelleme konusunda katıysan; Claude Code dışı bir ajan kullanıyorsan
