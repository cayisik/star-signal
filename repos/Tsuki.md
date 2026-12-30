# Tsuki — SmallTide konuşmalarından gece eğitiminde model güncellemeleri üretir

**Repo:** https://github.com/raspy135/Tsuki · **Dil:** Rust · **Lisans:** MIT (README'de yazıyor, lisans dosyası yok)

## Ne işe yarar?
Tsuki, yerel yapay zekâ modelinin gün içindeki konuşmalardan gece öğrenmesini sağlayan deneysel sistemdir. SmallTide sunucusuyla birlikte çalışır. Konuşmalardan küçük eğitim verileri hazırlar ve modelin yanına eklenen ayarları günceller. Şimdilik yalnız Qwen4-35B-A3B modelini destekler.

## Kullanım alanları
- Yerel modelin kişisel tercihleri öğrenmesini denemek.
- Sürekli öğrenme yöntemlerini araştırmak.
- Eğitim öncesi ve sonrası cevapları karşılaştırmak.
- Rust ve CUDA ile eğitim kodunu incelemek.

## Avantajlar
- **Veri kendi bilgisayarında kalabilir:** sunum ve eğitim yerelde yapılıyor.
- **Boş saat kullanılıyor:** öğrenme gece çalışacak biçimde tasarlanmış.
- **Belge düzeltilmiş:** eğitimin modeli ikinci kez belleğe aldığı artık açıkça yazıyor.
- **Bellek üzerine yazma hatası giderilmiş;** geçmiş sorun saklanmamış.

## Dezavantajlar
- **Güçlü makine ister:** en az 16 GB belleğe sahip NVIDIA kart ve 32 GB sistem belleği öneriliyor.
- **Eğitim uzayabilir:** RAM boşken SSD'nin sürekli tam yükte kaldığı bildirildi ([#1](https://github.com/raspy135/Tsuki/issues/1)).
- **Sohbet kaydı özeldir:** parola, sağlık bilgisi veya başkasının sözleri eğitim verisine karışabilir.
- **Model yanlış şeyi öğrenebilir:** kötü bir gece modeli genel sorularda zayıflatabilir.
- **Sunucu eğitim sırasında durabilir;** dağıtım düzeltmeleri de bekliyor (PR #3, #4).

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **155** · Fork: **18** · Açık issue/PR: **4** · Son commit: [2026-12-18](https://github.com/raspy135/Tsuki/commit/2cfde47857a8f6f6719e96eac6661a226a5e2c13) · Son sürüm: [v0.1.1](https://github.com/raspy135/Tsuki/releases/tag/v0.1.1) (2026-12-18) · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/raspy135/Tsuki)
- Değerlendirme (2026-12-30): **etkin** — v0.1.1 yayımlanmış, son değişiklik 18 Aralık 2026'da. Belgeler ve kayıtlar incelendi, model eğitilmedi.

## Best practices
- **Senaryo:** İlk eğitim → **Nasıl kullanılır:** Yapay 20 konuşma kullan ve önceki uyarlama dosyasını yedekle.
- **Senaryo:** Kalite kontrolü → **Nasıl kullanılır:** Eğitimden önce ve sonra aynı 30 soruyu sor; genel başarının düşmediğini gör.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Gece işinden önce sohbetleri süz, özel konuşmaları kuyruğa koyma.

## Alternatifler
- **Bellek dosyası veya RAG** — Kişisel bilgiyi modelin ağırlığını değiştirmeden vermek yeterliyse.
- **Unsloth** — Eğitimi kendin başlatıp veri kümesini elle seçeceksen.
- **Axolotl** — Farklı model ve eğitim ayarlarıyla çalışacaksan.

## Karar özeti
- ✅ **Kullan:** Uygun NVIDIA makinen var ve sürekli öğrenmeyi yedekli bir deney olarak inceleyeceksen.
- ❌ **Kullanma:** Günlük kullandığın tek modeli, özel sohbetleri veya kesintisiz sunucuyu riske atacaksan.
