# Benson — Sesli komutla ekrandaki uygulamaları yöneten masaüstü asistanı

**Repo:** https://github.com/kenveroworks/benson · **Dil:** C#, Swift · **Lisans:** MIT

## Ne işe yarar?
Benson, ekranı görüp senin yerine tıklayan, yazan ve kaydıran sesli bir masaüstü asistanıdır. macOS, Windows ve Linux'ta çalışır; OpenAI'nin Skydive ürününe açık kaynak alternatif olarak tanıtılıyor. "Benson" deyip isteğini söylersin, cümlen bitmeden uygulamayı açmaya başlayabilir. Abonelik yerine kendi API anahtarını kullanırsın: OpenRouter, Anthropic veya OpenAI. ChatGPT Plus/Pro hesabıyla giriş de beta olarak var.

## Kullanım alanları
- Takvim, tarayıcı, e-posta ve ayarlarda sesle iş yaptırmak.
- Ekrandaki bir şeyi gösterip "bu ne?" diye sormak.
- "İndirme bitince haber ver" gibi bir pencereyi izletmek.
- Tekrarlanan işi bir kez gösterip beceri olarak kaydetmek.
- Hafta içi her sabah aynı uygulamaları açtırmak.
- Claude Code veya Codex'in bilgisayarı MCP üzerinden kullanmasını sağlamak.

## Avantajlar
- **Ses varsayılan olarak bilgisayarda çözülür;** yalnız Hybrid seçeneğinde anlaşılmayan kısım buluta gider.
- **Onay ister:** dosya silmeden, ödeme yapmadan ve mesaj göndermeden önce sorar.
- **Durdurması kolay:** iki kez Esc veya "stop" durdurur, fareyi oynatmak duraklatır, "undo that" geri alır.
- **Maliyet kontrolü:** uygulama açma, kaydırma, dikte ve geri alma ücretsiz; günlük sınır aşılmadan önce uyarır.
- **Üç platform:** macOS 14+, Windows 10/11 ve Linux.
- **MIT lisanslı** ve imzalı güncelleme kullanıyor.

## Dezavantajlar
- **Ekran görüntüsü dışarı gider:** anahtarını eklediğin yapay zekâ sağlayıcısı görüntüyü alır. Parola ve kart numarası maskeleniyor ama maskeleme her özel bilgiyi yakalamayabilir.
- **Erken başlaması iki uçlu:** cümle bitmeden eylem başlattığı için düzeltmen geç kalabilir.
- **Platformlar eşit değil:** görsel üretme ve mini uygulama yalnız Mac'te. Linux'ta Wayland deneysel, pencere izleme yalnız X11'de.
- **Mac'te Apple silicon şart;** Intel Mac desteklenmiyor.
- **Yeni macOS'ta ses sorunu:** macOS 27.4'te ses girişinin çalışmadığı bildirilmiş ve kayıt açık ([#35](https://github.com/kenveroworks/benson/issues/35)).
- **DeepSeek anahtarı doğrudan kullanılamıyor:** OpenRouter üzerinden geçmek gerekiyor ([#39](https://github.com/kenveroworks/benson/issues/39)).
- **Karşılaştırma tablosu üreticinin kendisinden:** hız ve maliyet iddiaları bağımsız ölçülmemiş.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **416** · Fork: **68** · Açık issue/PR: **5** · Son commit: [2026-12-30](https://github.com/kenveroworks/benson/commit/3f585135ae638dbb39ac3dd89c3155b7231148d6) · Son sürüm: [v2.0.0](https://github.com/kenveroworks/benson/releases/tag/v2.0.0) (2026-12-30) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/kenveroworks/benson)
- Değerlendirme (2026-12-30): **çok aktif, çok genç** — 16 Aralık 2026'da açıldı; iki haftada 2.0.0'a geldi. README ve açık kayıtlar incelendi, uygulama kurulup denenmedi. Büyük sürüm geçişinde kısayollarını yeniden sına.

## Best practices
- **Senaryo:** İlk kullanım → **Nasıl kullanılır:** Boş bir belgede dikte, "stop" ve "undo that" komutlarını dene; durdurma yolunu öğrenmeden gerçek işe geçme.
- **Senaryo:** E-posta → **Nasıl kullanılır:** Taslakta durmasını söyle, alıcıyı ve metni kendin kontrol edip gönder.
- **Senaryo:** Gizli ekran → **Nasıl kullanılır:** Banka, sağlık ve müşteri verisi açıkken kullanma; maskelemeye güvenip görüntü gönderme.
- **Senaryo:** Maliyet → **Nasıl kullanılır:** Günlük sınırı düşük tut, bir hafta kullanıp sağlayıcı panelindeki gerçek harcamayla karşılaştır.
- **Senaryo:** Tekrarlanan iş → **Nasıl kullanılır:** Önce bir kez kendin göster, beceri olarak kaydet, zamanlamadan önce birkaç kez elle çalıştır.

## Alternatifler
- **OpenHoot** — Yalnız Mac'te dikte gerekiyorsa.
- **Voice Control** — Mac'te yapay zekâsız, sabit ses komutları yetiyorsa.
- **Skydive** — Oyun ve 3B gibi hızlı görsel işler ana kullanımınsa ve ChatGPT Pro ya da Business Premium'un varsa.

## Karar özeti
- ✅ **Kullan:** Günlük masaüstü işlerini sesle yaptırmak, kendi API anahtarını kullanmak ve kritik adımları onaylamak istiyorsan.
- ❌ **Kullanma:** Ekran görüntüsünün hiçbir sağlayıcıya gitmemesi gerekiyorsa, Intel Mac kullanıyorsan veya her eylemin komut bitene kadar beklemesi şartsa.
