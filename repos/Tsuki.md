# Tsuki — SmallTide konuşmalarından gece eğitiminde model güncellemeleri üretir

**Repo:** https://github.com/raspy135/Tsuki · **Dil:** Rust · **Lisans:** MIT (README'de yazıyor, lisans dosyası yok)

## Ne işe yarar?
Tsuki, yerel yapay zekâ modelinin gün içindeki konuşmalardan gece öğrenmesini sağlayan deneysel sistemdir. SmallTide sunucusuyla birlikte çalışır. Konuşmalardan küçük eğitim verileri hazırlar ve modelin yanına eklenen ayarları günceller. Şimdilik yalnız Qwen4-35B-A3B modelini destekler.

Tsuki asıl model dosyasını her gece yeniden yazmaz. Yaklaşık 6 ile 32 MB arasında küçük bir ek üretir; sunucu asıl modeli bu ekle birlikte kullanır. Böylece yeni öğrenme kötü çıkarsa ek kapatılıp önceki hâle dönülebilir. Yine de küçük olması etkisinin zararsız olduğunu göstermez; birkaç yanlış düzeltme, sık verilen cevapları değiştirebilir.

Eğitime yalnız iyi görünen sohbetler değil, araç sonucu ve kullanıcı düzeltmesi de girebilir. Kart sunucuyla eğitimi birlikte taşıyamıyorsa program sunucuyu gece kapatır, işi bitirir ve tekrar açar. Fişi çeken, sohbeti gece kullanan veya aynı karta başka iş veren kişi bu durumu hesaba katmalıdır.

Ana örnek Qwen4-35B-A3B modelidir ve 32 GB sistem belleği istenir. Hazır çekirdekler RTX 30, 40 ve 50 kuşağı ile GB10 ve A100 için verilir; Windows ve Linux yolu bulunur. Kartının adının listede olması, bütün gece sorunsuz çalışacağının sözü değildir. Isı, güç ve boş bellek aynı bilgisayarda ölçülmelidir.

## Kullanım alanları
- Yerel modelin kişisel tercihleri öğrenmesini denemek.
- Sürekli öğrenme yöntemlerini araştırmak.
- Eğitim öncesi ve sonrası cevapları karşılaştırmak.
- Rust ve CUDA ile eğitim kodunu incelemek.
- Belirli bir teknik terimin zamanla daha doğru kullanılmasını ölçmek.
- Hafıza metni ile model ekinin farkını aynı sorularda karşılaştırmak.
- Sunucu yeniden başlarken kullanıcı deneyimini planlamak.

## Avantajlar
- **Veri kendi bilgisayarında kalabilir:** sunum ve eğitim yerelde yapılıyor.
- **Boş saat kullanılıyor:** öğrenme gece çalışacak biçimde tasarlanmış.
- **Belge düzeltilmiş:** eğitimin modeli ikinci kez belleğe aldığı artık açıkça yazıyor.
- **Bellek üzerine yazma hatası giderilmiş;** geçmiş sorun saklanmamış.
- **Küçük ek ayrı saklanabiliyor:** ana model üstüne kalıcı ve büyük kopya yazılmaması, geceler arasında geri dönmeyi kolaylaştırıyor.
- **Donanım sınırı ayrıntılı:** hangi NVIDIA kuşağının desteklendiği ve küçük bellek sonucunun gerçek kartla mı, sınırla mı ölçüldüğü ayrı belirtiliyor.
- **Deney modeli açıkça uyarılmış:** Inkling-2-Mini çalışsa bile aynı başarıyı göstermediği ve gece kullanımına önerilmediği yazıyor.
- **Dosya oku ve devam et yaklaşımı var:** uzman bölümleri ekran belleğine sığmayınca sistem belleğinden alınarak küçük kart denemesi mümkün olabiliyor.

