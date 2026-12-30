# holodisc — Optik diske ışıkla renk değiştiren desenler yazdırır

**Repo:** https://github.com/blosmo/holodisc · **Dil:** Swift · **Lisans:** Apache-2.0

## Ne işe yarar?
HoloDisc, boş optik diskin yüzeyine ışıkta görünen desen yazmayı deneyen bir Mac uygulamasıdır. Seçtiğin görseli diskteki veri izlerine çevirir ve USB yazıcıyla yazar. Çıkan şey havada duran gerçek hologram değildir; ışığın açısına göre beliren kırınım desenidir.

## Kullanım alanları
- Diske logo veya basit çizim yazmak.
- Işık kırınımını derste göstermek.
- Sergi için optik nesne denemek.
- Yazıcı ve disk türlerini karşılaştırmak.

## Avantajlar
- **Sıradan donanım kullanır:** uyumlu USB Blu-ray yazıcı yeterli olabilir.
- **Yazmadan önce tasarım yapılır:** görsel ve ayarlar uygulamada hazırlanıyor.
- **Disk önerisi açık:** 25 GB HTL BD-R en iyi seçenek olarak yazılmış.
- **Kod incelenebilir:** depo Apache-2.0 lisanslı.

## Dezavantajlar
- **Hiç görüntü çıkmayabilir:** farklı yazıcı ve disklerle üç ayrı bildirim açık (#2, #3, [#6](https://github.com/blosmo/holodisc/issues/6)).
- **Her deneme disk harcar:** tek yazımlık BD-R'de hata geri alınamaz.
- **Disk seçimi hassas:** LTH, BD-RE ve çift katmanlı diskler önerilmiyor.
- **Üretim partisi sonucu değiştirir:** iz yarıçapı aynı markada bile farklı olabilir; ölçü ayarı gerekir.
- **DVD-R daha bulanık,** CD ise zayıf sonuç verir; DVD-R'de oturum hatası da bildirilmiş (#4).

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **195** · Fork: **15** · Açık issue/PR: **10** · Son commit: [2026-12-28](https://github.com/blosmo/holodisc/commit/e6e3f777420de3d9be2eb6182a433d52602ae79f) · Son sürüm: [v2.3.7](https://github.com/blosmo/holodisc/releases/tag/v2.3.7) (2026-12-28) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/blosmo/holodisc)
- Değerlendirme (2026-12-30): **etkin** — v2.3.7 yayımlanmış. Belgeler ve kullanıcı bildirimleri incelendi, disk yazılmadı.

## Best practices
- **Senaryo:** İlk disk → **Nasıl kullanılır:** Belgedeki uyumlu yazıcı ve 25 GB HTL BD-R ile yalnız test çizgisi yaz.
- **Senaryo:** Ayar → **Nasıl kullanılır:** Yazıcı, disk partisi, hız ve yarıçapı her deneme için not et.
- **Senaryo:** Görüntü kontrolü → **Nasıl kullanılır:** Karanlık odada tek noktalı ışık kullanıp diski yavaşça döndür.

## Alternatifler
- **LightScribe** — Eski, uyumlu yazıcı ve özel disklerle etiket çizmek istiyorsan.
- **Lazer kazıma** — Kalıcı ve tekrarlanabilir yüzey görseli gerekiyorsa.
- **Hazır kırınım filmi** — Yalnız ışık etkisini göstermek yeterliyse.

## Karar özeti
- ✅ **Kullan:** Uyumlu yazıcın var ve birkaç diski deneme için harcamaya hazırsan.
- ❌ **Kullanma:** İlk diskte kesin sonuç, gerçek 3B hologram veya veri saklama çözümü bekliyorsan.
