# blender-anything — Telefon videosundan ölçekli Blender sahnesi kuran ajan becerisi

**Repo:** https://github.com/TiElixir/blender-anything · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Ajan farklı karelerdeki ortak noktaları kullanarak kameranın yolunu ve nesnelerin konumunu hesaplar. Bilinen bir uzunluk sahneyi metreye çevirir. Bir Python betiği modeli Blender’da kurar.

## Kullanım alanları
- Taşınmadan önce mobilya yerleşimini denemek.
- Çekim mekânını önceden modellemek.
- Sanal kamerayı telefon çekimiyle eşlemek.
- Oda planını robot süpürge haritasıyla karşılaştırmak.

## Avantajlar
- Ölçülen ve tahmin edilen nesneleri ayrı işaretler.
- Varsa hata payını santimetreyle gösterir.
- Pozlama değişimlerini hesaba katar.
- Ek 3B taramalardan yararlanabilir.

## Dezavantajlar
- Blender 5, ffmpeg ve Python 3.10+ gerekir.
- Sabit noktadan dönerek çekim derinlik için yetersizdir.
- Yanlış referans ölçüsü tüm sahnenin ölçeğini bozar.
- Ajan sağlayıcısı incelenen kareleri görebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **2.666** · Fork: **226** · Açık issue/PR: **1** · Son commit: [2026-12-26](https://github.com/TiElixir/blender-anything/commit/04adc9f1490c1af231711d3dea0bd6f707900f00) · Son sürüm: yok · Son push: 2026-12-26 · Arşiv: hayır · [GitHub](https://github.com/TiElixir/blender-anything)
- Değerlendirme (2026-12-28): aktif beta. Kritik ölçüleri yerinde doğrulayın.

## Best practices
- **Senaryo:** Dar oda → **Nasıl kullanılır:** Yavaş yürüyün ve aynı köşeleri birkaç açıdan gösterin.
- **Senaryo:** Ölçek → **Nasıl kullanılır:** Kapı yüksekliğini girin ve ikinci bir duvar ölçüsüyle sonucu sınayın.
- **Senaryo:** Mahremiyet → **Nasıl kullanılır:** Çekimden önce kişisel belgeleri kadrajdan çıkarın.

## Alternatifler
- **RealityScan** — çok sayıda fotoğraftan yüzey ağı üretmek için.
- **Sweet Home 3D** — elle ölçülmüş bir planı döşemek için.

## Karar özeti
- ✅ **Kullan:** Video ve bir referans ölçüyle düzenlenebilir bir ön model istiyorsan.
- ❌ **Kullanma:** İmalat için doğrulanmış hassas ölçüler gerekiyorsa.
