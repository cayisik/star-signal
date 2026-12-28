# opentick — Grafik ve sanal işlem terminali

**Repo:** https://github.com/RitOnchain/opentick · **Dil:** HTML · **Lisans:** MIT

## Ne işe yarar?
Tarayıcı demosu Binance üzerinden dört USDT çiftini izler ve bağlantı kurulamazsa örnek verilere geçebilir. Yerel Rattle uygulaması varsayılan olarak fiyatları kendisi üretir.

## Kullanım alanları
- Mumları tekrar oynatmak
- Emir defterini incelemek
- Fiyat alarmı denemek
- Sanal portföy izlemek

## Avantajlar
- Hesap gerekmez
- Sekiz zaman aralığı sunar
- Grafikte çizim yapılır
- Yerel örnekler tekrarlanabilir

## Dezavantajlar
- Tüm işlemler sanaldır
- Yerelde canlı veri için adaptör gerekir
- Yerel hedef x86-64 Linux
- Web demosu ayrı JavaScript uygulamasıdır

## Repo sağlığı
- Son commit: [2026-12-20](https://github.com/RitOnchain/opentick/commit/5ca2a77fc4cc3e97cfd19509753653a6c237b265) · Yıldız: **1745** · Fork: 238 · Açık issue/PR: 7 · Son sürüm: yok
- Değerlendirme (2026-12-28): Yakın zamanda güncellendi, yayımlanmış sürüm yok.

## Best practices
- **Senaryo:** Ders → **Nasıl kullanılır:** Önce veri kaynağı rozetini gösterin.
- **Senaryo:** Tekrar → **Nasıl kullanılır:** Aynı mum aralığını seçin.
- **Senaryo:** Hata raporu → **Nasıl kullanılır:** Web veya yerel motoru belirtin.

## Alternatifler
- TradingView — daha geniş piyasa kapsamı için
- Lightweight Charts — kendi sayfanıza grafik eklemek için

## Karar özeti
- ✅ **Kullan:** Çevrimdışı verilerle grafik okuma pratiği yapmak istiyorsanız.
- ❌ **Kullanma:** Yerel kurulumda hazır canlı veri veya gerçek emir iletimi gerekiyorsa.
