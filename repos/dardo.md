# dardo — Kendi Claude Code planınız üzerinden çalışan, sesle Mac'i kontrol eden açık kaynak ajan (OpenAI Skydive'a alternatif)

**Repo:** https://github.com/manurueda/dardo · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Dardo, Mac'te konuşarak söylediğiniz işi ekranı okuyup fare ve klavyeyle yapan açık kaynak bir masaüstü ajanıdır (computer use — ekranı görüp tıklayan yapay zekâ). Kendi Claude Code'unuz ve hâlihazırda ödediğiniz Claude planı (Pro ve üstü) üzerinden düşünür; hazır plânınız yoksa ChatGPT planı ya da kendi modeliniz (Ollama/LM Studio gibi) ile de çalışır. Sesiniz Mac'te kalır: konuşma çevirisi (speech-to-text — sesi metne çevirme) yerel modelde yapılır, Skydive gibi aylık kredi sayacı ya da ayrıca dinleme ücreti yoktur.

## Kullanım alanları
- Hızlı sesli komutlar: "Notları aç", "Aşağı kaydır", "Kaydet'e bas" gibi modelsiz de anında yapılan işler (14 dilde)
- Yazdırma ve yanıtlama: "Geç kalacağımı yaz ve gönder", "Ana'ya perşembe 2'nin uygun olduğunu söyle" — postayı bulup yanıt taslağı
- Takvim ve bilgi sorma: "Marta'yla öğle yemeği ne zaman?" diye sorup takvime bakarak yanıt alma
- Uzun zincirli işler: "Tren bul, takvime ekle ve Marta'ya söyle" — adımları listede işaretleyerek sırayla yapma
- Tekrarlı izleme: "Her 10 dakikada Ana yazdı mı bak" ya da saat başı hatırlatma, siz durdurana dek sürmesi
- Hatırlatma ve liste: "Bunu hatırla: Safari kullanıyorum", "Sütü listeme ekle" — küçük liste ekran köşesinde durur

## Avantajlar
- Maliyet modeli net: dinlemek plana sayılmaz, kredi bitme derdi yok; istekler yalnızca kendi Claude planınızın sınırına girer, ayrıca hesap açma gerekmez (4.400'den fazla testin geçtiği README'de yazıyor)
- Gizlilik varsayılanı: ses Mac'te Cohere Transcribe Nano ile metne çevrilir (481 MB model, cümle başına ~58 ms iddiası), parola/kart/kod alanları ekranda karartılır ve modele okunmaz; ilk ekran görüntüsü gitmeden önce sorulur
- Güvenlik frenleri kodda: ödeme "evet, öde" demeden geçmez, 3 kişiye mesaj tek onay bekler, söylemediğiniz bir adım 3 saniye duyurulur ve Esc'yi iki kez basmak her şeyi 50 ms altında durdurur; fare/klavyeye dokunursanız da durur
- Hız: Rust ile tek program (~44 MB), sunucu yok, açık port yok; basit tıklama/kaydırma komutu modele bile gitmeden olur
- Model esnekliği: Claude tam özellik sunar; ChatGPT/Codex, Ollama, LM Studio, vLLM ve API anahtarı (OpenAI, Anthropic, Gemini, OpenRouter, DeepSeek) yolları da var
- MIT lisansı ve kendi kendini güncelleme; sorunsuz kurulum için `doctor` komutu neyin eksik olduğunu söyler

