# TsubuNova — Tarayıcıda çevrimdışı 3B oyun efektleri tasarlayan editör

**Repo:** https://github.com/HarukiExplorer/TsubuNova · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
TsubuNova, oyunlar için kıvılcım, duman, ışın ve büyü efekti hazırlayan bir tarayıcı düzenleyicisidir. 256 parçayı birleştirebilir veya 88 hazır efektten başlayabilirsin. Efekti döndürür, ağır çekimde izler ve ses ekleyebilirsin. Sonucu Unreal, Unity, Godot paketi ya da şeffaf PNG kareleri olarak alırsın. İndirilen sürüm internetsiz çalışır.

## Kullanım alanları
- 2B oyun için duman animasyonu hazırlamak.
- Büyünün hazırlık, atış ve çarpma anını tasarlamak.
- Aynı efekti üç oyun motorunda denemek.
- Ajanla MCP üzerinden efekt çeşitleri üretmek.

## Avantajlar
- **Hazır başlangıç bol:** 88 birleşim ve 10 düzenlenebilir beceri var.
- **Motor bağımsız:** Unreal, Unity, Godot ve PNG çıktısı veriyor.
- **Vuruş yeniden oynatılır:** aynı girdiyi kaydedip çarpma anını inceleyebilirsin.
- **Temel kullanım çevrimdışı ve anahtarsız;** lisans MIT.

## Dezavantajlar
- **Web demosu sınırlı:** motor paketi, PNG atlası ve MCP için yerel sürüm gerekir.
- **WebGL 2 ister;** Mac ve Linux'ta Node.js 22.15+ ile başlatılır.
- **Kayıtlar 30 saniyeyi geçemez;** PNG karelerinde kamera açısı sabitlenir.
- **Yapay zekâ ses üretimi ayrı kurulum:** Python, model erişimi ve ek disk ister.
- **Uyumluluk denetimi oyununu test etmez:** performans ve görünümü motorda kontrol etmelisin. Arayüzde Türkçe yok.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **522** · Fork: **56** · Açık issue/PR: **1** · Son commit: [2026-12-30](https://github.com/HarukiExplorer/TsubuNova/commit/67954b354f3043e28263e00df5db0811a2352315) · Son sürüm: [v5.1.0](https://github.com/HarukiExplorer/TsubuNova/releases/tag/v5.1.0) (2026-12-26) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/HarukiExplorer/TsubuNova)
- Değerlendirme (2026-12-30): **çok aktif** — 15 Aralık 2026'da açıldı, 5.1.0 yayımlandı, tek açık PR var. Belgeler incelendi, efekt dışa aktarılmadı.

## Best practices
- **Senaryo:** İlk efekt → **Nasıl kullanılır:** Moon Garden'ı aç, tek renk ve hız değiştir, sonra JSON olarak sakla.
- **Senaryo:** 2B oyun → **Nasıl kullanılır:** Kamera açısını oyundaki görünüme sabitle, 64 karelik PNG'nin bellek boyutunu ölç.
- **Senaryo:** Motor testi → **Nasıl kullanılır:** Önce verilen örnek sahneyi çalıştır, sonra aynı anda 20 efektle kare hızına bak.

## Alternatifler
- **Niagara** — Yalnız Unreal içinde ayrıntılı efekt yapacaksan.
- **Unity VFX Graph** — Bütün üretimin Unity'deyse.
- **pixelfx** — Piksel tarzında 2B efekt yetiyorsa.

## Karar özeti
- ✅ **Kullan:** Tek efekti farklı motorlara taşımak veya hızlıca oyun efekti fikri üretmek istiyorsan.
- ❌ **Kullanma:** Yalnız web demosuyla paket almak, uzun sahne hazırlamak veya motora özgü ince ayar yapmak istiyorsan.
