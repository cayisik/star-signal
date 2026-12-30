# dsh-skill-picker — DSH giriş kutusuna kurulu becerileri arayan ⚡ paneli ekleyen eklenti

**Repo:** https://github.com/a735624258/dsh-skill-picker · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
DSH Web/Desktop giriş kutusunun yanına ⚡ düğmesi ekliyor; tıklayınca kurulu beceriler açıklamalarıyla listeleniyor. Seçilen beceri taslağa resmi `/beceri-adı` hareketiyle ekleniyor; yükleme ve çalıştırmayı DSH'nin kendi `agent/pre-step` mekanizması yapıyor. Becerileri önce resmi host API'sinden (`remote.skills.list`), olmazsa `<çalışma alanı>/.dsh/skills`, `.agents/skills`, `~/.dsh/skills` ve `~/.agents/skills` dizilerini tarayarak buluyor. `user-invocable: false` olanları listelemiyor, sembolik bağlantıları takip ediyor.

**Kurulum notu.** [package.json](https://github.com/a735624258/dsh-skill-picker/blob/8568c0d7311d2c3e35ef964cd7cafaffe25084ed/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `node >=22`. Bağımlılık bildiriminde `pinyin-pro` yer alıyor. Paketin tanımladığı betikler arasında `build` ve `test` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/a735624258/dsh-skill-picker/tree/8568c0d7311d2c3e35ef964cd7cafaffe25084ed) GitHub tarafından listelenen 42 dosyanın 9 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `src/` (15), `test/` (12) ve `docs/` (2). `src/` altında en sık görülen uzantıların dağılımı 14 `.js` ve 1 `.jsx`. Test adlandırmasına uyan 12 kaynak dosyası arasında [test/shortcut.test.mjs](https://github.com/a735624258/dsh-skill-picker/blob/8568c0d7311d2c3e35ef964cd7cafaffe25084ed/test/shortcut.test.mjs) ve [test/skill-ops.test.mjs](https://github.com/a735624258/dsh-skill-picker/blob/8568c0d7311d2c3e35ef964cd7cafaffe25084ed/test/skill-ops.test.mjs) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor.

## Kullanım alanları
- 50+ beceri kurulu olduğunda isim hatırlamadan seçmek.
- Çince, pinyin (`jiyi`, `ji yi`, `jy`) veya İngilizce aramak.
- Sık kullanılan becerileri sabitlemek, son kullanılanları öne almak.
- Mobil tarayıcıda klavye olmadan beceri seçmek.
- Kullanılmayan becerileri kapatmak; yedekten geri açmak.
- Ekip çalışma alanında proje ve kişisel beceri setini ayırmak.

## Avantajlar
- **Resmi mekanizmayı bozmuyor:** `/` tamamlamasına ek olarak çalışıyor; beceriyi yükleme işini DSH'ye bırakıyor, ajan koduna dokunmuyor.
- **Üç dilli arama:** `pinyin-pro` ile pinyin, Çince ve İngilizce; isim ve açıklama birlikte aranıyor.
- **Tutarlı durum:** sabitleme ve son kullanılanlar Web, Desktop ve mobil arasında aynı; klavye ile `↑↓` / `Enter` / `Esc`.
- **Güvenlik önlemleri:** yönetim rotaları `x-dsh-skill-picker: 1` başlığı ister, istemci yalnızca beceri adı gönderir, yol bilinen kökün tek katında olmalı; "sil" fiilen `$DSH_HOME/skill-backups/`'a taşır.
- **Test ve i18n:** 88 test, 13 release, `locale/en.json` + `locale/zh.json`; MIT.
- **Hata toleransı:** host API yoksa tarama fallback'i, slot yoksa sessiz atlama; panel tümden çökmüyor.

## Dezavantajlar
- **Kırılgan entegrasyon:** resmi `/` kaynağını çalışma zamanında devralıyor; DSH'nin iç API'si veya DOM'u değişince kırılıyor. Geçmişte 0.1.7 geçişinde #9 ve #11 açılmış.
- **Kurulum/paketleme sorunları:** Electron `app.asar` ve paylaşımlı `node_modules` düzenlerinde yol bulma hatası geçmişi var (#7, #8, #14).
- **Özel dizin yok:** `customSkillDirs` desteklenmiyor; becerilerini standart dışı yerde tutanlar panelde göremez.
- **Kurulum sürtünmesi:** kaynaktan kurulumda `npm run build` şart (client bundle `__ModuleLoader__` bekliyor); link modu tek başına yetmiyor.
- **Geniş peer aralığı:** `^0.1.0-rc.6 || >=0.2.0-rc.1 <1.0.0-0` bilinçli; tablo 0.2.0-rc.2'ye kadar uyumlu diyor, 1.0+ için yeniden doğrulama gerekiyor.
- **Tek ana geliştirici:** 3 katkıcı kaydının ikisi aynı hesap; açık PR (Rusça çeviri) 13 Ekim'den beri bekliyor; TUI desteği yok, yalnızca web/desktop.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **46** · Fork: **7** · Açık issue/PR: **11** · Son commit: **2026-12-14** · Son sürüm: **v0.5.30** (2026-12-06) · Son push: 2026-12-14 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-14, son sürüm v0.5.30 (2026-12-06); açık issue/PR 6'dan 11'e çıktı ama haftalık bakım sürüyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/a735624258/dsh-skill-picker/commits/8568c0d7311d2c3e35ef964cd7cafaffe25084ed/) 2026-10-01 ile 2026-12-26 arasındaki 9 ayrı güne dağılıyor. Bunların 4 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-26 · 8568c0d](https://github.com/a735624258/dsh-skill-picker/commit/8568c0d7311d2c3e35ef964cd7cafaffe25084ed) — 2 dosyada 19 satır eklenmiş, 13 satır silinmiş. Değişen dosyalar — `README.ru.md` ve `README.md`.

- [2026-12-26 · 2f6a760](https://github.com/a735624258/dsh-skill-picker/commit/2f6a76062912d460f7f8feae8592a8a6f48c587c) — 19 dosyada 1809 satır eklenmiş, 582 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `lib/client.js` ve `package-lock.json`.

## Best practices
- **Senaryo:** Kurulum → **Nasıl kullanılır:** `dsh plugin --profile web add dsh-skill-picker@0.5.29`; `dsh web`'i yeniden başlat, tarayıcıda `Ctrl+F5`. Çıplak ad yerine sürüm pinle.
- **Senaryo:** Beceri düzeni → **Nasıl kullanılır:** proje becerilerini `<çalışma alanı>/.dsh/skills`, kişisel olanları `~/.dsh/skills` altında tut; ortak set için `.agents/skills` kullan.
- **Senaryo:** Görünürlük → **Nasıl kullanılır:** panelde görünmesini istemediğin iç becerilere `user-invocable: false` ekle; kapatılanları "已关闭 N" bölümünden geri aç.
- **Senaryo:** Mobil → **Nasıl kullanılır:** `dsh-pocket` ile birlikte kur; yalnızca birini kurarsan "oturum değiştirince odak çalma" veya "imleç geri dönmüyor" sorunu çıkar.
- **Senaryo:** Güncelleme sonrası ⚡ kayboldu → **Nasıl kullanılır:** `dsh --profile web --dump-config` ve log'da `skipping profile bundle` ara; peer aralığını ve build çıktısını kontrol et.

**Uygulama örneği.** Aynı isimli bir proje becerisiyle kullanıcı becerisini ayırt etmek için açıklamaya farklı deneme sözcükleri ekleyin. Panelde seçim yaptıktan sonra girişe hangi yolun eklendiğini okuyun. Yeniden başlatmadan önce ve sonra listeyi karşılaştırarak eski kaydın önbellekten gelip gelmediğini anlayabilirsiniz.

İlgili kaynak — [docs/extensions.md](https://github.com/a735624258/dsh-skill-picker/blob/8568c0d7311d2c3e35ef964cd7cafaffe25084ed/docs/extensions.md).

## Alternatifler
- **Resmi `/` tamamlama** — birkaç beceri varsa ve isimleri akıldaysa yeterli.
- **Elle `/beceri-adı` yazmak** — sıfır risk, sıfır kurulum.
- **DSH'nin resmi beceri arayüzü** — yalnızca kurulu olanları görmek için.
- **Beceri sayısını azaltmak/klasörlemek** — kalabalığın kök nedenini çözer.

## Karar özeti
- ✅ **Kullan:** Çok sayıda beceri kuruyorsan, isimleri hatırlamakta zorlanıyorsan ve mobil/masaüstü arasında ortak sabitleme istiyorsan.
- ❌ **Kullanma:** DSH'yi çok sık yükseltiyorsan; özel beceri dizini kullanıyorsan; minimum bağımlılıkla çalışmak istiyorsan.
