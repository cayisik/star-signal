# ACE-Music-V1-Flash — Metin ve şarkı sözlerinden yerel müzik üretimi

**Repo:** https://github.com/ACE-Music/ACE-Music-V1-Flash · **Dil:** JavaScript · **Lisans:** Apache-2.0 (kod); model ağırlıkları ayrı topluluk lisansında

## Ne işe yarar?
ACE Music V1 Flash, kısa bir tarif ve isteğe bağlı sözlerden vokalli veya enstrümantal şarkı üreten, kendi bilgisayarında çalışan bir müzik modelidir. En çok 10 dakikalık, 48 kHz stereo parça üretir ve şarkı yazılırken dinlemeye başlarsın. Masaüstü uygulaması, web sayfası, komut satırı, HTTP API ve ajan becerisi olarak gelir. Beğenmediğin bölümü yeniden yazdırabilir, melodiyi nota olarak düzenleyebilir, sesi parçalara ayırabilir veya klip hazırlayabilirsin.

Modelin farkı "döngülü" yapısında: 24 katmanlı Qwen3.5 2B'nin ortadaki 8 katmanı her adımda iki kez çalışıyor. Böylece küçük model, bellek istemeden daha derinmiş gibi davranıyor. İlk çalıştırma arka planda bir servis başlatır ve `http://127.0.0.1:23765` adresindeki sayfada parçayı daha üretilirken çalar. Aynı program klip, kapak görseli ve çok kanallı düzenleyici de içerir.

## Kullanım alanları
- Şarkı fikrini vokalli demoya dönüştürmek.
- Podcast, oyun veya video için özgün müzik taslağı hazırlamak.
- Şarkının yalnız birkaç saniyesini yeniden ürettirmek (`acemusic replace`).
- Aynı şarkıyı başka türde veya tempoda denemek (`acemusic remix`).
- Vokal, davul ve bası ayırıp kendi müzik programında düzenlemek.
- Ajanın veya kendi uygulamanın yerel API üzerinden müzik üretmesini sağlamak.
- Dinlerken tür ve ruh hâlini değiştiren kesintisiz çalma listesi üretmek (Spin).
- Şarkıdan 41 temadan biriyle dikey veya yatay klip çıkarmak.

## Avantajlar
- **Yerelde ve hızlı:** proje, 3 dakika 40 saniyelik şarkının 55 saniyede bittiğini; ilk sesin RTX 5090'da 4,4, M5 Max'te 10,7 saniyede geldiğini bildiriyor.
- **Geniş donanım desteği:** Apple silicon, NVIDIA, AMD, Vulkan ve CPU yolları var; 8 GB ekran kartı için ayrı düşük bellek kipi bulunuyor.
- **Düzenlenebilir süreç:** şarkıyı baştan almadan bölüm değiştirebilir, ABC notasyonunda melodi ve akorla oynayabilirsin.
- **Çok dilli:** 30 dilde vokal bildiriliyor.
- **Kendi testlerinde güçlü:** WildSongBench'te 83,28 ile karşılaştırılan açık modellerin önünde; yalnız Mureka 9 (83,94) daha yüksek. Bu, geliştiricinin kendi ölçümü.
- **Üretilen şarkıda hak iddia etmiyor:** lisans çıktıların sorumluluğunu ve kullanımını sana bırakıyor.
- **Planı önce görürsün:** tempo, ton, ölçü ve süreyi ses üretmeden düzenleyip JSON olarak saklayabilirsin.
- **200 hazır örnek var:** `acemusic examples` listesiyle nasıl tarif yazılacağını dinleyerek öğrenirsin.

