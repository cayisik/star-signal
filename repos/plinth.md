# Plinth — Yerel dil modelinin bilgisayara sığıp sığmayacağını indirmeden tahmin eder

**Repo:** https://github.com/sc117-labs/plinth · **Dil:** Rust · **Lisans:** Apache-2.0

## Ne işe yarar?
Plinth, yerel yapay zekâ modelinin bilgisayarında çalışıp çalışmayacağını büyük dosyayı indirmeden tahmin eder. Model başlığını okuyup ekran kartı belleği, RAM ve boş disk alanıyla karşılaştırır. Sonra uygun sürümü indirir, başlatır ve OpenAI ya da Anthropic biçimli tek yerel adres verir. Windows ve Linux için masaüstü uygulamasıdır.

## Kullanım alanları
- 40 GB indirmeden önce modeli elemek.
- Farklı uygulamaları aynı yerel modele bağlamak.
- İki model motorunu aynı bilgisayarda karşılaştırmak.
- İndirilmiş GGUF klasörünü içe aktarmak.

## Avantajlar
- **Ön karar açık:** hangi model sürümünün sığacağını indirmeden gösteriyor.
- **Adres değişmez:** modeli değiştirince Cline veya sohbet uygulamasını yeniden ayarlamazsın.
- **Dört motor seçeneği** ve güncellemeden önce deneme bulunuyor.
- **Hesap ve telemetri yok;** Apache 2.0 lisanslı.

## Dezavantajlar
- **Tahmin kesin değildir:** uzun belge ve paralel kullanım ek bellek ister.
- **macOS desteklenmiyor;** Windows kurulumu da imzasız.
- **Motor desteği kafa karıştırabilir:** RTX 4070 SUPER kaydında Basalt reddedilirken farklı motor öneriliyor ([#763](https://github.com/sc117-labs/plinth/issues/763)).
- **Bazı motorlar model dönüşümü ister;** ek disk alanı ayır.
- **Varsayılan indirme sırası `hf-mirror.com` ile başlayabiliyor;** kurum kuralın varsa Settings'ten değiştir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **269** · Fork: **13** · Açık issue/PR: **41** · Son commit: [2026-12-30](https://github.com/sc117-labs/plinth/commit/25932f3dccc19e20b9b997f251f925a3c5baf14b) · Son sürüm: [v0.2.6](https://github.com/sc117-labs/plinth/releases/tag/v0.2.6) (2026-12-29) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/sc117-labs/plinth)
- Değerlendirme (2026-12-30): **çok aktif** — 7 Aralık 2026'da açıldı, 0.2.6 yayımlandı. Açık kayıtların büyük bölümü Çince ve motor uyumluluğu üzerine. Belgeler incelendi, model çalıştırılmadı.

## Best practices
- **Senaryo:** İlk model → **Nasıl kullanılır:** İstediğin bağlam uzunluğunu gir, tahminin üstüne en az birkaç GB pay bırak ve küçük sürümle başla.
- **Senaryo:** Güvenli indirme → **Nasıl kullanılır:** Kaynak sırasını seç, SHA-256 sonucunu ve model lisansını kontrol et.
- **Senaryo:** Uygulama bağlama → **Nasıl kullanılır:** `127.0.0.1:17870/v1` adresini kullan; ağ paylaşımını gerekmedikçe açma.

## Alternatifler
- **LM Studio** — macOS veya daha olgun masaüstü model aracı istiyorsan.
- **Ollama** — Basit komut ve yaygın yerel API yetiyorsa.
- **llama.cpp** — Bütün ayarları kendin yöneteceksen.

## Karar özeti
- ✅ **Kullan:** Windows veya Linux'ta büyük model indirmeden önce seçenekleri daraltmak istiyorsan.
- ❌ **Kullanma:** Mac kullanıyorsan, imzalı kurulum şartsa veya tahmini hızın garanti olmasını bekliyorsan.
