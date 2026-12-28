# visi — React uygulamalarında ajan durumunu mimiklerle gösteren avatar

**Repo:** https://github.com/joshkim456/visi · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Ajanın dinleme veya konuşma gibi durumlarını bir WebGL karakterine aktarır. Uygulama bir duyguyu birkaç saniye gösterebilir ya da bakışı önerilen düğmeye yöneltebilir.

## Kullanım alanları
- Sesli asistanda dinleme işareti
- Formda sonraki alanı gösterme
- Sohbette tereddüt ifadesi
- Eğitim ekranında başla onaylama

## Avantajlar
- 11 hazır duygu sunar.
- Anlık jestleri sürekli durumdan ayırır.
- Şeffaf tuval arayüze uyum sağlar.
- Özel karakterleri destekler.

## Dezavantajlar
- React 18 veya 19 gerekir.
- WebGL gerektirir.
- Sunucuda yalnızca boş tuval oluşur.
- Durum değişikliklerini uygulama iletmelidir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **400** · Fork: **36** · Açık issue/PR: **3** · Son commit: [2026-12-23](https://github.com/joshkim456/visi/commit/54a88aab0e689da2245fb28ac2a215922de4ba91) · Son sürüm: [v0.3.0](https://github.com/joshkim456/visi/releases/tag/v0.3.0) (2026-12-23) · Son push: 2026-12-23 · Arşiv: hayır · [GitHub](https://github.com/joshkim456/visi)
- Değerlendirme (2026-12-28): Aktif, 0.x aşamasında.

## Best practices
- **Senaryo:** React → **Nasıl kullanılır:** createVisi sonucunu bileşen ömrü boyunca saklayın.
- **Senaryo:** Next.js → **Nasıl kullanılır:** Avatarı boyutları belirli bir istemci bileşenine koyun.
- **Senaryo:** Erişilebilirlik → **Nasıl kullanılır:** Dinleme durumunu metinle de gösterin.

## Alternatifler
- **Rive** — kendi karakter hareketlerinizi tasarlamak için.
- **Lottie** — sabit animasyon dizileri için.

## Karar özeti
- ✅ **Kullan:** React asistanınızın durumunu canlı jestlerle göstermek istiyorsanız.
- ❌ **Kullanma:** Avatar ilk HTML yanıtında görünmeliyse.
