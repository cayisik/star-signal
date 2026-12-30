# blender-anything — Telefon videosundan ölçekli Blender sahnesi kuran ajan becerisi

**Repo:** https://github.com/TiElixir/blender-anything · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
blender-anything, telefonla çektiğin gerçek bir mekânı Blender sahnesine dönüştüren bir ajan becerisidir. Ajan karelerde köşe ve çizgileri işaretler; betikler kameranın yolunu, duvarları ve nesne ölçülerini hesaplar. Bilinen tek bir uzunlukla sahne metreye çevrilir. Sonuçta düzenlenebilir geometri ve her nesnenin ölçülmüş mü yoksa tahmin mi olduğunu gösteren bir liste alırsın.

## Kullanım alanları
- Taşınmadan önce odada mobilya yerleşimi denemek.
- Film çekim yerini önceden modellemek.
- Telefon görüntüsüne sanal nesne eklemek.
- Robot süpürge haritasıyla oda planını karşılaştırmak.
- Dükkân, cephe veya avluyu yaklaşık ölçüyle belgelemek.

## Avantajlar
- **Belirsizliği gösteriyor:** nesneler ölçülen, hesaplanan ve tahmin edilen olarak ayrılıyor.
- **Düzenlenebilir sonuç:** tek parça tarama yüzeyi yerine Blender nesneleri oluşuyor.
- **Işığı da eşliyor:** telefonun değişen pozlaması ve mercek parlaması hesaba katılıyor.
- **Ek kaynak kullanabilir:** LiDAR, RealityScan ve robot süpürge planı kontrol için verilebiliyor.
- **Betikler ajansız da çalışır** ve MIT lisanslı.

## Dezavantajlar
- **Tek tuşluk değil:** ayrıntılı oda bir saatten uzun sürebilir; ajan defalarca işaretleyip düzeltir.
- **Gerçek çekimde hata artar:** kontrollü örneklerde konum hatası 0,8-1,6 cm. Gerçek bir odada ölçüler, elle ayarlanan çözüme yaklaşık %5 yakın.
- **Bazı mekânlar uygun değil:** ayna, cam, su, ağaç ve kalabalık kötü sonuç veriyor.
- **Yanlış referans her şeyi bozar:** kapı veya karo ölçüsü hatalıysa bütün sahne ölçeği kayar.
- **Kareler sağlayıcıya gider:** ajan görüntüleri inceler; betikler yerel olsa da mahremiyet tam yerel değildir.
- **Yalnız Claude Code'da denenmiş;** Blender 5, ffmpeg ve Python 3.10+ gerekiyor.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **2.831** · Fork: **241** · Açık issue/PR: **2** · Son commit: [2026-12-26](https://github.com/TiElixir/blender-anything/commit/04adc9f1490c1af231711d3dea0bd6f707900f00) · Son sürüm: yok · Son push: 2026-12-26 · Arşiv: hayır · [GitHub](https://github.com/TiElixir/blender-anything)
- Değerlendirme (2026-12-30): **genç** — 16 Aralık 2026'da açıldı, son değişiklik 26 Aralık. Kenar bozulması ve PLY okuma düzeltmeleri PR olarak bekliyor. Belgeler incelendi, sahne üretilmedi.

## Best practices
- **Senaryo:** Çekim → **Nasıl kullanılır:** Yerinde dönmek yerine yavaşça yürü, zemini ve ölçüsü bilinen nesneyi göster, başladığın yerde bitir.
- **Senaryo:** Ölçek → **Nasıl kullanılır:** Karo ölçüsüyle kur, sonra kullanmadığın ikinci bir duvarı metreyle kontrol et.
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Repodaki avlu videosuyla başla; gerçek odanın uzun işlemine sonra geç.
- **Senaryo:** Mahremiyet → **Nasıl kullanılır:** Belge, fotoğraf ve insan yüzlerini çekimden önce kaldır.

## Alternatifler
- **RealityScan** — Çok fotoğrafla gerçek yüzey ağı istiyorsan.
- **Gaussian splatting** — Düzenlenebilir geometri yerine gerçekçi gezinme yetiyorsa.
- **Sweet Home 3D** — Planı elle ölçüp hızlıca döşemek istiyorsan.

## Karar özeti
- ✅ **Kullan:** Oda veya cepheyi düzenlenebilir Blender modeline çevirmek ve ölçü hatasını görmek istiyorsan.
- ❌ **Kullanma:** İmalat ölçüsü, tek tıkla sonuç veya ağaçlı ve yansımalı mekân gerekiyorsa.
