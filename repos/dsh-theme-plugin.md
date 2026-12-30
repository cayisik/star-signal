# dsh-theme-plugin — DSH web arayüzü için 5 hazır paletli, 70+ türetilmiş token üreten tema stüdyosu

**Repo:** https://github.com/BeiZi6/dsh-theme-plugin · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
DSH'nin servis ettiği her `index.html` dosyasına bir `<style>` bloğu enjekte ederek renk paletini ve fontlarını değiştiriyor; ayrıca **Ayarlar → Theme Studio** altına canlı bir düzenleyici ekliyor. Arka plan, ön plan ve vurgu rengiyle bir kontrast değerinden 70'ten fazla anlamsal token (kenarlıklar, katmanlar, kaydırma çubuğu, kod blokları, baloncuklar, kenar çubuğu durumları) türetiyor. Beş hazır palet var: `stock`, `codex-warm`, `nord`, `solarized`, `graphite`; `custom` ile sıfırdan palet kurulabiliyor.

**Kurulum notu.** [package.json](https://github.com/BeiZi6/dsh-theme-plugin/blob/b3e7e143532c4b6df71da753d2336bb018949d2a/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `node >=22.19.0`. Bağımlılık bildiriminde `@deepseek-ai/schemastery` yer alıyor.

## Kullanım alanları
- Nord / Solarized / Graphite gibi tanıdık paletleri tek tıkla denemek
- Kurumsal marka rengini `accent` olarak verip açık/koyu iki palet üretmek
- Yarı saydam (buzlu) kenar çubuğu açmak
- `cordis.patch.yml` ile ekibi aynı görünüme sabitlemek

## Avantajlar
- Resmî dikişleri kullanıyor: host tarafı `webServer.tapIndex`, tarayıcı tarafı `ctx.theme.overrideTokens`. Satıcı dosyası yamalanmıyor.
- Üç renkten 70+ token türetmek, tek tek token yazmaktan çok daha az bakım gerektiriyor; durum renkleri (başarı/hata/uyarı) stok anlamını koruyor.
- Seçiciler `html body` / `html body[data-ds-dark-theme]` yazılmış; temanın statik CSS değişkenlerini özgüllükle geçiyor.
- Hem GUI hem yapılandırma dosyası destekli; GUI seçimleri öncelikli ve `localStorage`'da kalıcı.
- Yarı saydam kenar çubuğu gerçek `--dsw-specific-sidebar-fill` değişkeni üzerinden; sahte bir kaplama değil.

## Dezavantajlar
- **Çok küçük ve tek kişilik:** 4 yıldız, 1 fork, 1 katkıcı, 23 KB depo, `0.1.0` sürüm, sıfır release, sıfır issue, sıfır test ve CI. Herhangi bir regresyonu yakalayacak ağ yok.
- **Durgun:** son commit 14 Ağustos 2026; o günden beri değişiklik yok. DSH 0.2'de tipografi token'ları değişti (kardeş eklenti `dsh-anthropic-fonts` bunu README'sinde anlatıyor); bu eklentinin `engines.dsh` beyanı bile yok, yalnızca `node >= 22.19` var.
- README "resmî registry'den kurun" diyor ama verdiği komut `github:BeiZi6/dsh-theme-plugin`; npm'e yayınlanmış bir sürüm olduğuna dair kanıt yok.
- Host her `index.html` yanıtına stil enjekte ediyor ve yapılandırma değerlerini şablona gömüyor; profil yapılandırmasının güvenilir olduğu varsayımına dayanıyor.
- `stock` presetinde renk kontrolleri devre dışı; "her şeyi özelleştir" beklentisiyle gelen kullanıcı yanılabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **4** · Fork: **1** · Açık issue/PR: **0** · Son commit: **2026-08-14** · Son sürüm: **yok** · Son push: 2026-08-14 · Arşiv: hayır
- Değerlendirme (2026-12-22): **durgun** — Son commit ve son push 2026-08-14, sürüm yayınlanmamış (package.json 0.1.0); 4 yıldız/1 fork ile küçük deneysel proje ve dört aydır hiç dokunulmamış.

**Geliştirme geçmişi.** [Ana dalda incelenen 6 kayıt](https://github.com/BeiZi6/dsh-theme-plugin/commits/b3e7e143532c4b6df71da753d2336bb018949d2a/) aynı güne (2026-08-14) ait. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. İlk yükleme sırasında yapılan düzeltmeler, kullanıcıların daha sonra bildireceği hatalara ne kadar hızlı yanıt verileceğini göstermiyor.

- [2026-08-14 · b3e7e14](https://github.com/BeiZi6/dsh-theme-plugin/commit/b3e7e143532c4b6df71da753d2336bb018949d2a) — 2 dosyada 126 satır eklenmiş, 0 satır silinmiş. Değişen dosyalar — `README.zh-CN.md` ve `README.md`.

- [2026-08-14 · 7ac323f](https://github.com/BeiZi6/dsh-theme-plugin/commit/7ac323f6b5651282c2120702636b9a5779101d08) — 1 dosyada 81 satır eklenmiş, 50 satır silinmiş. Değişen dosyalar — `README.md`.

- [2026-08-14 · 50526cd](https://github.com/BeiZi6/dsh-theme-plugin/commit/50526cd4521c5ff35eed769382869ee601155aaa) — 1 dosyada 4 satır eklenmiş, 20 satır silinmiş. Değişen dosyalar — `README.md`.

## Best practices

**Arayüzü farklı koşullarda sınama**

Theme Studio içinde denediğiniz paletin başlangıç değerlerini saklayarak türetilen renkleri aynı temelle karşılaştırın. Önce sistemin varsayılan yazı ve ekran ölçeğiyle küçük bir örnek kaydedin. Ardından yalnızca bir ayarı değiştirin. Yakınlaştırma, pencere genişliği ve giriş yöntemi aynı anda değişirse hatanın hangi koşulda ortaya çıktığını anlamak güçleşir. Bir ikinci ekrana geçerken işletim sisteminin kendiliğinden değiştirdiği ölçek değerlerini de not alın. Ekran görüntüsünü paylaşırken fiziksel piksel sayısıyla uygulamanın kullandığı mantıksal genişliği ayırın.

Önce hazır paleti uygulayıp sayfayı yenileyin. Ardından aynı tercihi dosyada ve grafik arayüzünde farklı değerlere ayarladığınız bir deneme profili oluşturun. Başlangıçta hangi rengin seçildiğini not edin. Profil taşırken yalnız yapılandırma dosyasını kopyalamak beklediğiniz görünümü vermeyebilir. Ana arayüz güncellendiğinde en çok kullanılan üç öğeyi kontrol etmek için kısa bir liste tutun. Özellikle seçili sekme, bağlam menüsü ve hata iletisi aynı renk değişkeninden türeyebilir.

- **Yedekle:** Kurmadan önce `cp ~/.dsh/profiles/web/cordis.patch.yml ~/.dsh/profiles/web/cordis.patch.yml.bak`.
- **Kurulum:** `dsh plugin --profile web add github:BeiZi6/dsh-theme-plugin` → `dsh web` ile yeniden başlat → Ayarlar → Theme Studio.
- **Ayar yeri:** Değişiklikleri GUI'den yapın; GUI seçimleri `cordis.patch.yml` değerlerini ezer, ikisini aynı anda kurcalamak kafa karıştırır.
- **Kontrast:** 60-80 aralığında tutun; 40'ın altında kenarlıklar ve ipucu kutuları kaybolur.

**Uygulama örneği.** Vurgu rengini değiştirince seçili sekme, devre dışı düğme ve hata uyarısını aynı ekranda karşılaştırın. Türetilmiş tonlar açık zeminde ayrışırken koyu zeminde birleşebilir. Paleti paylaşmadan önce klavyeyle gezinip odak çizgisinin her panelde görünür kaldığını doğrulayın.

İlgili kaynak — [client.js](https://github.com/BeiZi6/dsh-theme-plugin/blob/b3e7e143532c4b6df71da753d2336bb018949d2a/client.js).

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/BeiZi6/dsh-theme-plugin/blob/b3e7e143532c4b6df71da753d2336bb018949d2a/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık.

## Alternatifler
- DSH'nin yerleşik teması (sistem / açık / koyu) — sıfır risk, sadece üç seçenek.
- `dsh-skin` — daha çok hazır palet, duvar kağıdı ve maskot; ama açık bir uyumluluk sorunu var.
- `dsh-anthropic-fonts` — yalnızca tipografi değişsin istiyorsanız daha dar ve daha güncel.

## Karar özeti
- ✅ **Kullan:** Nord/Solarized gibi bir paleti hızlıca denemek veya marka rengini `cordis.patch.yml` ile sabitlemek istiyorsanız.
- ✅ **Kullan:** Yarı saydam kenar çubuğu ve font değişimini tek eklentide istiyorsanız, test/CI olmadığını bilerek.
- ❌ **Kullanma:** Uzun ömürlü, bakımlı bir tema altyapısı arıyorsanız; 0 test, 0 release ve üç aylık sessizlik var.
- ❌ **Kullanma:** DSH 0.2+ uyumluluğunun belgelenmiş olması gerekiyorsa; `engines.dsh` beyanı yok.
