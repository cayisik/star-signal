# SpannerCG — kod ajanlarına ekipçe paylaşılan bir kod grafiği sunan Spanner aracı

**Repo:** https://github.com/cloudspannerecosystem/spannercg · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
SpannerCG, bir fonksiyonu kimin çağırdığını ve bir değişikliğin hangi dosyaları etkileyebileceğini kod ajanlarının sorgulayabileceği bir grafikte tutar. Platform ekibi her repoyu bir kez indeksler. Geliştiriciler aynı grafiği eklenti veya MCP üzerinden sorgular. Yetkileri varsa bilgisayarlarına indirmedikleri repolardaki kaynak kodu da görebilirler.

## Kullanım alanları
- Ortak bir kütüphanenin API'sini değiştirmeden önce eski imzayı kullanan çağrıları bulmak.
- Ekibe yeni katılan bir geliştiriciye isteğin giriş noktasından veri katmanına giden yolu göstermek.
- Birden çok dil içeren bir projede tanımları ve referansları aynı yerde incelemek.

## Avantajlar
- İndeksleme yükünü her geliştiricinin makinesinde tekrarlamaya gerek kalmaz.
- Desteklenen dillerde SCIP dosyaları derleyicinin doğruladığı referansları grafiğe ekler.
- Tek makinede Spanner Omni ile deneme yapılabilir. Paylaşımlı kurulum için Terraform örnekleri bulunur.

## Dezavantajlar
- Node.js 22.16 veya üstü ve bir Spanner kurulumu gerekir. Bulut seçeneği bütçe ve erişim yönetimi gerektirir.
- Dil desteği ile referans doğruluğu farklıdır. Örneğin Swift dosyaları indekslenir ama README'deki SCIP listesinde Swift yoktur.
- Grafiği güncel tutmak ekibin sorumluluğundadır. Eski bir indeks yeni çağrıları atlayabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **3.939** · Fork: **212** · Açık issue/PR: **64** · Son commit: [2026-12-23](https://github.com/cloudspannerecosystem/spannercg/commit/74ada9f2c3754b084ad21ba70c4278d1cb7e2ecc) · GitHub sürümü yok.
- Değerlendirme: aktif ve genç. İlk commitlerden sonraki hızlı değişim döneminde kullanılan CLI sürümünü kaydedin.

## Best practices
- **Senaryo:** Pilot → **Nasıl kullanılır:** Spanner Omni ile küçük bir repoyu indeksleyin. Çağıranlarını bildiğiniz bir fonksiyonun sonuçlarını editörünüzle karşılaştırın.
- **Senaryo:** Java ve Python birlikte → **Nasıl kullanılır:** CI içinde her dil için ayrı SCIP çıktısı oluşturun ve iki dosyayı aynı indeksleme işlemine verin.
- **Senaryo:** Sürüm geçişi → **Nasıl kullanılır:** Birleştirme sonrası grafiği sync ile yenileyin. Yeni eklenen bir çağrının sorguda göründüğünü kontrol edin.

## Alternatifler
- **CodeGraph** — SpannerCG'nin türetildiği projeyi yerel kod keşfi için değerlendirin.
- **Editörün referans araması** — yalnızca açık projedeki bir sembolün kullanımlarını arıyorsanız daha az kurulum gerektirir.

## Karar özeti
- ✅ **Kullan:** Birden fazla ekibin ajanları aynı kod tabanlarını sorguluyorsa ve ortak indeksi güncel tutacak bir ekibin varsa.
- ❌ **Kullanma:** Tek bir yerel repoda çalışıyorsan veya ihtiyaç duyduğun dilde derleyici doğrulaması bulunmuyorsa.
