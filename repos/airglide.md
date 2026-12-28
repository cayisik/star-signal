# airglide — Sesle veya yazıyla masaüstü uygulamalarını yöneten asistan

**Repo:** https://github.com/castor639/airglide · **Dil:** C# · **Lisans:** MIT

## Ne işe yarar?

Mac menü çubuğundan komut alır ve ekrandaki öğeleri işaretleyebilir. Windows sürümü de var. Basit kısayollar yerelde çalışır, daha karmaşık işler için model seçersiniz.

## Kullanım alanları

- Sesle uygulama açma
- Sekmeler arasında çalışırken yeni sekme açma
- Bir ayarın yerini ekranda gösterme
- Kısa hesaplar yapma

## Avantajlar

- Temel komutlar model kotası tüketmez.
- Kendi model sunucunuzu seçebilirsiniz.
- Metin modelleri uygulamanın bildirdiği denetimleri okuyabilir.
- Yanıtlar sesli okunabilir.

## Dezavantajlar

- Mac’te ses tanıma için Dikte açık olmalı.
- Yerel sunucuyu kendiniz çalıştırırsınız.
- Bulut modeli ekran bağlamı açıkken ekran görüntüleri alabilir.
- Etiketlenmemiş özel düğmeler metin modelinden kaçabilir.

## Repo sağlığı

- **Veri tarihi 2026-12-28:** Yıldız: **348** · Fork: **34** · Açık issue/PR: **2** · Son commit: [2026-12-21](https://github.com/castor639/airglide/commit/bcf369ae420cce96260c71ec3f9ee6dd64bc7592) · Son sürüm: [v0.2.3](https://github.com/castor639/airglide/releases/tag/v0.2.3) (2026-12-17) · Son push: 2026-12-21 · Arşiv: hayır · [GitHub](https://github.com/castor639/airglide)
- Değerlendirme (2026-12-28): aktif.

## Best practices

- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Mac’te “check my setup” ile eksik izinleri bulun.
- **Senaryo:** Gizli belge → **Nasıl kullanılır:** Ekran bağlamını kapatın ve yerel model seçin.
- **Senaryo:** Kısayol denemesi → **Nasıl kullanılır:** Boş bir tarayıcı penceresinde “new tab” komutunu deneyin.

## Alternatifler

- **Raycast** — Mac’te klavyeyle uygulama başlatmak için.
- **Power Automate Desktop** — Windows’ta sabit adımları tekrarlamak için.

## Karar özeti

- ✅ **Kullan:** Sesli kısayollarla ekran yardımını bir arada istiyorsanız.
- ❌ **Kullanma:** Her adımın aynı sırada yürütülmesi gerekiyorsa.
