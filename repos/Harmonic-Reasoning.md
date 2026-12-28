# Harmonic Reasoning — robot hareketlerini yeni gözlemlerle güncelleyen openpi tabanlı araştırma kodu

**Repo:** https://github.com/houlong-xiong/Harmonic-Reasoning · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
Harmonic Reasoning kamera verisini ve dil komutlarını harekete çeviren bir modeli eğitir. Robot hareket ederken model yeni gözlemleri işleyip sonraki adımları günceller.

## Kullanım alanları
- İki kollu robot verisiyle eğitim yapmak.
- Kamera gecikmesinin etkisini ölçmek.
- Hareket planını farklı sıklıklarda yenilemek.
- Aynı görevde standart openpi ile karşılaştırma yapmak.

## Avantajlar
- Algılama ve hareket ayrı akışlarda ilerler.
- Akışlar aynı model ağırlıklarını kullanır.
- Tek GPU'da birden fazla işlem çalıştırılabilir.
- ALOHA ve Acone için eğitim ayarları hazırdır.

## Dezavantajlar
- NVIDIA GPU gerekir.
- Transformers paketine elle yama uygulanır.
- Eşzamansız işlemlerde gecikmenin kaynağını bulmak zordur.
- GEN-0'dan esinlenen bağımsız uygulama, resmî modelle eşdeğerlik garantisi sunmaz.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **552** · Fork: **6** · Açık issue/PR: **0** · Son commit: [2026-12-23](https://github.com/houlong-xiong/Harmonic-Reasoning/commit/e7fad6c82ab7f6182faee17579b5ec255ea7ae16) · Son sürüm: yok · Son push: 2026-12-23 · Arşiv: hayır · [GitHub](https://github.com/houlong-xiong/Harmonic-Reasoning)
- Değerlendirme (2026-12-27): aktif araştırma projesi. Henüz paketlenmiş sürüm yok.

## Best practices
- **Senaryo:** Tekrarlanabilir kurulum → **Nasıl kullanılır:** Alt modüllerle klonlayıp yamayı ayrı bir sanal ortamda uygulayın.
- **Senaryo:** ALOHA verisi → **Nasıl kullanılır:** `pi05_harmonic_aloha` ile küçük bir eğitim denemesi yapın.
- **Senaryo:** Gecikme testi → **Nasıl kullanılır:** Aynı kayıt üzerinde işçi sayısını değiştirip gözlemden komuta kadar geçen süreyi ölçün.

## Alternatifler
- **openpi** — temel π₀ ve π₀.₅ deneyleri için.
- **LeRobot** — robot verisi toplama ve oynatma için.

## Karar özeti
- ✅ **Kullan:** Robot hareket ederken planı güncellemenin etkisini araştırıyorsan.
- ❌ **Kullanma:** Hazır bir robot kontrol ürünü veya resmî GEN-0 ağırlıkları arıyorsan.