## Dezavantajlar
- **Güçlü makine ister:** en az 16 GB belleğe sahip NVIDIA kart ve 32 GB sistem belleği öneriliyor.
- **Eğitim uzayabilir:** RAM boşken SSD'nin sürekli tam yükte kaldığı bildirildi ([#1](https://github.com/raspy135/Tsuki/issues/1)).
- **Sohbet kaydı özeldir:** parola, sağlık bilgisi veya başkasının sözleri eğitim verisine karışabilir.
- **Model yanlış şeyi öğrenebilir:** kötü bir gece modeli genel sorularda zayıflatabilir.
- **Sunucu eğitim sırasında durabilir;** dağıtım düzeltmeleri de bekliyor (PR #3, #4).
- **16 GB gerçek kart sonucu yok:** düşük bellek, 96 GB kartın yapay olarak sınırlandırılmasıyla ölçülmüş. Senin masaüstü kartındaki hız ve kararlılık ayrı sınanmalı.
- **AMD yolu kapalı:** SmallTide sunucusu AMD'de çalışsa bile gece eğitiminin çekirdeği yalnız CUDA içinde bulunuyor.
- **Bir geceyle öğrenme kanıtı kolay değildir:** model sana iyi yanıt veriyorsa bunun eğitim mi, istem mi, rastgelelik mi olduğunu ayırmalısın.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **155** · Fork: **18** · Açık issue/PR: **4** · Son commit: [2026-12-18](https://github.com/raspy135/Tsuki/commit/2cfde47857a8f6f6719e96eac6661a226a5e2c13) · Son sürüm: [v0.1.1](https://github.com/raspy135/Tsuki/releases/tag/v0.1.1) (2026-12-18) · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/raspy135/Tsuki)
- Değerlendirme (2026-12-30): **etkin** — v0.1.1 yayımlanmış, son değişiklik 18 Aralık 2026'da. Belgeler ve kayıtlar incelendi, model eğitilmedi.

## Best practices
- **Senaryo:** İlk eğitim → **Nasıl kullanılır:** Yapay 20 konuşma kullan ve önceki uyarlama dosyasını yedekle.
- **Senaryo:** Kalite kontrolü → **Nasıl kullanılır:** Eğitimden önce ve sonra aynı 30 soruyu sor; genel başarının düşmediğini gör.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Gece işinden önce sohbetleri süz, özel konuşmaları kuyruğa koyma.
- **Senaryo:** Veri seçimi → **Nasıl kullanılır:** On doğru teknik düzeltme ve on ilgisiz sohbet hazırla. Kişisel ad, telefon ve kod anahtarını eğitim klasörüne koymadan önce elle sil.
- **Senaryo:** Kontrol soruları → **Nasıl kullanılır:** Beş öğretmek istediğin, beş ilgisiz ve beş güvenlik sorusu seç. Yalnız istediğin beş cevabın düzeldiğine sevinme; diğer onun bozulmadığını da gör.
- **Senaryo:** Bellek planı → **Nasıl kullanılır:** İlk işi sunucu kapalıyken küçük bir sınırla dene. Hem NVMe hem RAM kullanımını yaz, bilgisayarın gece ısınıp kapanmadığını kontrol et.
- **Senaryo:** Sürüm → **Nasıl kullanılır:** Model, ek ağırlık, sohbet kaynağı ve çalışma komutunu tarihle sakla. Hangi ekin kötü cevabı ürettiğini bulmadan yeni gece başlatma.
- **Senaryo:** Geri dönüş → **Nasıl kullanılır:** Dünkü eki ayrı isimle hazır tut. Sabah kısa testte hata varsa kullanıcı mesajı gelmeden önce sunucuyu eski eke geçir.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Yerel eğitim de yedekleme, günlük ve paylaşılan model dosyasıyla sızabilir. Gece işine girecek konuşmayı kullanıcıdan ayrıca onaylat.
- **Senaryo:** İlk gece → **Nasıl kullanılır:** Eğitimi iş gününün hemen öncesine koyma. Boş bir günde çalıştır, sabah sunucunun açıldığını ve eski modelin cevap verdiğini kontrol et.
- **Senaryo:** Hafıza karşılaştırması → **Nasıl kullanılır:** Aynı bilgiyi önce kısa not olarak isteme ekle. Not yeterliyse modeli her gece değiştirmek yerine bu daha okunur ve kolay silinir yolu seç.

## Alternatifler
- **Bellek dosyası veya RAG** — Kişisel bilgiyi modelin ağırlığını değiştirmeden vermek yeterliyse.
- **Unsloth** — Eğitimi kendin başlatıp veri kümesini elle seçeceksen.
- **Axolotl** — Farklı model ve eğitim ayarlarıyla çalışacaksan.
- **LLaMA-Factory** — Farklı modellerde hazır eğitim akışı ve arayüz istiyorsan.
- **Letta** — Model ağırlığını değiştirmeden uzun süreli ajan hafızası araştıracaksan.

## Karar özeti
- ✅ **Kullan:** Uygun NVIDIA makinen var ve sürekli öğrenmeyi yedekli bir deney olarak inceleyeceksen.
- ❌ **Kullanma:** Günlük kullandığın tek modeli, özel sohbetleri veya kesintisiz sunucuyu riske atacaksan.
