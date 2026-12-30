# DeskDive — Yapay zekâ ajanlarına ekran, fare ve klavye erişimi sağlayan Rust aracı

**Repo:** https://github.com/lymvista/DeskDive · **Dil:** Rust · **Lisans:** MIT OR Apache-2.0

## Ne işe yarar?
DeskDive ekran görüntülerini seçtiğiniz modele iletir ve masaüstü eylemlerini uygular. Kullanıcı ekrandaki panelden işlemi durdurabilir ve riskli adımları yerel olarak onaylayabilir.

Örnek yapılandırmada ikinci sürüm şema yer alıyor. Erişilebilirlik belgesi klavyeyle gezinmeyi, işaretleme alternatiflerini ve bilinen sınırları ayrı ele alıyor. Kendi uygulamanızdaki bir kontrolün adını okumakla o kontrolü fare kullanmadan etkinleştirmek için gereken izinleri ayrı değerlendirin. İlgili dosyalar — [deskdive.example.toml](https://github.com/lymvista/DeskDive/blob/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c/deskdive.example.toml) ve [ACCESSIBILITY.md](https://github.com/lymvista/DeskDive/blob/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c/ACCESSIBILITY.md).

**Kurulum notu.** [Cargo.toml](https://github.com/lymvista/DeskDive/blob/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c/Cargo.toml) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `Rust 1.89`. Bağımlılık bildiriminde `base64`, `clap`, `cosmic-text`, `crossterm` ve `csv` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/lymvista/DeskDive/tree/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c) GitHub tarafından listelenen 582 dosyanın 18 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `src/` (309), `tests/` (84) ve `site/` (79). `src/` altında en sık görülen uzantıların dağılımı 303 `.rs`, 5 `.m` ve 1 `.sh`. Test adlandırmasına uyan 78 kaynak dosyası arasında [tests/cli_suite.rs](https://github.com/lymvista/DeskDive/blob/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c/tests/cli_suite.rs) ve [tests/mcp_suite.rs](https://github.com/lymvista/DeskDive/blob/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c/tests/mcp_suite.rs) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 5 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/lymvista/DeskDive/blob/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c/.github/workflows/ci.yml) ve [.github/workflows/pages.yml](https://github.com/lymvista/DeskDive/blob/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c/.github/workflows/pages.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

Windows yakalama testlerinde yeni oturum ve kare havuzu açılması ayrıca ele alınmış. Bir pencereyi kapatıp aynı adla yeniden açtığınız denemede eski kareyi fark edebilmek için ikinci pencereye belirgin bir tarih etiketi koyun.

Bir düğmenin ekranda belirdiği anla tıklamayı kabul ettiği an arasında gecikme olabilir. İkinci denemeyi hemen göndermeden önce önceki eylemin pencerede durum değişikliği üretip üretmediğini inceleyin. Çift tıklama özellikle seçim listelerinde farklı bir komut anlamına gelebilir.

## Kullanım alanları
- Masaüstü uygulamasında form doldurmak.
- Bir çizim aracında taslak hazırlamak.
- Arayüz akışını test hesabıyla denemek.
- MCP istemcisine ekran erişimi eklemek.

## Avantajlar
- Yerel Ollama desteği var.
- Kontrol paneli ekran görüntülerinde gizlenir.
- Standart modda MCP yerel onayı veremez.
- Çevrimdışı sistem kontrolü sunar.

## Dezavantajlar
- Wayland için doğrulanmış destek görüntü yakalamayla sınırlı.
- Bulut modeli ekran içeriğini alır.
- Mikrofon açılırsa ses de iletilebilir.
- Yakalama süresi modelin yanıt süresini kapsamaz.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **6.810** · Fork: **768** · Açık issue/PR: **31** · Son commit: [2026-12-28](https://github.com/lymvista/DeskDive/commit/d2e175e0620d495cd08d168d7fea26f5af0ca343) · Son sürüm: [v0.5.2](https://github.com/lymvista/DeskDive/releases/tag/v0.5.2) (2026-12-26) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/lymvista/DeskDive)
- Değerlendirme (2026-12-28): aktif

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/lymvista/DeskDive/commits/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c/) 2026-12-25 ile 2026-12-29 arasındaki 5 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-29 · 68349a8](https://github.com/lymvista/DeskDive/commit/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c) — 1 dosyada 37 satır eklenmiş, 0 satır silinmiş. Değişen dosyalar — `src/desktop/win32/wgc.rs`.

- [2026-12-29 · a6a16a8](https://github.com/lymvista/DeskDive/commit/a6a16a8c1bbdec9ef2fcded2901421fbdaab50ca) — 2 dosyada 35 satır eklenmiş, 0 satır silinmiş. Değişen dosyalar — `src/mcp.rs` ve `skills/deskdive/SKILL.md`.

- [2026-12-29 · ef81fd9](https://github.com/lymvista/DeskDive/commit/ef81fd95f401e69b364c68e28de1c52aa4de9f9d) — 3 dosyada 488 satır eklenmiş, 5 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `src/connect/tests.rs` ve `tests/cli_suite.rs`.

## Best practices

**Ekran değiştiğinde ne olur?**

DeskDive ile açık pencere listesini kullanırken aynı isimli iki belge ve sonradan açılan bir kaydetme penceresi iyi bir başlangıç örneğidir. Bir ekran görevini değerlendirirken gözlem, karar ve uygulama anlarını ayrı kaydedin. Örneğin bir liste ilk açıldığında satırlar boş olabilir. Metin geldikten sonra yeni bir satır başa eklenirse seçim bir sıra aşağı kayar. Ajanın ilk görüntüye göre doğru görünen kararı son görüntüde yanlış olabilir. Böyle bir denemede başarı koşulunu hedefin sıra numarasıyla tanımlamak yerine işlem sonunda görünmesi gereken içeriği yazın.

Ekran görüntüsüne göre karar veren bir araçla erişilebilirlik ağacını kullanan yolun aynı öğeye ulaşıp ulaşmadığını karşılaştırın. Özel çizilmiş bir düğme görüntüde kolay seçilirken programatik adı bulunmayabilir. Tersine, iki aynı simgeyi ayıran açıklama yalnız erişilebilirlik bilgisinde yer alabilir. Sorun kaydına pencere boyutunu, işletim sistemini ve öğenin kullanıcıya nasıl göründüğünü ekleyin. Paylaşacağınız örnek ekranı gerçek belgeler yerine sahte içerikle yeniden kurun. Böylece başka biri aynı ayrımı kişisel bilgilerinizi görmeden sınayabilir.

- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Model bağlamadan deskdive self-check çalıştırın.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Ollama adresini 127.0.0.1 ile sınırlandırın.
- **Senaryo:** Deneme → **Nasıl kullanılır:** Boş bir belgede durdurma düğmesini sınayın.

**Uygulama örneği.** İki boş düzenleyicide aynı adlı bir düğme bulunsun. Ajana yalnızca soldaki belgeye deneme sözcüğü yazmasını söyleyin. Gözlem ile işlem arasına pencere değişimi girdiğinde eski koordinat artık başka hedefe denk gelebilir. Başarıyı dönen işlem sayısıyla ölçmek yerine iki belgenin son içeriğini okuyun. Sağdaki belgede tek harf değişmesi bile hedef seçiminin güvenilir olmadığını gösterir.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/lymvista/DeskDive/blob/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CONTRIBUTING.md](https://github.com/lymvista/DeskDive/blob/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c/CONTRIBUTING.md) ve [SECURITY.md](https://github.com/lymvista/DeskDive/blob/68349a83f7df0d822dd96dd9ac20d9a7d2ed553c/SECURITY.md).

## Alternatifler
Tek bir web formu için Playwright öğe adlarını ve bekleme koşullarını açıkça tanımlamanıza izin verir. Tarayıcıdan dosya seçiciye, oradan masaüstü uygulamasına geçilen bir işte bu sınır değişir. DeskDive seçiminin maliyetini değerlendirirken uygulamalar arası geçişlerin sıklığını ve yanlış hedefe tıklamanın sonuçlarını birlikte tartın.

- Playwright — Tarayıcıya özgü tekrarlanabilir testler için.
- Hammerspoon — macOS üzerinde sabit kısayollar için.

## Karar özeti
- ✅ **Kullan:** Masaüstü ajanını gözetim altında çalıştıracaksanız.
- ❌ **Kullanma:** Wayland üzerinde doğrulanmış yerel giriş desteği gerekiyorsa.
