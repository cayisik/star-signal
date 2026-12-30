# icon-design — Mevcut arayüze uygun SVG ikonlar çizen ajan becerisi

**Repo:** https://github.com/Jaksenc/icon-design · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
icon-design, kodlama ajanının ürününe uygun SVG simgeler çizmesine yardım eden bir beceridir. Önce projedeki ikon paketini ve komşu simgeleri inceler, yeni çizimi aynı kalınlık ve boşlukla hazırlar. Sonra simgeyi gerçek boyutta, metin yanında ve açık-koyu zeminde kontrol eder. Hazır ikon klasöründeki sorunları bulan küçük bir Python aracı da var.

## Kullanım alanları
- Lucide setinde bulunmayan özel bir simge üretmek.
- Araç çubuğunda ortasız görünen simgeyi düzeltmek.
- SVG klasöründe farklı çizgi kalınlıklarını bulmak.
- Menü simgelerinin dolu etkin hâlini hazırlamak.
- Kaba çizimi temiz SVG'ye dönüştürmek.

## Avantajlar
- **Önce var olanı arar:** kitaplıkta uygun ikon varsa yeniden çizmek yerine kullanır.
- **Küçük boyuta bakar:** 16 ve 24 piksel için ayrı çizgi ayarları var.
- **Sorunları somut denetler:** opak kesik, kimlik çakışması ve çizgi farkını buluyor.
- **Hafif araç:** denetleyici Python 3.10+ dışında paket istemiyor.
- **MIT lisanslı** ve Claude Code, Codex, Cursor için hazır.

## Dezavantajlar
- **Ajanın çizim yeteneğine bağlı:** beceri aynı kaliteyi her modelde garanti etmez.
- **Güzel olması anlaşılır olduğu anlamına gelmez:** kullanıcının simgeyi doğru okuduğunu ayrıca sınamalısın.
- **Karışık ikon setinde zorlanır:** hangi komşu simgenin örnek alınacağını seçmen gerekir.
- **Marka riski sürer:** bilinen logo veya özgün simgeye fazla benzeyen çizimi sen kontrol etmelisin.
- **Otomatik denetim sınırlı:** SVG kusurunu bulur, gerçek arayüzdeki her hizalama sorununu bulamaz.
- **Bakım görülmüyor:** açıldığı günden sonra kod değişmemiş.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.196** · Fork: **66** · Açık issue/PR: **3** · Son commit: [2026-12-09](https://github.com/Jaksenc/icon-design/commit/da41f91f2d72e467571eb4332a8c0d113279b795) · Son sürüm: [v0.2.0](https://github.com/Jaksenc/icon-design/releases/tag/v0.2.0) (2026-12-09) · Son push: 2026-12-09 · Arşiv: hayır · [GitHub](https://github.com/Jaksenc/icon-design)
- Değerlendirme (2026-12-30): **durgun ama kullanılabilir** — 9 Aralık 2026'da açıldı ve son değişiklik aynı gün. Küçük kapsamı nedeniyle hâlâ yararlı olabilir. Belgeler incelendi, ikon üretilmedi.

## Best practices
- **Senaryo:** Özel simge → **Nasıl kullanılır:** Ajana üç komşu ikon, kullanım boyutu ve tek cümlelik anlam ver; iki farklı taslak iste.
- **Senaryo:** Küçük boy → **Nasıl kullanılır:** 16 pikselde ekrana koy, iç boşlukların kapanıp kapanmadığını büyütmeden kontrol et.
- **Senaryo:** Klasör denetimi → **Nasıl kullanılır:** Önce yalnız `audit` çalıştır, toplu düzeltmeden önce değişecek dosyaları gör.
- **Senaryo:** Erişilebilirlik → **Nasıl kullanılır:** Tek başına ikonlu düğmeye görünür etiket veya erişilebilir ad ekle ve birkaç kullanıcıya anlamını sor.

## Alternatifler
- **Lucide** — Hazır, tutarlı ve geniş bir ikon seti yetiyorsa.
- **sketch-svg-match** — Çizerek var olan simgeleri aramak istiyorsan.
- **Inkscape** — SVG eğrilerini elle düzenleyeceksen.

## Karar özeti
- ✅ **Kullan:** Ürünündeki ikon ailesine uyan birkaç özel simgeyi ajanla hazırlamak istiyorsan.
- ❌ **Kullanma:** Hazır set işini görüyorsa, marka logosu tasarlatacaksan veya sonucu gözle denetlemeyeceksen.