## Dezavantajlar
- **Ağırlıklar tam serbest değil:** yıllık geliri 500 bin doları aşan kuruluş ayrı yazılı lisans almalı. Ana işi müzik üretmek olan bir hizmet sunmak, gelirden bağımsız olarak izin istiyor.
- **Bağlantı zorunluluğu:** modeli başkalarına sunduğun ürünün müzik ekranında "ACE Music" yazısı acemusic.ai'ye bağlı olarak görünmeli. Tek tek ses dosyalarına eklemen gerekmiyor.
- **Çıktıyla model eğitemezsin:** lisans, şarkıların başka bir yapay zekâ modelini eğitmek için kullanılmasını yasaklıyor.
- **Yer ve bellek ister:** model dosyaları yaklaşık 13 GB; 8 GB kart yalnız aşamalı kipte çalışıyor ve bellek hatası bildirimleri açık.
- **Windows'ta pürüzler var:** ısınma hatası ([#336](https://github.com/ACE-Music/ACE-Music-V1-Flash/issues/336)) ve söz yazma modelinin çökmesi ([#350](https://github.com/ACE-Music/ACE-Music-V1-Flash/issues/350)) bildirilmiş.
- **Sonuç kararlı değil:** sessiz bölümlerde vızıltı, bölümün erken bitmesi ve tutarsız üretim için açık kayıtlar bulunuyor.
- **Telif garantisi yok:** ses taklidi, cover ve sözlerin haklarını sen kontrol etmelisin.
- **Mac ilk açılışta engelleyebilir:** uygulama doğrulanamazsa güvenlik ayarından elle izin gerekir; yalnız resmî sürümü indir.
- **Karşılaştırma dinleyici yerine puana dayanıyor:** SongBench ve Q3O gibi ölçümler otomatik; Türkçe sözlerde telaffuzu kendin dinlemelisin.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **8.379** · Fork: **483** · Açık issue/PR: **69** · Son commit: [2026-12-30](https://github.com/ACE-Music/ACE-Music-V1-Flash/commit/340bf2c0946e80950cea51f3fda30b63469ddf6a) · Son sürüm: [v0.4.3](https://github.com/ACE-Music/ACE-Music-V1-Flash/releases/tag/v0.4.3) (2026-12-28) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/ACE-Music/ACE-Music-V1-Flash)
- Değerlendirme (2026-12-30): **çok aktif, erken sürüm** — 11 Aralık 2026'da açıldı, 0.x sürümünde ve düzeltmeler hızlı geliyor. Açık kayıt sayısının yüksekliği hem ilgiyi hem kurulum sorunlarını yansıtıyor. Belgeler ve lisans okundu, model çalıştırılmadı; hız ve kalite sayıları projenin beyanıdır.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Kurmadan önce çevrimiçi sürümü dinle. Yerelde hazır örnekle başla (`acemusic run --example 009 -o duet.flac`), sonra kendi tarifine geç.
- **Senaryo:** Zayıf ekran kartı → **Nasıl kullanılır:** 8 GB kartta aşamalı kipi kullan, önce kısa bir nakarat üret ve `acemusic profile` ile kendi makineni ölç.
- **Senaryo:** Bölüm düzeltmek → **Nasıl kullanılır:** Şarkıyı baştan üretme; `acemusic replace SARKI --from 28 --to 33` ile yalnız sorunlu yeri yenile.
- **Senaryo:** Ticari ürün → **Nasıl kullanılır:** Yayından önce gelir eşiğini, hizmet türünü ve bağlantı koşulunu lisans metninden kontrol et; şirket adına hukuk görüşü al.
- **Senaryo:** Yayınlanacak şarkı → **Nasıl kullanılır:** Tarif, tohum (seed) ve sürümü JSON olarak sakla; sözlerin ve referans sesin hakkını belgeleyip sonucu kulaklıkla baştan sona dinle.
- **Senaryo:** Kendi donanımın → **Nasıl kullanılır:** Satın almadan önce tabloya bak: hız RTX 5090'da sesin 8 katı, 16 GB Radeon'da yalnız 1,2 katı.
- **Senaryo:** Türkçe vokal → **Nasıl kullanılır:** Aynı sözleri üç farklı başlangıç sayısıyla üret, ğ, ı ve ö seslerini dinle; en iyi sürümü bölüm düzenleme ile onar.

## Alternatifler
- **music-skill** — Vokal gerekmiyor, her notasını MIDI olarak düzenleyebileceğin enstrümantal müzik istiyorsan.
- **Suno** — Kurulum yapmadan bulutta şarkı üretmek istiyorsan.
- **MusicGen** — Araştırma için küçük ve iyi bilinen bir açık model yetiyorsa.
- **YuE2** — Aynı testte ikinci sıradaki açık modeli kendi tarifinle karşılaştırmak istiyorsan.

## Karar özeti
- ✅ **Kullan:** Uygun ekran kartın veya Apple silicon Mac'in varsa ve vokalli taslakları yerelde üretip bölüm bölüm düzeltmek istiyorsan.
- ❌ **Kullanma:** Müzik üretim hizmeti kuracaksan, geliri 500 bin doları aşan bir şirkette lisans almadan kullanacaksan veya ilk denemede kusursuz kayıt bekliyorsan.
