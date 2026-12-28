# InSpatio-R2S2R — Çift kollu robotlarda simülasyondan gerçek masaya aktarım deneyi

**Repo:** https://github.com/inspatio/InSpatio-R2S2R · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
Ekip, gerçek bir ürün toplama istasyonunu simülasyonda kurup üç kontrol yöntemini aynı PiPER robotunda sınadı. Hedef görev için gerçek robot gösterimi kullanmadan hangi yöntemin ürünü sepete bırakabildiğini ölçtü.

## Kullanım alanları
- MuJoCo içinde masa düzenini incelemek.
- Sentetik hareket kayıtları üretmek.
- Değişen ışığın başarıya etkisini ölçmek.
- Yeni nesnelerle kavrama başarısını sınamak.

## Avantajlar
- π0.5, INTACT ve Python denetleyicisi aynı hedefle karşılaştırılıyor.
- 1.218 nesneden seçim yapılabiliyor.
- LeRobot v2.1 veri biçimini kullanıyor.
- Rapor deneme sayılarını veriyor.

## Dezavantajlar
- Fiziksel deney tek istasyonla sınırlı.
- Yeni nesne testinde yalnızca 40 fiziksel deneme var.
- Simülasyon ve fiziksel test nesneleri farklı.
- Fiziksel deneyler operatör gözetiminde yapıldı.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **373** · Fork: **5** · Açık issue/PR: **0** · Son commit: [2026-12-15](https://github.com/inspatio/InSpatio-R2S2R/commit/4a076bbc238db27791240d719d78ae33aec5048a) · Son sürüm: yok · Son push: 2026-12-15 · Arşiv: hayır · [GitHub](https://github.com/inspatio/InSpatio-R2S2R)
- Değerlendirme (2026-12-28): aktif, ilk yayımdan sonra teknik rapor bağlantısı eklenmiş.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Önce makaledeki 32 nesneyi indirip doğrulayın.
- **Senaryo:** Sahne kontrolü → **Nasıl kullanılır:** Kayıt toplamadan önce çarpışmaları inceleyin.
- **Senaryo:** Sonuç yorumu → **Nasıl kullanılır:** π0.5 için tanıdık ürünlerdeki 81/88 ile yeni ürünlerdeki 32/40 sonucunu ayrı raporlayın.

## Alternatifler
- **robosuite** — farklı robot kollarıyla standart görevler için.
- **Isaac Lab** — paralel pekiştirmeli öğrenme deneyleri için.

## Karar özeti
- ✅ **Kullan:** Simülasyonda geliştirilen yöntemlerin gerçek ürünlerdeki sonuçlarını inceleyeceksen.
- ❌ **Kullanma:** Gözetimsiz çalışması doğrulanmış bir üretim sistemi arıyorsan.
