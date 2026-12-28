# dsh-theme-plugin — DSH web arayüzü için 5 hazır paletli, 70+ türetilmiş token üreten tema stüdyosu

**Repo:** https://github.com/BeiZi6/dsh-theme-plugin · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
DSH'nin servis ettiği her `index.html` dosyasına bir `<style>` bloğu enjekte ederek renk paletini ve fontlarını değiştiriyor; ayrıca **Ayarlar → Theme Studio** altına canlı bir düzenleyici ekliyor. Arka plan, ön plan ve vurgu rengiyle bir kontrast değerinden 70'ten fazla anlamsal token (kenarlıklar, katmanlar, kaydırma çubuğu, kod blokları, baloncuklar, kenar çubuğu durumları) türetiyor. Beş hazır palet var: `stock`, `codex-warm`, `nord`, `solarized`, `graphite`; `custom` ile sıfırdan palet kurulabiliyor.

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

## Best practices
- **Yedekle:** Kurmadan önce `cp ~/.dsh/profiles/web/cordis.patch.yml ~/.dsh/profiles/web/cordis.patch.yml.bak`.
- **Kurulum:** `dsh plugin --profile web add github:BeiZi6/dsh-theme-plugin` → `dsh web` ile yeniden başlat → Ayarlar → Theme Studio.
- **Ayar yeri:** Değişiklikleri GUI'den yapın; GUI seçimleri `cordis.patch.yml` değerlerini ezer, ikisini aynı anda kurcalamak kafa karıştırır.
- **Kontrast:** 60-80 aralığında tutun; 40'ın altında kenarlıklar ve ipucu kutuları kaybolur.

## Alternatifler
- DSH'nin yerleşik teması (sistem / açık / koyu) — sıfır risk, sadece üç seçenek.
- `dsh-skin` — daha çok hazır palet, duvar kağıdı ve maskot; ama açık bir uyumluluk sorunu var.
- `dsh-anthropic-fonts` — yalnızca tipografi değişsin istiyorsanız daha dar ve daha güncel.

## Karar özeti
- ✅ **Kullan:** Nord/Solarized gibi bir paleti hızlıca denemek veya marka rengini `cordis.patch.yml` ile sabitlemek istiyorsanız.
- ✅ **Kullan:** Yarı saydam kenar çubuğu ve font değişimini tek eklentide istiyorsanız, test/CI olmadığını bilerek.
- ❌ **Kullanma:** Uzun ömürlü, bakımlı bir tema altyapısı arıyorsanız; 0 test, 0 release ve üç aylık sessizlik var.
- ❌ **Kullanma:** DSH 0.2+ uyumluluğunun belgelenmiş olması gerekiyorsa; `engines.dsh` beyanı yok.