## Dezavantajlar
- Çok yeni: 22 Aralık 2026'da açıldı, 27 Aralık'ta v0.5.6 — beş günde 202 yıldız iyi ama bakım temposu 4 katkıcıya (çoğu tek çekirdek) bağlı, olgunluk kanıtı yok
- Yalnızca konuşmayla: Mac uygulamasında yazma alanı yok, komut tutmazsanız söylemek zorundasınız; Windows/Linux önizlemesi ise tersine ses içermez, terminalden yazılır
- Tam özellik için ücretli Claude planı gerekir: başka modelde tuşu basılı tutarak konuşursunuz ve uzun istekte ekran listesi yoktur; hangi modelin ne ölçüde ölçülmediği README'de açıkça yazıyor
- Hata oranı kendi testinde: konuşulan 30 görevin 27'si doğru yapılmış; oyun ve video izleme Skydive'daki gibi canlı değildir, hareket ancak yeniden bakınca görülür
- Odayı dinler: kimin konuştuğunu ayırt edemez, başkaları konuşurken sessize (Control'ü iki kez) almanız gerekir; kişilerin söyledikleri de metne çevrilip modele gidebilir
- Apple silicon + macOS 14+ şartı ve 481 MB konuşma modeli indirimi; imza/Gatekeeper uyarılarını atlamak ve macOS 27.3+'ta "Override System Protections" seçmek gerekebilir

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **202** · Fork: **13** · Açık issue: **13** · Son commit: [2026-12-27](https://github.com/manurueda/dardo/commit/a2702740aab67bf22d066c8e18c324ee108622c3) · Son sürüm: [v0.5.6](https://github.com/manurueda/dardo/releases/tag/v0.5.6) (2026-12-27) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/manurueda/dardo)
- Değerlendirme (2026-12-27): **aktif** — 22 Aralık'ta açıldı, 27 Aralık’ta v0.5.6 yayımlandı ve son commit 27 Aralık’ta; tempo yüksek ama proje beş günlük ve 13 açık issue birikmiş durumda.

## Best practices
- **Senaryo:** İlk deneme, güven kazanma → **Nasıl kullanılır:** Geri alınabilir tek adımlık iş verin ("Notları aç, kaydır"); Esc'yi iki kez basmayı önce öğrenin, ödeme/mesaj işlerini ayrıca onaylamanız gerektiğini bilin
- **Senaryo:** Ödeme ve toplu mesaj → **Nasıl kullanılır:** "Suyu öde" demeyin, doğrudan tutarı söyleyin; Dardo fiyatı duyurup "yes, pay" bekler — kartı bulana kadar beklemesi normal, aceleyle onaylamayın
- **Senaryo:** Kalabalık odada çalışma → **Nasıl kullanılır:** Başkaları konuşurken Control'ü iki kez basıp sessize alın; yarım saat içinde dönerseniz bağlamı hatırlar, odadaki başka sesin komut sayılmasını önlersiniz
- **Senaryo:** Claude'suz ya da düşük limitli kullanım → **Nasıl kullanılır:** `~/.config/dardo/config.toml` içinde `provider = "chatgpt:default"` gibi bir yol seçip `live_provider = "off"` bırakın; tuşu basılı tutarak konuşma moduna alışın, uzun istek listesi beklemeyin
- **Senaryo:** Kurulum mu bakım mı olduğunu anlama → **Nasıl kullanılır:** Açılışta sorun çıkarsa `/Applications/Dardo.app/Contents/MacOS/Dardo doctor` çıktısına bakın; hangi dosyanın/izinlerin eksik olduğunu söylemesi, elle iz aramaktan hızlıdır

## Alternatifler
- **OpenAI Skydive** — oyun/video dahil tüm ekranı canlı video ile izleyen resmi ve imzalı deneyim istiyorsan; karşılığında aylık yüklü ücret ve yalnızca ChatGPT Pro planı
- **Freefall** — Mac ağırlıklı ve Dardo'nun kökeni olan açık motoru istiyorsan; Dardo onun güvenlik kurallarını ve görünümünü yeniden yazmış, kendi yazdığın plana bağlanmak Dardo'da daha derli toplu
- **Opensky** — macOS/Linux/Windows üçünü bir arada, yazarak da komut verebilme istiyorsan; Dardo'nun Mac ses odağı kadar konuşma akışı bekleme
- **DeskDive / Glide** — terminalden ya da küçük işlerde en hızlı tıklama yeterliyse; Glide modelsiz tıklamada daha hızlı (0,03 sn'ye karşı 0,3 sn kendi ölçümü), uzun zincirli konuşma işleri Dardo'da

## Karar özeti
- ✅ **Kullan:** Apple silicon Mac'in, hâlihazırda bir Claude (veya ChatGPT) planın varsa ve sesle gün boyu ekran işi yaptırıp kredi sayacı görmek istemiyorsan; ödemenin ancak senin onayınla geçmesini şart koşuyorsan.
- ❌ **Kullanma:** Yazarak komut vermeye alışkınsan (Mac'te yazma yok); oyun/video akışında kesintisiz izleme bekliyorsan; ücretli planın yoksa ve tam özellik istiyorsan; ya da 5 günlük tek çekirdekli bir projeyi kritik makinede koşturacaksan.
