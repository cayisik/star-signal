# dsh-file-mentions — DSH yanıtlarındaki çıplak dosya yollarını tıklanabilir yapan eklenti; `@` bahsetme değil

**Repo:** https://github.com/a903067276-rgb/dsh-file-mentions · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Ajan yanıtlarında backtick içine alınmış yolları (`~/plan.md`, mutlak, oturum dizinine göreli veya Çince karakterli) tıklanabilir yapıyor: tıklayınca dosya varsayılan uygulamayla, klasörse Finder'da açılıyor. Yolun yanındaki klasör ikonu "Finder'da göster" işini görüyor; yanıt sonundaki "📎 mentioned files" çip listesi o turda geçen dosyaları topluyor. Var olmayan yollar sessizce yok sayılıyor; `~/` genişletmesi, göreli çözümleme ve üç platformun mutlak yol biçimleri destekleniyor.

Bir isim karışıklığını düzeltmek gerekiyor: **`@dosya` ile bahsetme bu eklentinin işi değil.** Composer'daki `@` tamamlaması DSH 0.2 ile resmi olarak geliyor (`dsh-file-reference` + `ui-reference`), mesaj içi markdown linkleri de resmi renderer'da açılıyor. Eklenti bu ikisinin boş bıraktığı yeri dolduruyor: resmi renderer'ın dokunmadığı çıplak backtick yollarını, `<a>` içindekilere dokunmadan tıklanabilir yapmak.

