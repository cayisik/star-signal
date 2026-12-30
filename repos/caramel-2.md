# caramel-2 — Apple Silicon üzerinde çevrimdışı İngilizce konuşma üreten ses modeli

**Repo:** https://github.com/naklecha/caramel-2 · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
Caramel-2, yazıyı insan gibi duraksayan, kekeleyen ve gülebilen İngilizce konuşmaya çeviren bir ses modelidir. Apple silicon Mac'te internetsiz çalışır; bir kadın ve bir erkek sesi, altı ses tonu var. Komut satırından, Python'dan veya yerel web sayfasından kullanılır ve 48 kHz WAV üretir. Doğal sonuç için varsayılan olarak dört deneme yapıp en temizini seçer.

## Kullanım alanları
- Oyun veya kısa film için İngilizce replik taslağı hazırlamak.
- İki kişilik podcast ya da telefon konuşması denemek.
- Uygulamaya çevrimdışı İngilizce ses eklemek.
- Aynı cümleyi farklı tonlarda karşılaştırmak.

## Avantajlar
- **Yerel ve ücretsiz:** 2,4 GB'lık indirmeden sonra hesap veya internet gerekmez.
- **Doğal kusurlar yazılabilir:** "um", tekrar ve kısa-orta-uzun duraklama metinle yönlendirilir.
- **Akışlı üretim:** geliştirici M3 Pro'da ilk sesin yaklaşık 0,2 saniyede geldiğini bildiriyor.
- **Ticari kullanım serbest:** Apache 2.0; modeli paylaşırsan LICENSE, NOTICE ve Cloudy atfını korumalısın.

## Dezavantajlar
- **Türkçe konuşmaz;** yalnız iki İngilizce ses var, kendi sesini ekleme desteği henüz yok.
- **Mac dışı denenmemiş:** NVIDIA veya Linux için kodu uyarlaman gerekebilir.
- **Uzun metin ve rakamda hata artar:** README kısa cümle ve yazıyla sayı öneriyor.
- **Gülme garanti değil:** ayrı bir komutu yok, model cümleye göre karar veriyor.
- **Düzeltmeler bekliyor:** açıldığı günden beri ana dal değişmemiş; web arayüzü ve boş ses düzeltmeleri PR'da.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **903** · Fork: **80** · Açık issue/PR: **21** · Son commit: [2026-12-16](https://github.com/naklecha/caramel-2/commit/f44268ee688ffb1d857c65905e0e35a5e5dd30f8) · Son sürüm: yok · Son push: 2026-12-16 · Arşiv: hayır · [GitHub](https://github.com/naklecha/caramel-2)
- Değerlendirme (2026-12-30): **durgun** — 16 Aralık 2026'da yayımlandı ve aynı gün son kez değişti. "En iyi" iddiası ekibin kendi görüşü. Belgeler incelendi, ses üretilmedi.

## Best practices
- **Senaryo:** Diyalog → **Nasıl kullanılır:** Her repliği bir-üç cümlelik ayrı dosya yap, iki ses kullan ve sonra birleştir.
- **Senaryo:** Uygulama → **Nasıl kullanılır:** Python'da `CaramelEngine` ile modeli bir kez yükle; her cümlede yeniden başlatma.
- **Senaryo:** Kalite → **Nasıl kullanılır:** Aynı metni üç `--seed` ile üret, sayı ve özel adları kulakla kontrol et.

## Alternatifler
- **VoxCPM2** — Türkçe veya çok dilli ses gerekiyorsa.
- **Piper** — Zayıf cihazda hafif ve hızlı seslendirme yetiyorsa.
- **ElevenLabs** — Geniş ses kitaplığı ve bulut hizmeti istiyorsan.

## Karar özeti
- ✅ **Kullan:** Apple silicon Mac'te kısa, doğal İngilizce diyalog üretmek istiyorsan.
- ❌ **Kullanma:** Türkçe, uzun kitap seslendirme, kendi sesini kopyalama veya sınanmış Windows desteği gerekiyorsa.
