# Blood — yerel makine koduna ve WebAssembly’ye derlenen programlama dili

**Repo:** https://github.com/anomalyco/blood · **Dil:** C · **Lisans:** MIT

## Ne işe yarar?
Blood, belleğin hangi parçadan sorumlu olduğunu derleme sırasında denetler. Fonksiyonlar saat ve dosya sistemi gibi hizmetleri açıkça belirtir. Testlerde bu hizmetlerin yerine denetleyebildiğiniz sürümleri koyabilirsiniz.

## Kullanım alanları
- Komut satırı araçları geliştirmek.
- Aynı hesaplamayı tarayıcıda ve masaüstünde denemek.
- Zaman aşımına uğrayan görevleri sınamak.

## Avantajlar
- `blood check` önceki denetim sonuçlarını yeniden kullanır.
- Özellik tabanlı testler hata veren girdiyi küçültür.
- Görevler kapsam sona ermeden tamamlanır.

## Dezavantajlar
- 1.0 öncesinde geriye dönük uyumluluk garantisi yok.
- Sahiplik denetiminde bilinen eksikler var.
- Proje, denetlenmemiş TLS ve kriptografi kodunu üretimde kullanmama uyarısı yapıyor.

## Repo sağlığı
- Son commit: [2026-12-27](https://github.com/anomalyco/blood/commit/63a15c2ba90e132402217f086a49e1e7e3adcd70) · Yıldız: **15318** · Fork: 626 · Açık issue/PR: 2863 · Son sürüm: [v0.0.25](https://github.com/anomalyco/blood/releases/tag/v0.0.25) (2026-12-27)
- Değerlendirme (2026-12-27): aktif, alfa öncesinde. Derleyici sürümünü sabitleyin.

## Best practices
- **Senaryo:** Süre testi → **Nasıl kullanılır:** Gerçek saati sahte bir saatle değiştirip son geçerli saniyeyi sınayın.
- **Senaryo:** Ayrıştırıcı → **Nasıl kullanılır:** Üretilen girdilerle gidiş dönüş testi yapıp en küçük hatalı örneği saklayın.
- **Senaryo:** Hız ölçümü → **Nasıl kullanılır:** Tek satır değiştirip ilk ve ikinci denetim sürelerini karşılaştırın.

## Alternatifler
- **Rust** — kararlı bir araç zinciriyle sahiplik denetimi için.
- **Go** — çöp toplamalı ağ servisleri için.

## Karar özeti
- ✅ **Kullan:** Yeni bir dilin test araçlarını küçük bir prototipte denemek istiyorsan.
- ❌ **Kullanma:** Üretimde kararlı API veya denetlenmiş TLS gerekiyorsa.
