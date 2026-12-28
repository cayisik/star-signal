# open-recursion — deney sonuçlarındaki iyileşme iddialarını denetleme

**Repo:** https://github.com/DeepNeuron/open-recursion · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
Open Recursion, yapay zekâ araştırmalarında iddiaları deney kayıtlarına bağlayan araçlar sunar. Örnekte 80 tamamlanan denemenin 56’sı başarılıdır. Plandaki 20 zaman aşımı da sayılınca başarı oranı %70’ten %56’ya iner.

## Kullanım alanları
- Bir kıyaslama raporunu incelemek.
- İki bağımsız değerlendirmeyi karşılaştırmak.

## Avantajlar
- Tarayıcıda puanlama kuralı değiştirilebilir.
- İncelenen dosyanın sonradan değişip değişmediği kontrol edilebilir.

## Dezavantajlar
- Eksik deney kayıtları sonucu belirsiz bırakır.
- Özyinelemeli zekâ projenin araştırma hedefidir. Araçlar bu yeteneği kanıtlamaz.

## Repo sağlığı
- Son commit: [2026-12-27](https://github.com/DeepNeuron/open-recursion/commit/0bf8813c26786049435820a24995ce3471f471bc) · Yıldız: **321** · Fork: 58 · Açık issue/PR: 4 · Son sürüm: yok
- Değerlendirme (2026-12-28): Aktif araştırma deposu, henüz sürüm yayımlanmamış.

## Best practices
- **Senaryo:** Raporlama → **Nasıl kullanılır:** %50 tabana göre 6 puanlık artışı %12 göreli artıştan ayırın.
- **Senaryo:** İnceleme → **Nasıl kullanılır:** İki hakemin zaman aşımı kararlarını deneme kimliğine göre eşleştirin.

## Alternatifler
- **MLflow** — deney takibi için.
- **DVC** — veri sürümleme için.

## Karar özeti
- ✅ **Kullan:** Puanlama tercihlerinin bir iddiayı nasıl değiştirdiğini göstermek istiyorsan.
- ❌ **Kullanma:** Hazır bir model eğitim platformu arıyorsan.
