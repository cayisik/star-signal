# tachyon — Photon API uyumlu Rust adres arama motoru

**Repo:** https://github.com/marselnenaj/tachyon · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Tachyon, yazılan adresi haritadaki konuma, konumu da adrese çeviren bir arama sunucusudur. Yazarken öneri verir; eksik aksan ve küçük yazım hatalarını anlayabilir. Seçtiğin ülkelerin hazır veri dosyalarını indirip tek Rust programıyla sunarsın. Photon API'siyle uyumlu olduğu için bazı uygulamalarda yalnız sunucu adresini değiştirmek yeterli olabilir.

## Kullanım alanları
- Teslimat formunda adres önerisi göstermek.
- Haritaya bırakılan noktanın adresini bulmak.
- Dış adres servisine gönderilen istekleri azaltmak.
- Kendi CSV adres listeni aranabilir yapmak.

## Avantajlar
- **Basit altyapı:** Java, OpenSearch veya ayrı veritabanı istemez.
- **Düşük bellek hedefi:** proje bütün dünya verisini 2 GB sınırında çalıştırdığını bildiriyor.
- **Hazır ülke paketleri:** haftalık yenileniyor ve indirme doğrulanıyor.
- **Karşılaştırma açık:** yöntem ve ham tablolar belgelerde; lisans MIT.

## Dezavantajlar
- **Yanlış ev dönebilir:** ABD'de numaralı sokaklar farklı bir sokağın adresiyle eşleşebiliyor ([#75](https://github.com/marselnenaj/tachyon/issues/75)).
- **Türkiye başarısını kendin ölçmelisin:** README resmî ek adres kaydı verilen ülkeler arasında Türkiye'yi saymıyor.
- **Anlık veri değil:** yeni sokaklar haftalık pakette hemen görünmez.
- **Kaynak veri eksikse sonuç eksiktir;** hızlı sunucu yanlış kapı numarasını düzeltmez.
- **Hız ve doğruluk sayıları geliştiricinin:** kendi arama biçiminle ayrıca sınanmalı.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **471** · Fork: **46** · Açık issue/PR: **9** · Son commit: [2026-12-28](https://github.com/marselnenaj/tachyon/commit/8c748cbcd9f5f9f60941b860e60aa7f66d775d61) · Son sürüm: [v0.2.20](https://github.com/marselnenaj/tachyon/releases/tag/v0.2.20) (2026-12-28) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/marselnenaj/tachyon)
- Değerlendirme (2026-12-30): **aktif** — 9 Aralık 2026'da açıldı, 0.2.20'ye geldi. Bölgesel adres düzeltmeleri sürüyor. Belgeler ve kayıtlar incelendi, Türkiye verisi denenmedi.

## Best practices
- **Senaryo:** Türkiye pilotu → **Nasıl kullanılır:** Mahalle, sokak, apartman ve kapı numarası içeren en az 200 gerçek örnek hazırla; il bazında hata say.
- **Senaryo:** Photon'dan geçiş → **Nasıl kullanılır:** Aynı sorguları iki sunucuya gönder, ilk üç sonucu ve kapı numarasını karşılaştır.
- **Senaryo:** Teslimat → **Nasıl kullanılır:** Ev düzeyindeki eşleşmeyi kullanıcıya haritada onaylat.

## Alternatifler
- **Photon** — Java/OpenSearch sorun değilse ve özgün API'yi istiyorsan.
- **Nominatim** — Daha yerleşik OpenStreetMap adres araması arıyorsan.
- **Google Maps API** — Ücretli ama yönetilen, geniş kapsamlı bir servis tercih ediyorsan.

## Karar özeti
- ✅ **Kullan:** Adres aramayı kendi sunucunda düşük kaynakla çalıştırıp sonuçları ülken için sınayabiliyorsan.
- ❌ **Kullanma:** İlk günden doğrulanmış Türkiye kapı numarası, anlık harita güncellemesi veya hizmet garantisi gerekiyorsa.
