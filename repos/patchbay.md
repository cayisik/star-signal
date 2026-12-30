# Patchbay — Claude Code, Codex ve OpenCode oturumlarını canlı gösteren yerel panel

**Repo:** https://github.com/ktataa/patchbay · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Patchbay son 24 saatin oturumlarını proje klasörüne göre gruplar. Bir isteğin hangi alt ajanları başlattığını, hangi komutların çalıştığını ve nerede onay beklendiğini gösterir.

Kayıt kalıplarında araç kullanımı ve hata satırı ayrı ele alınıyor. Tarayıcı tarafında runsOf ve processInRun gibi işlevler olayların hangi çalışmaya ait olduğunu düzenliyor. Yanlış durum gördüğünüzde önce ham kayıttaki olayı, ardından panelde bağlandığı çalışmayı denetleyin. İlgili dosyalar — [patterns.js](https://github.com/ktataa/patchbay/blob/de3b907cd4d4eb16c33ad1e52fe92d1767823785/patterns.js) ve [public/runs.js](https://github.com/ktataa/patchbay/blob/de3b907cd4d4eb16c33ad1e52fe92d1767823785/public/runs.js).

**Kurulum notu.** [package.json](https://github.com/ktataa/patchbay/blob/de3b907cd4d4eb16c33ad1e52fe92d1767823785/package.json) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `node >=20`. Paketin tanımladığı betikler arasında `test` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/ktataa/patchbay/tree/de3b907cd4d4eb16c33ad1e52fe92d1767823785) GitHub tarafından listelenen 43 dosyanın 11 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `docs/` (28) ve `public/` (4). `docs/` altında en sık görülen uzantıların dağılımı 16 `.png`, 6 `.gif` ve 6 `.mp4`. Test adlandırmasına uyan 1 kaynak dosyası arasında [test.js](https://github.com/ktataa/patchbay/blob/de3b907cd4d4eb16c33ad1e52fe92d1767823785/test.js) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor.

Bir ana oturumun başlattığı yardımcı süreçleri bağımsız kullanıcı görevleri gibi saymayın. Tek talebin altında tekrarlanan araç çağrılarıyla farklı oturumlarda yinelenen aynı işi ayrı izleyin.

Tekrar oynatılan bir istemi incelerken bekleme süresinin hangi bölümde toplandığını not edin. Bir yardımcı sürecin bitmesini beklemekle kullanıcının onayını beklemek farklı müdahaleler gerektirir.

## Kullanım alanları
- Yanıt bekleyen oturumları bulmak.
- Uzun bir isteği animasyon olarak yeniden izlemek.
- Oturumlar arasında tekrarlanan işleri belirlemek.

## Avantajlar
- npm bağımlılığı veya derleme adımı yok.
- Claude Code ve Codex kayıtlarını yerelde okur.
- Onay bekleyen oturumları üste taşır ve sekme başlığında sayar.

## Dezavantajlar
- Node.js 20 veya üzeri gerekir.
- OpenCode V2 için çalışan yerel servis ve PATH üzerinde opencode gerekir.
- Panelden ajan başlatamaz veya durduramazsınız.
- Terminali öne getirme işlevi macOS’ta Claude Code ile sınırlıdır.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **177** · Fork: **15** · Açık issue/PR: **0** · Son commit: [2026-12-21](https://github.com/ktataa/patchbay/commit/5499197105b3c94a4ba1818285ea8a9487a7235e) · Son sürüm: yok · Son push: 2026-12-24 · Arşiv: hayır · [GitHub](https://github.com/ktataa/patchbay)
- Değerlendirme (2026-12-27): aktif, henüz paketlenmiş GitHub sürümü yok.

**Geliştirme geçmişi.** [Ana dalda incelenen 20 kayıt](https://github.com/ktataa/patchbay/commits/de3b907cd4d4eb16c33ad1e52fe92d1767823785/) 2026-12-17 ile 2026-12-29 arasındaki 6 ayrı güne dağılıyor. Bunların 5 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

- [2026-12-29 · 824efd3](https://github.com/ktataa/patchbay/commit/824efd3e5fc3cb2b947715adcc71b00aae2134ea) — 31 dosyada 5 satır eklenmiş, 3 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `README.md` ve `docs/media/screenshots/01-home.png`.

- [2026-12-29 · 124ff56](https://github.com/ktataa/patchbay/commit/124ff56dc20d3b302b60cd9d2c553846ad93274d) — 2 dosyada 6 satır eklenmiş, 2 satır silinmiş. Değişen dosyalar — `usage.pl` ve `public/style.css`.

- [2026-12-28 · cc2e2ad](https://github.com/ktataa/patchbay/commit/cc2e2ad21666a67ea2d415e839a465252d37e6ff) — 7 dosyada 332 satır eklenmiş, 18 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `usage.js` ve `public/app.js`.

## Best practices

**Kesinti sonrası tutarlılık**

Patchbay panelini yeniden açtığınızda ana oturumu ve onun başlattığı yardımcıları aynı istem üzerinden izleyin. Bir bağlantı koptuğunda son gördüğünüz ekranla karşı uçta saklanan durum farklı olabilir. Deneme kaydına işlemin başlamasını, karşı taraftan gelen ilk işareti ve son doğrulamayı ayrı zamanlarla yazın. Ekran daha ilk yanıt gelmeden kapanırsa işlemin başarısız olduğunu varsaymak aynı isteği iki kez göndermenize yol açabilir. Önce bağımsız bir görünümden son durumu okuyun.

Aynı istemi önce tek ajanla, sonra iki yardımcıyla ele alın. Panele yansıyan süreleri toplamak yerine ilk komutla ana yanıt arasındaki geçen zamanı bulun. Yardımcıların birlikte çalıştığı bölümde süreler üst üste biner. Birinin beklediği sırada diğerinin tamamladığı iş varsa bunu not edin. Böylece tekrar oynatma görünümünde uzun görünen bir bölümün gerçekten gecikmeye yol açıp açmadığını değerlendirebilirsiniz. Aynı aracı çağıran iki yardımcıyı yalnız isim benzerliği nedeniyle yinelenen iş saymayın.

- **Senaryo:** İlk çalıştırma → **Nasıl kullanılır:** Depo klasöründe npm start çalıştırıp localhost:4317 adresini açın.
- **Senaryo:** Eksik oturum → **Nasıl kullanılır:** opencode service status çıktısında yerel adresi kontrol edin.
- **Senaryo:** Tekrarlanan işler → **Nasıl kullanılır:** İki oturumu yeniden oynatıp aynı dosya aramalarını proje talimatlarına ekleyin.

**Uygulama örneği.** Bir oturum test çıktısı üretirken diğeri kullanıcı kararını beklesin. Panelde iki satırın durumlarını ve son hareket saatlerini gerçek terminallerle karşılaştırın. Ardından ilk komutun çıktısını bir süre susturun. Sessiz bir derlemeyi bekleyen ajan sanmak yanlış oturuma müdahale etmenize yol açabilir. Özellikle birden çok ajan aynı dizinde çalışıyorsa kimliği yalnız klasör adından çıkarmayın.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/ktataa/patchbay/blob/de3b907cd4d4eb16c33ad1e52fe92d1767823785/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık.

## Alternatifler
Terminalde bekleyen işe doğrudan yazmanız gerekiyorsa tmux küçük bir ek yükle bu ihtiyacı karşılar. Patchbay farklı araçların durumlarını bir bakışta okumak için değerlidir. Langfuse ile ölçülen model çağrılarını terminal satırlarıyla bire bir eşleştirmeden önce bir görevin birden fazla çağrı üretebildiğini hesaba katın.

- **tmux** — Birden fazla terminali doğrudan yönetmek için.
- **Langfuse** — Uygulama düzeyinde model çağrılarını ekipçe incelemek için.

## Karar özeti
- ✅ **Kullan:** Aynı bilgisayardaki ajanları ve bekleyen onayları tek ekranda görmek istiyorsan.
- ❌ **Kullanma:** Uzak makinelerdeki ajanlara panelden komut vermen gerekiyorsa.
