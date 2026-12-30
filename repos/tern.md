# tern — Terminal oturumlarını ve proje dosyalarını aynı pencerede tutar

**Repo:** https://github.com/stencil-hq/tern · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Tern, terminali, dosya düzenleyiciyi, Git görünümünü ve ajan sohbetini aynı pencerede tutan Rust tabanlı bir uygulamadır. Kabuklar pencerede değil arka plan hizmetinde çalışır; pencereyi kapatınca iş sürer. Aynı oturuma masaüstü, telefon veya tarayıcıdan bağlanabilirsin. Electron veya gömülü tarayıcı motoru kullanmaz.

Pencere yalnız görüntüdür; asıl kabuklar kullanıcıya ait arka plan hizmetinde durur. Bu ayrım sayesinde aynı oturum masaüstünde, telefonda ve tarayıcıda eşzamanlı açılır. İçinde 13 hazır blok bulunur: Git istemcisi, Jupyter, SQLite tarayıcısı, kanban panosu, sonsuz tuval ve ekran paylaşımı bunlardan bazılarıdır. 73 "lens" ise tanıdığı komut çıktısını tablo veya ağaç yapar; ham metin bir tık uzaktadır.

Tern'i klasik terminalden ayıran asıl nokta kalıcılıktır. Pencere, telefon ve tarayıcı aynı işin farklı görünümleridir; hepsi kapandığında bile hizmet çalıştığı sürece kabuk yaşamaya devam eder.

## Kullanım alanları
- Uzun derlemeyi pencere kapansa da sürdürmek.
- Kod, Markdown, PDF ve terminali yan yana görmek.
- Uzak sunucudaki oturuma telefon veya tarayıcıdan bağlanmak.
- `git`, `docker` ve `kubectl` çıktısını tablo hâlinde okumak.
- `tern split`, `run` ve `capture` ile düzeni betikten kurmak.
- `TODO.md` dosyasını terminalin yanında kanban panosu gibi yönetmek.
- Veri dosyası, görsel ve 3B modeli ayrı uygulama açmadan ön izlemek.

## Avantajlar
- **Geniş platform desteği:** macOS, Windows, Linux, iPhone, iPad, Android ve tarayıcı.
- **Terminalle uyumlu:** kitty protokollerini ve tmux denetim kipini destekliyor.
- **Ajanla çalışmaya uygun:** Claude Code, Codex, Copilot ve ACP ajanları kendi blokunda açılır.
- **Genişletilebilir:** Luau eklentileri ve dört dilde SDK var.
- **İmzalı güncelleme listesi** kullanıyor ve MIT lisanslı.
- **Beş yerleşim seçeneği var:** Rail, Float, Tiles, Studio ve Dock aynı işi farklı ekran büyüklüklerine uyarlıyor.
- **Eski görünüm taşınabilir:** Ghostty ve Alacritty renkleri içe aktarılıyor, Powerlevel10k istemi yerel çubuk olarak çizilebiliyor.
- **Eklenti alanı sınırlandırılmış:** Luau eklentileri ayrı sanal makinede çalışıyor; blok, komut ve kısayol ekleyebiliyor.
- **Özellik belgesi kodu gösteriyor:** `FEATURES.md` her özelliğin kaynak yolunu verdiği için iddiayı incelemek kolay.
- **Eklenti diliyle sınırlı değilsin:** Rust, Python, Go ve TypeScript kitaplıkları, kendi programının normal terminalde metin, Tern içinde ise düğmeli yerel arayüz göstermesini sağlıyor.

