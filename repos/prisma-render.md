# Prisma Engine — Kodla tanımlanan 3B ürün sahnelerini işlemcide görüntüleyen deneysel motor

**Repo:** https://github.com/Mdx2025/prisma-render · **Dil:** C++ · **Lisans:** Apache-2.0

## Ne işe yarar?
Prisma Engine ile bir ürünü ölçüler, parçalar ve malzemeler üzerinden tanımlarsınız. Aynı sahnede kaplamayı veya kamera açısını değiştirerek yeni görseller üretebilir, parçaları hareketlendirebilirsiniz.

Sahne rehberi üçgenlerden görüntüye geçişi anlatıyor. Optik rehberinde kapalı bir ağla başlama ve yüzey seçimi ayrıca işleniyor. Saydam bir nesnede beklenmeyen koyu bölge görürseniz örnekleme sayısını artırmadan önce yüzeyin gerçekten kapalı olup olmadığına bakın. İlgili dosyalar — [docs/optics.md](https://github.com/Mdx2025/prisma-render/blob/0a71834a10b4bb33f41b75ec307cea1378454b02/docs/optics.md) ve [docs/scenes.md](https://github.com/Mdx2025/prisma-render/blob/0a71834a10b4bb33f41b75ec307cea1378454b02/docs/scenes.md).

**Depo yapısı.** [İncelenen sürümde](https://github.com/Mdx2025/prisma-render/tree/0a71834a10b4bb33f41b75ec307cea1378454b02) GitHub tarafından listelenen 672 dosyanın 11 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `benchmarks/` (385), `tests/` (77) ve `examples/` (56). `benchmarks/` altında en sık görülen uzantıların dağılımı 152 `.json`, 75 `.py` ve 49 `.png`. Test adlandırmasına uyan 60 kaynak dosyası arasında [tests/obj.cpp](https://github.com/Mdx2025/prisma-render/blob/0a71834a10b4bb33f41b75ec307cea1378454b02/tests/obj.cpp) ve [tests/core.cpp](https://github.com/Mdx2025/prisma-render/blob/0a71834a10b4bb33f41b75ec307cea1378454b02/tests/core.cpp) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 2 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/Mdx2025/prisma-render/blob/0a71834a10b4bb33f41b75ec307cea1378454b02/.github/workflows/ci.yml) ve [.github/workflows/design-checks.yml](https://github.com/Mdx2025/prisma-render/blob/0a71834a10b4bb33f41b75ec307cea1378454b02/.github/workflows/design-checks.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

README’deki Espresso V2 örneği aynı ürünü sabah ışığında, stüdyoda ve yakın planda gösteriyor. Kamera ayarı değiştiğinde tek bir sahne tanımının nasıl yeniden kullanılacağını incelemek için iyi bir başlangıç. Studio varsayılan olarak işlemciyi kullanıyor. İsteğe bağlı WebGPU yolunda yerel Node.js bağlantısının ayrıca kurulması gerekiyor. Aygıt listesini kontrol ettikten sonra aynı küçük sahneyi iki yolda da üreterek süre ve görüntü farkını inceleyin.

Ürün ailesindeki tüm kapaklar aynı malzeme tanımına bağlıysa tek değişiklik diğer renk seçeneklerini de etkileyebilir. Her varyanttan küçük bir örnek alıp sonuçları yan yana saklayın.

## Kullanım alanları
- Bir ürünün farklı renklerini aynı ışıkta karşılaştırmak.
- Hareketli bir kolun çalışma biçimini göstermek.
- GPU bulunmayan bir makinede katalog görselleri üretmek.

## Avantajlar
- JSON sahneleri sürüm kontrolünde karşılaştırılabilir.
- Prisma Studio ile yeniden derlemeden malzeme değiştirebilirsiniz.
- Fast modu kadrajı erken kontrol etmeyi sağlar.

## Dezavantajlar
- Deneysel motorun dosya biçimi değişebilir.
- Kaynaktan derleme C++20 araçları gerektirir.
- İşlemcide yüksek kaliteli animasyon üretimi uzun sürebilir.
- Doğal dil komutlarını sahneye çevirmek için ayrı bir kodlama ajanı gerekir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **471** · Fork: **35** · Açık issue/PR: **1** · Son commit: [2026-12-23](https://github.com/Mdx2025/prisma-render/commit/0120ca410642b7a448cd37db126dc7c11bc44dc4) · Son sürüm: yok · Son push: 2026-12-23 · Arşiv: hayır · [GitHub](https://github.com/Mdx2025/prisma-render)
- Değerlendirme (2026-12-27): aktif ve deneysel. Son değişiklik dokulu GLB desteğiyle ilgili.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/Mdx2025/prisma-render/commits/0a71834a10b4bb33f41b75ec307cea1378454b02/) 2026-12-21 ile 2026-12-30 arasındaki 6 ayrı güne dağılıyor. Bunların 15 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-30 · 0a71834](https://github.com/Mdx2025/prisma-render/commit/0a71834a10b4bb33f41b75ec307cea1378454b02) — 231 dosyada 59936 satır eklenmiş, 445 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `benchmarks/next/results/t4-48-field-overlap.json` ve `benchmarks/next/results/t4-48-perfume-overlap.json`.

- [2026-12-29 · 364cf25](https://github.com/Mdx2025/prisma-render/commit/364cf25e349f0ce5886e7b2b65adbe1838d40636) — 127 dosyada 15911 satır eklenmiş, 551 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `tests/check_advance.py` ve `examples/compute/photo.wgsl`.

- [2026-12-29 · d33da29](https://github.com/Mdx2025/prisma-render/commit/d33da299d886a724bd4a91308222404ea4bfea87) — 4 dosyada 57 satır eklenmiş, 13 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `tests/check_gltf_uvs.py` ve `studio/gltf_import.py`.

## Best practices

**Sahneyi karşılaştırılabilir tutma**

Prisma Studio içinde malzeme değişikliklerini takip etmek için aynı sahnenin iki ayrı sürümünü saklayın. Bir ürünün iki görünümünü karşılaştırırken önce kameranın konumunu, baktığı noktayı ve görüş açısını sabitleyin. Aynı nesne geniş açıyla yakından görüntülendiğinde ön yüzü arka yüzüne göre daha büyük görünebilir. Uzaklaşıp görüş açısını daraltmak kadrajı benzer tutar ama perspektifi değiştirir. Bu fark yüzey ya da oran hatası sanılabilir. Ölçü için bir referans nesnesini karede tutun ve son teslimden önce kaldırın.

Yakın çekimde kapak kenarındaki küçük yuvarlatmalar ışığın biçimini belirler. Önce keskin kenarlı bir kopyayla yuvarlatılmış sürümü aynı koşullarda görüntüleyin. Işığın ürünü çevreleyen ince şeritte nasıl değiştiğini gözleyin. Bu farkı yalnız parlaklık ayarını artırarak elde etmek zor olabilir. Modelin ölçülerini aynı tutup farklı yüzeyleri karşılaştırdıktan sonra son aşamada kamera mesafesini değiştirin. Ürün ailesindeki her renk için aynı kamera tanımını saklamak katalogdaki görsel tutarlılığı korur.

- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Espresso V2 örneğini Fast modunda açıp kamera açısını değiştirin.
- **Senaryo:** Ürün serisi → **Nasıl kullanılır:** Kamerayı ve ışığı sabit tutup her kaplama için ayrı JSON sürümü kaydedin.
- **Senaryo:** Animasyon → **Nasıl kullanılır:** İlk, orta ve son kareyi ölçüp toplam işlem süresini tahmin edin.

**Uygulama örneği.** Bir şişenin yalnız kapağını mat yüzeyden parlak yüzeye çevirin. Kamera, ışık ve gövde için aynı değerleri koruyun. İki görüntüyü üst üste getirince siluetin kayması malzeme karşılaştırmasını bozar. İlk denemede düşük maliyetli önizlemeyle geometrinin sabit kaldığını kontrol edin. Yansıma ve kenar gürültüsünü değerlendirmeyi son kaliteye bırakın. Böylece her küçük düzenleme için pahalı kare üretmezsiniz.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/Mdx2025/prisma-render/blob/0a71834a10b4bb33f41b75ec307cea1378454b02/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CHANGELOG.md](https://github.com/Mdx2025/prisma-render/blob/0a71834a10b4bb33f41b75ec307cea1378454b02/CHANGELOG.md) ve [docs/testing.md](https://github.com/Mdx2025/prisma-render/blob/0a71834a10b4bb33f41b75ec307cea1378454b02/docs/testing.md).

## Alternatifler
Ürünün ölçüsü imalat açısından belirleyiciyse OpenSCAD gibi araçlarda boyutlandırmayı korumak önemlidir. Kamera hareketini gözle düzenlemek için Blender daha geniş bir çalışma alanı verir. Prisma ile karşılaştırırken aynı ürün ailesi için bir renk değişikliğinin kaç sahne dosyasına dokunduğunu ölçün.

- **Blender** — görsel modelleme ve kapsamlı animasyon araçları için.
- **OpenSCAD** — ölçü odaklı katı modelleme öncelikliyse.

## Karar özeti
- ✅ **Kullan:** Tek bir ürün tanımından işlemcide farklı katalog görselleri üretmek istiyorsan.
- ❌ **Kullanma:** Gerçek zamanlı GPU görüntüleme veya yerleşik metinden model üretimi gerekiyorsa.
