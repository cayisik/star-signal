# iris — Bilimsel grafik ve çizimler için 17 ajan becerisi

**Repo:** https://github.com/JLSteenwyk/iris · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Iris, bilimsel grafik, anatomik çizim ve görsel özet hazırlamak için 17 beceriden oluşan ajan paketidir. Claude Code, Codex, OpenCode ve başka ajanlarla çalışır. Her örnekte kullanılan istem, kaynak veri ve tekrar edilebilir kontrol bulunur. İstersen "eşleşmiş ölçümlerde açık renk çizgi kullan" gibi tercihlerini saklayıp yeni figürlerde uygulatabilirsin.

## Kullanım alanları
- Araştırma tablosundan dağılım grafiği hazırlamak.
- Bir makale panelini açık veriyle yeniden çizmek.
- Anatomik ölçüyü şema üzerinde göstermek.
- Renk körlüğüne uygun figür hazırlamak.

## Avantajlar
- **Örnekler doğrulanabilir:** özgün panel, sayı ve düzenlenebilir dosya karşılaştırılıyor.
- **Parça parça kurulabilir;** yalnız gereken beceriyi alabilirsin.
- **Tercih yerel dosyada:** Iris Memory varsayılan olarak kendi bilgisayarında tutuluyor.
- **Yanlış yorumu öğretiyor:** penguen örneği toplu grafikte yönün nasıl tersine döndüğünü gösteriyor; lisans MIT.

## Dezavantajlar
- **Güzel grafik doğru analiz değildir:** test seçimi, sebep-sonuç ve örnekleme kararını denetlemez.
- **Kurulum gerekir:** Python kütüphaneleri, bazı işlerde R ayrıca lazım.
- **Örnek verilerin lisansı değişir;** yayımlanmış görseli yeniden kullanırken izin kontrol et.
- **Anatomik çizim uzman kontrolü ister;** ajan yapıyı yanlış gösterebilir.
- **Ortak tercih karışabilir:** aynı profili kullanan ajanlar kayıtlı stili görebilir; yeni proje için ayrı klasör kullan.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **309** · Fork: **10** · Açık issue/PR: **0** · Son commit: [2026-12-29](https://github.com/JLSteenwyk/iris/commit/893cf1bdb83708a56e788ed7a5b46e806cbc55fa) · Son sürüm: [v2.2.1](https://github.com/JLSteenwyk/iris/releases/tag/v2.2.1) (2026-12-29) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/JLSteenwyk/iris)
- Değerlendirme (2026-12-30): **aktif** — 18 Aralık 2026'da açıldı, 2.2.1 yayımlandı ve açık kayıt görünmüyor. Belgeler incelendi, figür üretilmedi.

## Best practices
- **Senaryo:** Makale grafiği → **Nasıl kullanılır:** Ham kayıt sayısı, eksik veri ve eksenleri önce tabloyla karşılaştır, sonra stili seç.
- **Senaryo:** Renk → **Nasıl kullanılır:** Renkle birlikte nokta şekli veya doğrudan etiket kullan, siyah-beyaz çıktı al.
- **Senaryo:** Hafıza → **Nasıl kullanılır:** `IRIS_MEMORY_DIR` ile proje klasörü ayır, laboratuvar kararını iki örnekte sınamadan paylaşma.

## Alternatifler
- **ggplot2** — R'de grafiğin her katmanını kendin yazacaksan.
- **Matplotlib** — Python veri akışında tam tekrar üretim istiyorsan.
- **PaperDraw** — LaTeX makalesinin bütün figürlerini birlikte planlayacaksan.

## Karar özeti
- ✅ **Kullan:** Bilimsel figürü kaynak ve kontrol adımıyla birlikte hazırlamak istiyorsan.
- ❌ **Kullanma:** İstatistik danışmanı, tek tuşla yayın onayı veya uzman kontrolsüz anatomik çizim arıyorsan.
