# Skyfall — Mac ekranını yerel modellerle okuyup bir sonraki işlemi öneren masaüstü ajanı

**Repo:** https://github.com/PycKamil/skyfall · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
Skyfall sesli veya yazılı isteğinizi ekrandaki öğelerle eşleştirir. Gemma modeli adımları Mac üzerinde planlar. Ajan bir uygulamada ilk kez işlem yapmadan önce izin ister.

## Kullanım alanları
- Finder’da klasör oluşturma adımlarını izlemek.
- Karmaşık bir pencerede istenen denetimi bulmak.
- Bulut modeli kullanmadan sesli masaüstü komutları denemek.

## Avantajlar
- Model indirildikten sonra çıkarım cihazda yapılır.
- Görsel tanıma, Erişilebilirlik ağacında görünmeyen öğeleri bulmaya yardımcı olur.
- Geri alınamaz işlemler onay gerektirir ve genel durdurma kısayolu vardır.

## Dezavantajlar
- Apple Silicon ve macOS 27 veya üzeri gerekir.
- İlk kurulumda yaklaşık 3,2 GB model indirilir.
- İsteğe bağlı Parakeet ses modeli yaklaşık 500 MB daha gerektirir.
- Alfa aşamasında yanlış ekran öğesi seçilebilir.

## Repo sağlığı
- Son commit: [2026-12-26](https://github.com/PycKamil/skyfall/commit/ccf7dae77e936d0a999b0d52d5cec3af6be84ccf) · Yıldız: **3131** · Fork: 241 · Açık issue/PR: 48 · Son sürüm: [v0.4.0](https://github.com/PycKamil/skyfall/releases/tag/v0.4.0) (2026-12-25)
- Değerlendirme (2026-12-27): aktif, alfa aşamasında. Son değişiklik Fransızca komut tanımayla ilgili.

## Best practices
- **Senaryo:** İlk görev → **Nasıl kullanılır:** Finder’da boş bir deneme dizini açıp yeni klasörün konumunu onaydan önce kontrol edin.
- **Senaryo:** Sesli kullanım → **Nasıl kullanılır:** Aynı kısa isteği önce yazarak sonra söyleyerek önerilen adımları karşılaştırın.
- **Senaryo:** Hatalı hedef → **Nasıl kullanılır:** Durdurma kısayolunu deneme görevinde sınayın ve yanlış pencere seçilirse görevi durdurun.

## Alternatifler
- **Hover** — Intel Mac veya harici model seçeneği gerekiyorsa.
- **macOS Kestirmeler** — adımları önceden bilinen rutinler için.

## Karar özeti
- ✅ **Kullan:** Uyumlu bir Mac’te ekranı yerel olarak yorumlayan bir ajanı denetleyerek kullanacaksan.
- ❌ **Kullanma:** Eski bir Mac kullanıyorsan veya gözetimsiz ve tekrarlanabilir otomasyon gerekiyorsa.
