# infinitary-apps — Birden çok yapay zekâ ajanını yöneten masaüstü uygulaması

**Repo:** https://github.com/infinitary-labs/infinitary-apps · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Infinitary, birden çok yapay zekâ ajanını tek bir "birinci zabit" üzerinden yönetmeni sağlayan masaüstü uygulamasıdır. İşi yazarak veya konuşarak anlatırsın; koordinatör planlar ve her görevi ayrı çalışma kopyasındaki bir ajana verir. Sonuçlar uzun sohbet yerine karar kartları olarak gelir. Kendi Claude, Codex, Grok, Copilot aboneliğini veya API anahtarını kullanır.

## Kullanım alanları
- Aynı projede birkaç hatayı paralel çözdürmek.
- Araştırma, kod ve test işini ayrı ajanlara bölmek.
- Karar gerektiren değişiklikleri kanıtıyla görmek.
- Düzenli işleri zamanlayıp sonuçlarını kartta toplamak.
- Evdeki güçlü bilgisayarı iPhone'dan yönetmek.

## Avantajlar
- **Tek giriş noktası:** her ajan oturumunu ayrı izlemek gerekmez.
- **Ayrı çalışma kopyaları:** görevler birbirinin dosyasını doğrudan ezmez.
- **Birleştirmeden önce sorar:** varsayılan ayar senin onayını bekler.
- **Sağlayıcı seçimi açık:** işler kendi hesabınla doğrudan sağlayıcıya gider.
- **Masaüstü ve telefon desteği** var, kod MIT lisanslı.

## Dezavantajlar
- **Paralel ajan pahalı olabilir:** her görev abonelik kotanı veya API bakiyeni tüketir.
- **Kart, kod incelemesinin yerine geçmez:** "diff yok" yaklaşımı ince hataları özetin arkasında bırakabilir.
- **Windows deneysel:** yalnız x64 Windows 11; kurulum imzasız ve iki uyarı gösteriyor.
- **Bilgisayar açık kalmalı:** koordinatör makine uyuyunca çalışmaz.
- **Kullanım verisi varsayılan olarak gönderilir:** Settings → General → Sharing'den kapatılır; günlük ilk güncelleme denetimi yine kimliksiz sayılır.
- **Türkçe README veya arayüz listelenmiyor.**

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **2.124** · Fork: **482** · Açık issue/PR: **1732** · Son commit: [2026-12-30](https://github.com/infinitary-labs/infinitary-apps/commit/80fc388efecb3701b57df46b35603885c48a28dc) · Son sürüm: [v0.8.23](https://github.com/infinitary-labs/infinitary-apps/releases/tag/v0.8.23) (2026-12-28) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/infinitary-labs/infinitary-apps)
- Değerlendirme (2026-12-30): **çok aktif** — 19 Kasım 2026'da açıldı, günde birçok kayıt açılıyor. Hız yüksek, ama kart ve görev durumlarıyla ilgili hatalar da sık. Belgeler incelendi, uygulama kurulmadı.

## Best practices
- **Senaryo:** İlk iş → **Nasıl kullanılır:** Zararsız bir depoda iki küçük görev ver; harcamayı ve üretilen dal farklarını kontrol et.
- **Senaryo:** Hata düzeltme → **Nasıl kullanılır:** Önce hatayı gösteren testi iste. Kartı onaylamadan aynı testi ve gerçek dosya farkını kendin gör.
- **Senaryo:** Maliyet → **Nasıl kullanılır:** Paralel görev sayısını sınırlı tut, basit işlere daha ucuz model ata.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** İlk açılışta Sharing ayarını kapat ve hangi projenin hangi sağlayıcıya gittiğini not et.

## Alternatifler
- **orca** — Ajanları ayrı çalışma ağaçlarında daha doğrudan yönetmek istiyorsan.
- **herdr** — Terminal bölmeleriyle birden çok ajan izlemek yetiyorsa.
- **Codex CLI / Claude Code** — Tek ajan ve tek görevle çalışıyorsan.

## Karar özeti
- ✅ **Kullan:** Birçok ajan görevini tek yerde toplayıp yalnız karar noktalarında devreye girmek istiyorsan.
- ❌ **Kullanma:** Kota sınırlıysa, her satırı süreç içinde görmek istiyorsan veya kararlı Windows desteği gerekiyorsa.
