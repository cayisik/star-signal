# nanolize — Kod tabanını sadeleştiren ve Blender sahneleri üreten ajan araçları

**Repo:** https://github.com/NVlabs/nanolize · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
Nanolize bir projeyi daha az kodla yeniden yazarken çıktıyı özgün sürümle karşılaştırır. Nano Code2Video ise sahne tarifini Blender koduna dönüştüren, sonucu inceleyen ve görüntüyü işleyen ajanları koordine eder.

## Kullanım alanları
- Bir örnek projeyi ders için küçültmek.
- Video üretim kodundaki tekrarları azaltmak.
- Farklı çözünürlüklerde çıktı karşılaştırmak.
- Kısa bir ürün çekimini tariften üretmek.

## Avantajlar
- Sadeleştirme becerileri ayrı kullanılabilir.
- Görsel benzerlik ve tam eşleşme seçenekleri var.
- Varsayılan video kontrolü sesi bit düzeyinde karşılaştırır.
- İş akışı CPU üzerinde model kredisi harcamadan denenebilir.

## Dezavantajlar
- Tam film örneği Linux ve Slurm gerektirir.
- Örnek tek düğümde dört CUDA GPU kullanır.
- Ajan oturumları ücretlidir.
- Varsayılan tek boyut testi diğer oranlardaki hataları kaçırabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **4.288** · Fork: **341** · Açık issue/PR: **17** · Son commit: [2026-12-28](https://github.com/NVlabs/nanolize/commit/b4292d07a5d67f74cca8da7407df8e01201b9c31) · Son sürüm: yok · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/NVlabs/nanolize)
- Değerlendirme (2026-12-28): aktif

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Önce nanolize doctor ile bağımlılıkları denetleyin.
- **Senaryo:** Çoklu teslim → **Nasıl kullanılır:** Dikey ve yatay çıktı için sizes=all seçin.
- **Senaryo:** Arşiv → **Nasıl kullanılır:** Birebir eşleşme gerekiyorsa accept=exact kullanın.

## Alternatifler
- Blender Python API — Sahneyi elle programlamak için.
- Remotion — React ile şablonlu videolar için.

## Karar özeti
- ✅ **Kullan:** Kod küçültürken video çıktısını karşılaştırabiliyorsanız.
- ❌ **Kullanma:** Tam film örneğini tek CPU ile çalıştırmak istiyorsanız.
