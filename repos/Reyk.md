# Reyk — küçük boyda okunaklı büyük x-yüksekliğine (küçük harfin boyu) sahip, dokuz kalınlıkta değişken yazıtipi ailesi

**Repo:** https://github.com/nwah/Reyk · **Dil:** HTML · **Lisans:** OFL-1.1

## Ne işe yarar?
Reyk, Noah Burney'in büyük x-yüksekliği sayesinde küçük boyutlarda okunaklı, büyük boyda da karakterli bir yazıtipi (typeface — harf biçimi) ailesidir; İnceden Karaya (Thin–Black) dokuz kalınlıkta gelir. Bu repo, Google Fonts'a gönderilecek iskeletin (scaffold) kaynaklarıdır: tek düzenlenebilir Glyphs kaynağı (`Reyk.glyphs`), derlenmiş TTF/OTF/değişken/WOFF/WOFF2 dosyaları, denetim betikleri ve etkileşimli mini sitesi. README açıkça söyler: bu bir gönderim iskelesidir, gönderime hazır değildir.

**Kurulum notu.** [pyproject.toml](https://github.com/nwah/Reyk/blob/a515c412cb86fc5ba0f924ed69aeec65b7b2f5bd/pyproject.toml) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `Python >=3.10,<3.14`. Bağımlılık bildiriminde `brotli`, `fontmake`, `fonttools`, `fonttools` ve `pyclipper` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/nwah/Reyk/tree/a515c412cb86fc5ba0f924ed69aeec65b7b2f5bd) GitHub tarafından listelenen 112 dosyanın 10 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `fonts/` (81), `minisite/` (13) ve `scripts/` (4). `fonts/` altında en sık görülen uzantıların dağılımı 21 `.ttf`, 21 `.woff` ve 21 `.woff2`.

## Kullanım alanları
- Küçük metin tipografisi: büyük x-yüksekliğiyle küçük puntoda okunaklı gövde metni
- Değişken yazıtipi kullanımı: hafiflik (weight) ve eğim (slant) eksenleriyle tek dosyada akıcı kalınlık değişimi
- Web tipografisi: WOFF2 sürümleriyle web sitesinde gömülü kullanım ve mini sitede canlı deneme (specimen — yazıtipi örneklemi)
- Tasarım prototipi: marka/UI yazıtipi ararken karakterli ama nötr bir sans adayını deneme
- Yazıtipi geliştirme öğrenimi: Glyphs kaynağından derleme, Fontspector denetimi ve sürüm paketleme akışını inceleme

## Avantajlar
- Özgür lisans: SIL Open Font License 1.1 ile ticari kullanım ve gömme serbest, rezerve yazıtipi adı yok
- Tam set: 18 statik TTF, 18 statik OTF, Google Fonts değişken çifti ve eğim eksenli tek değişken yazıtipi; WOFF/WOFF2 karşılıklarıyla
- Tekrarlanabilir derleme: `./build.sh`, `uv.lock` ile Python 3.12 ve sabitlenmiş Fontmake bağımlılıkları; sürüm uyuşmazlığında paketleme betiği durur
- Teknik kalite kapısı: Fontspector Google Fonts profili koşumu FAIL (başarısız) vermeden 27 WARN (uyarı) ile geçti; denetim betiği yazma yapmaz, engeller bulursa çıkar
- Boyut avantajı: büyük x-height küçük boyda okunabilirliği artırırken display boyda karakter verir — iki uçta da iş görür

## Dezavantajlar
- Gönderime hazır değil: README "not ready to submit" der; kapsam, derleme süreci, desteklenen stiller ve teknik QA (kalite denetimi) hâlâ gözden geçirilecek
- Tek günlük, tek kişilik repo: 20 Aralık 2026'da açıldı ve aynı gün sürüm yayımlandı; 1 katkıcı, 1 fork — tasarım kararı ve bakım tek kişiye bağlı
- Kaynak eksik: `sources/` yalnızca bir Glyphs dosyası ve kerning (harf aralığı) notu tutar, diğer kaynak dosyalar katkıda çıkarılmış; stil seti ve dışa aktarma yapılandırması henüz kesinleşmemiş
- 27 WARN temizlenmedi: glif (harf çizimi) kapsama, dış çizgi ve isimlendirme/metin ölçülerinde uyarılar duruyor; Latin Core gibi kapsama denetimleri ve Fontspector raporları `qa/` altında tutulmayı bekliyor
- Durgun yaşlı: 20 Aralık'tan beri commit yok (7 gündür), açık issue olmaması ilgisizlik de olabilir — Google Fonts'a kabul edileceği garanti değil

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **107** · Fork: **1** · Açık issue: **0** · Son commit: [2026-12-20](https://github.com/nwah/Reyk/commit/a515c412cb86fc5ba0f924ed69aeec65b7b2f5bd) · Son sürüm: [v1.000](https://github.com/nwah/Reyk/releases/tag/v1.000) (2026-12-20) · Son push: 2026-12-20 · Arşiv: hayır · [GitHub](https://github.com/nwah/Reyk)
- Değerlendirme (2026-12-27): **durgun** — 20 Aralık'ta açılıp aynı gün v1.000 yayımlandı; bir haftadır commit yok, 1 katkıcı ve 27 WARN ile iskelet aşamasında.

**Geliştirme geçmişi.** [Ana dalda incelenen 7 kayıt](https://github.com/nwah/Reyk/commits/a515c412cb86fc5ba0f924ed69aeec65b7b2f5bd/) aynı güne (2026-12-20) ait. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. İlk yükleme sırasında yapılan düzeltmeler, kullanıcıların daha sonra bildireceği hatalara ne kadar hızlı yanıt verileceğini göstermiyor.

## Best practices
- **Senaryo:** Yazıtiplerini deneme → **Nasıl kullanılır:** Önce mini sitede (noahburney.xyz/reyk) ve örneklem görselinde küçük/gövde/display boyutlarda her kalınlığı görün; WOFF2 dosyalarını projenize kopyalayıp boyut ve lisans (OFL-1.1) notunu ekleyin
- **Senaryo:** Kaynağı derleme → **Nasıl kullanılır:** Python 3.12 ve `uv sync --locked` ile sabit bağımlılıkları kurun, `./build.sh` çalıştırın; `./scripts/build_release.sh` sürüm uyuşmazlığında durursa önce `sources/Reyk.glyphs` sürümünü düzeltin
- **Senaryo:** Kalite denetimi → **Nasıl kullanılır:** `python3 scripts/audit_sources.py` ile envanteri denetleyin, derlenmiş değişken çiftinde `fontspector --profile googlefonts` koşun ve her FAIL/WARN'ı inceleyip raporu `qa/` altına kaydedin
- **Senaryo:** Mini site güncelleme → **Nasıl kullanılır:** Yazıtipini yeniden derledikten sonra `fonts/woff2/Reyk[slnt,wght].woff2` kopyasını `minisite/` altına da güncelleyin — README bunu özellikle uyarır

**Uygulama örneği.** Türkçe bir tabloda küçük harfler, rakamlar ve para tutarlarını aynı satırda karşılaştırın. Kalınlığı değiştirirken sütun genişliğinin değişip değişmediğini izleyin. Başlıkta iyi görünen ağırlık küçük açıklamalarda harf içlerini kapatabilir.

İlgili kaynak — [OFL.txt](https://github.com/nwah/Reyk/blob/a515c412cb86fc5ba0f924ed69aeec65b7b2f5bd/OFL.txt).

## Alternatifler
- **Inter** — olgun, her ekranda denenmiş nötr sans istiyorsan; değişken eksenleri ve Google Fonts'ta yerleşik, ama Reyk'in karakteri daha az
- **Roboto Flex / Google Fonts değişken seti** — çok eksenli (kalınlık+genişlik) esneklik ve kurumsal destek gerekiyorsa; Reyk'in eğim ekseni bu ailelerde standart değil
- **Geist Sans** — modern UI tipografisi ve paket ekosistemi istiyorsan; Reyk'in büyük x-yüksekliği daha yazısal bir duruş verir
- **IBM Plex Sans** — kurumsal ve çok-uçlu (font superfamily) aile, uzun destek geçmişi gerekiyorsa; Reyk tek tasarımcı iskeleti aşamasında

## Karar özeti
- ✅ **Kullan:** Büyük x-yüksekliğinin küçük boyda okunabilirliğini sevdiysen; OFL-1.1 ile özgürce gömmek ve değişken kalınlık/eğimden yararlanmak istiyorsan v1.000'i indirip dene.
- ❌ **Kullanma:** Google Fonts kabulü garantili, uzun destekli bir aileye hemen güveneceksen; 27 WARN'ın temizlenmesini ve kapsama/gözden geçirme turunun bitmesini beklemeyeceksen; ya da tek kişilik bir haftalık iskelete kritik projede bağlanacaksan.
