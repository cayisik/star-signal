# dsh-skill-picker — DSH giriş kutusuna kurulu becerileri arayan ⚡ paneli ekleyen eklenti

**Repo:** https://github.com/a735624258/dsh-skill-picker · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
DSH Web/Desktop giriş kutusunun yanına ⚡ düğmesi ekliyor; tıklayınca kurulu beceriler açıklamalarıyla listeleniyor. Seçilen beceri taslağa resmi `/beceri-adı` hareketiyle ekleniyor; yükleme ve çalıştırmayı DSH'nin kendi `agent/pre-step` mekanizması yapıyor. Becerileri önce resmi host API'sinden (`remote.skills.list`), olmazsa `<çalışma alanı>/.dsh/skills`, `.agents/skills`, `~/.dsh/skills` ve `~/.agents/skills` dizilerini tarayarak buluyor. `user-invocable: false` olanları listelemiyor, sembolik bağlantıları takip ediyor.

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
- **Canlı (2026-12-03):** Yıldız: **46** · Fork: **7** · Açık issue/PR: **6** · Son push: 2026-10-27 · Son sürüm: **v0.5.29** (2026-10-27)
- Son commit: **27 Ekim 2026** · Yıldız: **43** · Açık issue: **1** (0 issue + 1 PR) · Son sürüm: **v0.5.29 (27 Ekim 2026)**, toplam 13 release
- Değerlendirme: **aktif** — son sürüm 9 gün önce ve 12 issue kapatılmış; ancak açık PR ve tek kişilik bakım temposu yavaş.

## Best practices
- **Senaryo:** Kurulum → **Nasıl kullanılır:** `dsh plugin --profile web add dsh-skill-picker@0.5.29`; `dsh web`'i yeniden başlat, tarayıcıda `Ctrl+F5`. Çıplak ad yerine sürüm pinle.
- **Senaryo:** Beceri düzeni → **Nasıl kullanılır:** proje becerilerini `<çalışma alanı>/.dsh/skills`, kişisel olanları `~/.dsh/skills` altında tut; ortak set için `.agents/skills` kullan.
- **Senaryo:** Görünürlük → **Nasıl kullanılır:** panelde görünmesini istemediğin iç becerilere `user-invocable: false` ekle; kapatılanları "已关闭 N" bölümünden geri aç.
- **Senaryo:** Mobil → **Nasıl kullanılır:** `dsh-pocket` ile birlikte kur; yalnızca birini kurarsan "oturum değiştirince odak çalma" veya "imleç geri dönmüyor" sorunu çıkar.
- **Senaryo:** Güncelleme sonrası ⚡ kayboldu → **Nasıl kullanılır:** `dsh --profile web --dump-config` ve log'da `skipping profile bundle` ara; peer aralığını ve build çıktısını kontrol et.

## Alternatifler
- **Resmi `/` tamamlama** — birkaç beceri varsa ve isimleri akıldaysa yeterli.
- **Elle `/beceri-adı` yazmak** — sıfır risk, sıfır kurulum.
- **DSH'nin resmi beceri arayüzü** — yalnızca kurulu olanları görmek için.
- **Beceri sayısını azaltmak/klasörlemek** — kalabalığın kök nedenini çözer.

## Karar özeti
- ✅ **Kullan:** Çok sayıda beceri kuruyorsan, isimleri hatırlamakta zorlanıyorsan ve mobil/masaüstü arasında ortak sabitleme istiyorsan.
- ❌ **Kullanma:** DSH'yi çok sık yükseltiyorsan; özel beceri dizini kullanıyorsan; minimum bağımlılıkla çalışmak istiyorsan.