**Kurulum notu.** [package.json](https://github.com/a903067276-rgb/dsh-file-mentions/blob/42adaa70e5afcb94607338ba9c590f12fa28ade7/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `dsh >=0.0.1` ve `node >=22.19`. Paketin tanımladığı betikler arasında `test` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/a903067276-rgb/dsh-file-mentions/tree/42adaa70e5afcb94607338ba9c590f12fa28ade7) GitHub tarafından listelenen 21 dosyanın 7 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `test/` (4), `assets/` (3) ve `docs/` (2). `test/` altında en sık görülen uzantıların dağılımı 4 `.js`. Test adlandırmasına uyan 4 kaynak dosyası arasında [test/extract.test.js](https://github.com/a903067276-rgb/dsh-file-mentions/blob/42adaa70e5afcb94607338ba9c590f12fa28ade7/test/extract.test.js) ve [test/security.test.js](https://github.com/a903067276-rgb/dsh-file-mentions/blob/42adaa70e5afcb94607338ba9c590f12fa28ade7/test/security.test.js) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor.

## Kullanım alanları
- Ajanın "şu dosyayı düzenledim" dediği yolları tek tıkla açmak.
- Çok dosyalı refactor sonrası turda üretilen dosyalara çip listesinden dönmek.
- `~/Desktop`, `~/Downloads` dosyalarını Finder'da göstermek.
- Harici disk veya ağ birimindeki (`/Volumes/USB`) projeyi beyaz listeye ekleyip açmak.

## Avantajlar
- Resmi özelliklerle iş bölümü net: `<a>` içindeki linkleri atlıyor, resmi "deliverables" listesi doluysa ona yer bırakıyor.
- Host tarafı üç same-origin korumalı route (`/api/file-mentions/check|open|config`) ve `execFile` kullanıyor; shell enjeksiyonu yok.
- Beyaz liste resmi ayar servisinde; kaydetmek yeniden başlatma istemiyor, sistem diskleri ve symlink kaçışları reddediliyor.
- Artımlı tarama (v1.0.13) yalnız yeni DOM düğümlerine bakıyor; yol benzeri karakter yoksa regex bile çalıştırmıyor.
- macOS'ta Çince yollarla tam test edilmiş; `node --test` testleri ve 16 release var.

## Dezavantajlar
- **DOM'a bağımlı:** resmi render entry'si dolu olduğu için tıklama yakalama document seviyesinde, ikonlar MutationObserver ile ekleniyor; React render'larıyla yarışma riski var.
- Geçmiş hatalar ciddi: büyük `.md` dosyasında `TreeWalker.nextNode()` dönmeyip sayfayı kilitleyen bug (#11, 30 Ağustos) ve composer'ı kaybettiren `replaceChild` yarışı (#9, 26 Ağustos) hâlâ açık kayıtlı.
- Windows'ta "mentioned files" listesinin geçerli yolları kaçırdığı bildirilmiş (#4); Linux ve Windows test edilmemiş.
- Harici disk beyaz listesi elle yönetiliyor; her yeni kök için Ayarlar → Eklentiler → file-mentions'a yol yazmak gerekiyor.
- Kurulum GitHub etiketiyle ve `pnpm` üzerinden; npm paketi yok, her seferinde `dsh web` yeniden başlatması istiyor.
- Sürüm uyumu "best effort"; 0.1.5'teki resmi deliverable listesiyle kısmen örtüşüyor.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **17** · Fork: **8** · Açık issue/PR: **3** · Son commit: **2026-11-10** · Son sürüm: **v1.2.4** (2026-11-10) · Son push: 2026-11-10 · Arşiv: hayır
- Değerlendirme (2026-12-22): **bakımda** — son commit ve v1.2.4 sürümü 10 Kasım 2026'da (2026-11-10) kaldı, o tarihten beri yeni commit/sürüm yok ve 3 açık issue/PR duruyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/a903067276-rgb/dsh-file-mentions/commits/42adaa70e5afcb94607338ba9c590f12fa28ade7/) 2026-08-31 ile 2026-11-10 arasındaki 13 ayrı güne dağılıyor. Bunların 1 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-11-10 · 42adaa7](https://github.com/a903067276-rgb/dsh-file-mentions/commit/42adaa70e5afcb94607338ba9c590f12fa28ade7) — 3 dosyada 14 satır eklenmiş, 8 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `README.md` ve `README.zh-CN.md`.

- [2026-11-10 · d75db95](https://github.com/a903067276-rgb/dsh-file-mentions/commit/d75db9517eb28130b03ceebc818a15c084d3afc7) — 2 dosyada 243 satır eklenmiş, 44 satır silinmiş. Değişen dosyalar — `lib/client.js` ve `test/extract.test.js`.

## Best practices
- **Senaryo:** Kurulum → **Nasıl kullanılır:** `dsh plugin --profile web add "github:a903067276-rgb/dsh-file-mentions#v1.2.3"` çalıştır, `dsh web`'i yeniden başlat; elle `cordis.patch.yml` ekleme, çift kayıt hatası verir.
- **Senaryo:** Home dışındaki dosyalar → **Nasıl kullanılır:** Ayarlar → Eklentiler → file-mentions altındaki beyaz listeye kök dizini satır satır ekle; kayıt anında etkili.
- **Senaryo:** Resmi linklerle çakışma → **Nasıl kullanılır:** Önemli dosyalar için `[ad](yol#L24)` biçimini kullan; resmi yan panel açılır, eklenti araya girmez.
- **Senaryo:** Büyük log/CHANGELOG → **Nasıl kullanılır:** Önce güncel sürümde dene; kilitlenme olursa eklentiyi geçici kapat ve #11'i kontrol et.

**Uygulama örneği.** Boşluk ve Türkçe karakter içeren bir dosya yolunu hem düz metin hem kod bloğu içinde gösterin. Satır numarasının sonundaki noktanın bağlantıya karışmadığını kontrol edin. Aynı adlı dosya iki projede varsa açılan kökü doğrulayın.

İlgili kaynak — [docs/architecture.md](https://github.com/a903067276-rgb/dsh-file-mentions/blob/42adaa70e5afcb94607338ba9c590f12fa28ade7/docs/architecture.md).

## Alternatifler
- **DSH'nin resmi `@` dosya referansı + markdown linkleri** — composer'dan dosya seçmek ve yan panelde açmak yeterliyse.
- **Editörde `cmd+click`** — dosya zaten editörde açıksa sohbetten açmaya gerek yok.
- **Terminalde `open` / `xdg-open`** — ara sıra dosya açmak için eklenti kurmaya değmiyorsa.

## Karar özeti
- ✅ **Kullan:** macOS'ta ajan yanıtlarındaki dosya yollarını sık açıyorsan ve resmi linklerin kapsamadığı çıplak yolları tıklamak istiyorsan.
- ❌ **Kullanma:** Yalnız `@` tamamlaması bekliyorsan (o zaten resmi); büyük metin dosyalarıyla sık çalışıp DOM tabanlı eklentilere güvenmiyorsan.