## Dezavantajlar
- **Yeniden başlatma sihirli değil:** klasör ve ekran geçmişi döner, ama bilgisayar kapanınca çalışan süreç devam etmez.
- **Geçmişte gizli bilgi kalabilir:** kaydedilen ekran çıktısında anahtar veya özel yol bulunabilir.
- **Uzak bağlantı aracı kullanır:** doğrudan yol bulunana kadar trafik Stencil'in aktarım sunucusundan geçer.
- **Çok özellik, çok yüzey:** yalnız hızlı terminal isteyen için ağır ve öğrenmesi uzun.
- **Başarım tablosu üreticinin:** Ghostty'ye karşı 8 akışın 6'sında öne geçtiği bildirilse de toplam CPU'da Ghostty 6 akışta daha az harcamış.
- **Kaynaktan derleme** özel nightly Rust ve dışarıdan indirilen test dosyaları istiyor.
- **Düzenleyici uyarısı yanılabiliyor:** metni eski hâline döndürdüğün hâlde kaydetme sorusu çıkabiliyor (#2022).
- **Eklenti yine güven ister:** yalıtılmış olması, komutla veya gösterdiği içerikle yanlış yönlendirme yapamayacağı anlamına gelmez.
- **Telefon ayrı terminal değildir:** mobil uygulamalar bilgisayarındaki oturumu açar; bilgisayar kapalıysa aynı iş devam etmez.
- **Arka plan hizmeti yeni bir hata noktasıdır:** pencere sorunsuz görünürken hizmet eski veya kilitli kalabilir. Destek kaydında uygulama sürümü yanında hizmet sürümünü de belirtmek gerekir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **3.579** · Fork: **426** · Açık issue/PR: **980** · Son commit: [2026-12-29](https://github.com/stencil-hq/tern/commit/8f0e950fffff73ac59633f6afd1ce60aa079b50b) · Son sürüm: [v1.0.7](https://github.com/stencil-hq/tern/releases/tag/v1.0.7) (2026-12-29) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/stencil-hq/tern)
- Değerlendirme (2026-12-30): **çok aktif** — 8 Aralık 2026'da açıldı, 1.0.7'ye geldi ve düzeltmeler sürekli geliyor. Belgeler incelendi, uygulama kurulmadı.

## Best practices
- **Senaryo:** Süreklilik testi → **Nasıl kullanılır:** Bir sayaç başlat, pencereyi kapatıp aç ve sayının ilerlediğini gör. Bilgisayar yeniden başlayınca işin sürmesini bekleme.
- **Senaryo:** Uzak sunucu → **Nasıl kullanılır:** Önce deneme makinesinde `tern remote setup` kullan ve aktarım sunucusunun şirket kuralına uyduğunu kontrol et.
- **Senaryo:** Hata paylaşmak → **Nasıl kullanılır:** `tern capture` çıktısından anahtarları, kullanıcı adlarını ve özel yolları temizle.
- **Senaryo:** tmux'tan geçiş → **Nasıl kullanılır:** Eski düzenini bırakmadan bir hafta yan yana kullan; sık komutlarını tek tek taşı.
- **Senaryo:** Kurulum → **Nasıl kullanılır:** İlk gün yalnız kabuk ve bölünmüş panelle çalış; düzenleyici, ajan ve veri tarayıcısını tek tek ekleyip bellek farkına bak.
- **Senaryo:** Otomasyon → **Nasıl kullanılır:** `tern split` ve `tern run` ile küçük bir geliştirme düzeni kur, betiği yeniden çalıştırınca ikinci kopya açıp açmadığını denetle.
- **Senaryo:** Güncelleme → **Nasıl kullanılır:** Uzun işi başlat, güncellemeden sonra kabuk kimliğini ve sayacı kontrol et; kritik sunucuyu ilk deneme yeri yapma.
- **Senaryo:** Güvenlik → **Nasıl kullanılır:** Uzak erişim açmadan önce hangi kullanıcıyla çalıştığını kontrol et. Sunucuda yönetici hesabı kullanma ve oturumdaki geçmişi gereksiz uzun süre saklama.
- **Senaryo:** Takım kullanımı → **Nasıl kullanılır:** Ortak komut düzenini betikte tut, ama kişisel eklenti ve anahtarları ortak depoya koyma; yeni ekip üyesinde boş bir hesapla dene.

## Alternatifler
- **tmux** — Yalnız sunucuda, her yerde çalışan metin tabanlı oturum istiyorsan.
- **WezTerm** — Lua ile ayarlanan olgun bir terminal arıyorsan.
- **cmux** — Mac'te ajan oturumlarına odaklı terminal yetiyorsa.
- **Zellij** — Terminal içinde paneller ve eklentiler yetiyor, grafik uygulama istemiyorsan.
- **Ghostty** — Hızlı ve sade masaüstü terminali, düzenleyici ve sohbetten daha önemliyse.

## Karar özeti
- ✅ **Kullan:** Terminal, dosya ve ajanları kalıcı bir çalışma alanında birleştirip farklı cihazlardan açmak istiyorsan.
- ❌ **Kullanma:** Sade bir terminal, yalnız SSH'ta çalışan araç veya aktarım sunucusuz garanti istiyorsan.
