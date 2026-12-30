# re-pixel — Yerel çalışan fotoğraf büyütme ve onarım uygulaması

**Repo:** https://github.com/juansebsol/re-pixel · **Dil:** Rust · **Lisans:** MIT / Apache-2.0

## Ne işe yarar?
RePixel, fotoğrafları kendi bilgisayarında büyüten ve onaran ücretsiz bir uygulamadır. Bulanık fotoğraf, web görseli, çizim ve metin için ayrı modeller sunar; yüz onarma, toz-çizik temizleme ve siyah-beyaz renklendirme de var. Çok sayıda görseli sıraya koyup PNG veya JPEG olarak kaydedebilirsin. Asıl dosyanın üzerine yazmaz.

## Kullanım alanları
- Eski aile fotoğraflarını onarmak.
- Düşük çözünürlüklü ürün görsellerini büyütmek.
- Taranmış metin ve ekran görüntüsünü netleştirmek.
- Çizimi baskı boyutuna getirmek.
- Bir klasörü aynı ayarla topluca işlemek.

## Avantajlar
- **Yerel ve hesapsız:** fotoğraf buluta gönderilmez.
- **İşe göre model:** fotoğraf, çizim, metin, sıkıştırma ve yüz için ayrı seçenekler var.
- **Karşılaştırma görünümü:** özgün ve işlenmiş kareyi yan yana inceleyebilirsin.
- **Büyük görsel desteği:** parçalara bölerek işler, istediğinde durur.
- **Komut satırı ve hazır ayar** toplu işi kolaylaştırır.

## Dezavantajlar
- **Üretilen ayrıntı gerçek değildir:** Fine detail saç, deri ve doku uydurur; yüz onarma kişinin özelliklerini değiştirebilir.
- **Windows'ta kilitlenme riski:** Fine detail sırasında ekran kartı zaman aşımı ve masaüstü donması bildirilmiş ([#71](https://github.com/juansebsol/re-pixel/issues/71)).
- **Büyük yer ister:** tam Fine detail 8,1 GB iner, kurulumda 13 GB boş alan gerekir.
- **Ağırlık lisansları karışık:** GFPGAN ticari olmayan veriyle eğitilmiş ve ağırlık lisansı açıkça belirtilmemiş.
- **Uygulama imzasız:** Mac ve Windows ilk açılışta uyarı verir. Intel Mac paketi yok.
- **Türkçe arayüz yok;** İngilizce ve Basitleştirilmiş Çince var.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.956** · Fork: **139** · Açık issue/PR: **13** · Son commit: [2026-12-30](https://github.com/juansebsol/re-pixel/commit/a74471d2946544307581be76dcbcfbf868cdc96c) · Son sürüm: [v0.7.0](https://github.com/juansebsol/re-pixel/releases/tag/v0.7.0) (2026-12-30) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/juansebsol/re-pixel)
- Değerlendirme (2026-12-30): **aktif** — 24 Kasım 2026'da açıldı, 0.7.0 yayımlandı. Ekran kartı uyumluluğu üzerine açık katkılar var. Belgeler ve kayıtlar incelendi, görsel işlenmedi.

## Best practices
- **Senaryo:** Aile arşivi → **Nasıl kullanılır:** Önce Photo veya General ile dene, yüz modelini yalnız gerektiğinde aç ve gözleri özgünle karşılaştır.
- **Senaryo:** Baskı → **Nasıl kullanılır:** Bir kareyi baskı boyutunda sına, sonra tüm klasörü işle.
- **Senaryo:** Ticari iş → **Nasıl kullanılır:** Kullandığın her modelin lisansını yaz; belirsizse GFPGAN kullanma.
- **Senaryo:** Ağır model → **Nasıl kullanılır:** Çalışmanı kaydet, tek görselle başla. Windows donuyorsa Fine detail yerine Photo kullan.

## Alternatifler
- **Upscayl** — Az seçenekli, basit büyütme yetiyorsa.
- **GIMP** — Hasarı elle ve denetimli onaracaksan.
- **Topaz Photo AI** — Ücretli, destekli bir masaüstü ürünü tercih ediyorsan.

## Karar özeti
- ✅ **Kullan:** Fotoğrafları buluta göndermeden büyütmek ve farklı onarım modellerini denemek istiyorsan.
- ❌ **Kullanma:** Tarihsel veya hukuki doğruluk gerekiyorsa, disk alanın azsa ya da model lisanslarıyla uğraşmak istemiyorsan.
