# dsh-file-mentions — DSH yanıtlarındaki çıplak dosya yollarını tıklanabilir yapan eklenti; `@` bahsetme değil

**Repo:** https://github.com/a903067276-rgb/dsh-file-mentions · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Ajan yanıtlarında backtick içine alınmış yolları (`~/plan.md`, mutlak, oturum dizinine göreli veya Çince karakterli) tıklanabilir yapıyor: tıklayınca dosya varsayılan uygulamayla, klasörse Finder'da açılıyor. Yolun yanındaki klasör ikonu "Finder'da göster" işini görüyor; yanıt sonundaki "📎 mentioned files" çip listesi o turda geçen dosyaları topluyor. Var olmayan yollar sessizce yok sayılıyor; `~/` genişletmesi, göreli çözümleme ve üç platformun mutlak yol biçimleri destekleniyor.

Bir isim karışıklığını düzeltmek gerekiyor: **`@dosya` ile bahsetme bu eklentinin işi değil.** Composer'daki `@` tamamlaması DSH 0.2 ile resmi olarak geliyor (`dsh-file-reference` + `ui-reference`), mesaj içi markdown linkleri de resmi renderer'da açılıyor. Eklenti bu ikisinin boş bıraktığı yeri dolduruyor: resmi renderer'ın dokunmadığı çıplak backtick yollarını, `<a>` içindekilere dokunmadan tıklanabilir yapmak.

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
- **Canlı (2026-12-03):** Yıldız: **17** · Fork: **8** · Açık issue/PR: **3** · Son push: 2026-11-10 · Son sürüm: **v1.2.4** (2026-11-10)
- Son commit: **17 Ekim 2026** (uyumluluk beyanı) · Yıldız: **16** · Açık issue: **3** · Son sürüm: **v1.2.3 (16 Ekim 2026)**, toplam 16 release
- Değerlendirme: **aktif** — altı haftada üç sürüm ve bir topluluk PR'ı birleştirilmiş; yine de üç açık bug var, bakım tek kişiye yakın.

## Best practices
- **Senaryo:** Kurulum → **Nasıl kullanılır:** `dsh plugin --profile web add "github:a903067276-rgb/dsh-file-mentions#v1.2.3"` çalıştır, `dsh web`'i yeniden başlat; elle `cordis.patch.yml` ekleme, çift kayıt hatası verir.
- **Senaryo:** Home dışındaki dosyalar → **Nasıl kullanılır:** Ayarlar → Eklentiler → file-mentions altındaki beyaz listeye kök dizini satır satır ekle; kayıt anında etkili.
- **Senaryo:** Resmi linklerle çakışma → **Nasıl kullanılır:** Önemli dosyalar için `[ad](yol#L24)` biçimini kullan; resmi yan panel açılır, eklenti araya girmez.
- **Senaryo:** Büyük log/CHANGELOG → **Nasıl kullanılır:** Önce güncel sürümde dene; kilitlenme olursa eklentiyi geçici kapat ve #11'i kontrol et.

## Alternatifler
- **DSH'nin resmi `@` dosya referansı + markdown linkleri** — composer'dan dosya seçmek ve yan panelde açmak yeterliyse.
- **Editörde `cmd+click`** — dosya zaten editörde açıksa sohbetten açmaya gerek yok.
- **Terminalde `open` / `xdg-open`** — ara sıra dosya açmak için eklenti kurmaya değmiyorsa.

## Karar özeti
- ✅ **Kullan:** macOS'ta ajan yanıtlarındaki dosya yollarını sık açıyorsan ve resmi linklerin kapsamadığı çıplak yolları tıklamak istiyorsan.
- ❌ **Kullanma:** Yalnız `@` tamamlaması bekliyorsan (o zaten resmi); büyük metin dosyalarıyla sık çalışıp DOM tabanlı eklentilere güvenmiyorsan.
