# OpenDive — Ses veya metinle uygulamalar arasında çalışan masaüstü ajanı

**Repo:** https://github.com/elreco/opendive · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
OpenDive, sesle veya yazıyla verdiğin işi bilgisayarda uygulayan masaüstü yardımcısıdır. Pencere açabilir, düğmeleri gösterebilir ve fareyle klavyeyi kullanabilir. Codex aboneliği, Gemini Live veya yerel Ollama ile Whisper seçenekleri vardır. Bazı kısa komutlar hesap olmadan da çalışır.

## Kullanım alanları
- Bir programın kullanımını ekranda öğrenmek.
- Sesle klasör veya uygulama açmak.
- Tekrarlı bilgisayar işini ajana vermek.
- Erişilebilirlik için ekrandaki öğeleri etiketletmek.

## Avantajlar
- **Kontrol düzeyi seçilir:** Dry run yalnız planı gösterir, Guide yol tarif eder, Drive işi yapar.
- **Üç büyük sistem:** Windows, macOS ve Linux için x64 ve ARM paketleri var.
- **Yerel seçenek:** Ollama ve Whisper ile bulutsuz kurulum düşünülmüş.
- **Hesapsız deneme:** `label Hello` ve `open downloads` gibi komutlar hazır.

## Dezavantajlar
- **Ekranın paylaşılabilir:** GPT-Live ana ekranı sürekli gönderiyor ve ayrıca ücretlendiriliyor; özel pencereleri kapat.
- **Güvenilirlik kayıtları birikmiş:** #49, #56, #59, #60 ve #61 açık.
- **Windows paketi imzasız;** Mac paketi de geçici imzalı, işletim sistemi uyarı verebilir.
- **Yanlış tıklama gerçek sonuç doğurur:** mesaj, silme ve ödeme işleri gözetim ister.
- **Yerel model daha zayıf kalabilir;** küçük modelin ekranı doğru okuduğunu ayrıca sınamalısın.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **200** · Fork: **34** · Açık issue/PR: **10** · Son commit: [2026-12-27](https://github.com/elreco/opendive/commit/63f31dd4fd2294032f674ec6a7571be94bb77a02) · Son sürüm: [v1.11.24](https://github.com/elreco/opendive/releases/tag/v1.11.24) (2026-12-27) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/elreco/opendive)
- Değerlendirme (2026-12-30): **etkin** — v1.11.24 yayımlanmış ve hızlı değişiyor. Belgeler ve kayıtlar incelendi, bilgisayar yönettirilmedi.

## Best practices
- **Senaryo:** İlk kullanım → **Nasıl kullanılır:** Dry run ile planı oku, ardından `open downloads` gibi geri alınabilir bir iş dene.
- **Senaryo:** Ekran gizliliği → **Nasıl kullanılır:** Canlı moddan önce parola, sohbet ve müşteri pencerelerini kapat.
- **Senaryo:** Önemli işlem → **Nasıl kullanılır:** Drive yerine Guide seçip gönderme veya silme düğmesine kendin bas.

## Alternatifler
- **cua** — Ajanı kendi bilgisayarın yerine ayrı bir ortamda çalıştıracaksan.
- **ui-harness** — Mac ve Chrome'u kullandığın ajana MCP ile bağlayacaksan.
- **Playwright** — Yalnız belirli web adımlarını tekrarlayacaksan.

## Karar özeti
- ✅ **Kullan:** Sesli bilgisayar yardımcısını önce Dry run ve düşük riskli işlerle denemek istiyorsan.
- ❌ **Kullanma:** Ekranını buluta gönderemiyor veya her tıklamayı izleyemiyorsan.
