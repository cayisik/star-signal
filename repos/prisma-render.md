# Prisma Engine — Kodla tanımlanan 3B ürün sahnelerini işlemcide görüntüleyen deneysel motor

**Repo:** https://github.com/Mdx2025/prisma-render · **Dil:** C++ · **Lisans:** Apache-2.0

## Ne işe yarar?
Prisma Engine ile bir ürünü ölçüler, parçalar ve malzemeler üzerinden tanımlarsınız. Aynı sahnede kaplamayı veya kamera açısını değiştirerek yeni görseller üretebilir, parçaları hareketlendirebilirsiniz.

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

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Espresso V2 örneğini Fast modunda açıp kamera açısını değiştirin.
- **Senaryo:** Ürün serisi → **Nasıl kullanılır:** Kamerayı ve ışığı sabit tutup her kaplama için ayrı JSON sürümü kaydedin.
- **Senaryo:** Animasyon → **Nasıl kullanılır:** İlk, orta ve son kareyi ölçüp toplam işlem süresini tahmin edin.

## Alternatifler
- **Blender** — görsel modelleme ve kapsamlı animasyon araçları için.
- **OpenSCAD** — ölçü odaklı katı modelleme öncelikliyse.

## Karar özeti
- ✅ **Kullan:** Tek bir ürün tanımından işlemcide farklı katalog görselleri üretmek istiyorsan.
- ❌ **Kullanma:** Gerçek zamanlı GPU görüntüleme veya yerleşik metinden model üretimi gerekiyorsa.
