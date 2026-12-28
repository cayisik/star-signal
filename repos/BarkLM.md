# BarkLM — Havlama ve yüz görüntüsünden köpeğin olası niyetini tahmin eden prototip

**Repo:** https://github.com/GudevPatrik/BarkLM · **Dil:** Jupyter Notebook · **Lisans:** MIT

## Ne işe yarar?
BarkLM Raspberry Pi üzerinde havlamayı algılar. Ses ve yüz görüntüsünden oyun veya uyarı gibi sekiz niyete olasılık atar. Ekrandaki cümle tahminin insan dilinde özetidir.

## Kullanım alanları
- Ses ve görüntüyü birlikte işleyen bir sistemi incelemek.
- Birden fazla cihazın olaylarını örnek panelde izlemek.

## Avantajlar
- BarkNet-Edge bağlantı kesildiğinde yerel tahmin sağlayabilir.
- Demo altı cihaz ve 400 olayla paneli donanım olmadan denemeyi sağlar.

## Dezavantajlar
- Yayımlanan deney yalnızca yerel modeli 800 sentetik klipte değerlendiriyor. Gerçek köpeklerde doğruluk bilinmiyor.
- Bulut yolunda ses ve görüntü OpenAI’a gider. Ağrı etiketi veteriner değerlendirmesi yerine geçmez.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **221** · Fork: **14** · Açık issue/PR: **0** · Son commit: [2026-12-15](https://github.com/GudevPatrik/BarkLM/commit/2b1b0fd655a0493cfc540cdc66c43a4d8f29985f) · Son sürüm: yok · Son push: 2026-12-19 · Arşiv: hayır · [GitHub](https://github.com/GudevPatrik/BarkLM)
- Değerlendirme (2026-12-28): Sürüm yayımlanmamış. Sentetik testler sistemin işleyişini gösteriyor.

## Best practices
- **Senaryo:** Panel denemesi → **Nasıl kullanılır:** Demo olaylarını cihaz kimliğine göre ayırıp zamanlarını karşılaştırın.
- **Senaryo:** Model değerlendirmesi → **Nasıl kullanılır:** Aynı köpeğin kayıtlarını eğitim ve test kümelerine dağıtmayın.

## Alternatifler
- **YAMNet** — genel ses olaylarını sınıflandırmak için.
- **ELAN** — davranışları videoda elle etiketlemek için.

## Karar özeti
- ✅ **Kullan:** Çok kipli bir araştırma prototipini incelemek istiyorsan.
- ❌ **Kullanma:** Güvenilir bir havlama çevirisi veya sağlık kararı bekliyorsan.
