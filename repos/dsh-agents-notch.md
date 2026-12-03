# dsh-agents-notch — Windows'ta DeepSeek Harness oturumlarının hangisinin seni beklediğini gösteren ekran çentiği

**Repo:** https://github.com/iArxic/dsh-agents-notch · **Dil:** C# (WPF) + JavaScript · **Lisans:** MIT

## Ne işe yarar?
Ekranın üstünde, her zaman üstte duran küçük bir "çentik" (notch) açıyor; her DSH oturumu bir robot olarak görünüyor ve tek bakışta hangisinin çalıştığı, hangisinin seni beklediği, hangisinin bittiği ya da hata verdiği anlaşılıyor. Oturum seni beklemeye başladığında çentik, nedeni ve **Open** düğmesiyle birlikte bir uyarıya dönüşüyor ve tek tıkla o oturuma geçiyor. Amaç, birden çok oturum açıkken "acaba bir şey bekliyor mu" diye pencere değiştirmeyi ortadan kaldırmak.

## Kullanım alanları
- **Paralel ajan çalıştırma:** 3-5 oturum aynı anda çalışırken hangisinin onay/cevap beklediğini görmek
- **Odak koruma:** Tarayıcıda veya başka bir uygulamada çalışırken DSH'ye dönmeden durumu izlemek
- **Uzun görev takibi:** Uzun bir turun aracını, adımını ve bağlam doluluğunu tek satırda görmek
- **Hızlı geçiş:** Uyarıdan veya panodan **Open** ile ilgili oturumu öne getirmek (simge durumundan veya sistem tepsisinden)
- **Bitiş/hata yönetimi:** Bitmiş veya hata vermiş oturumu satırdaki ✕ ile kapatmak
- **Sunum/toplu izleme:** Birden çok ekran ve bağlantı noktası (anchor/screen) arasında taşımak

## Avantajlar
- **Gerçek bir boşluğu kapatıyor:** Kenar çubuğu yalnızca uygulama öndeyken görünür; çentik, başka bir penceredeyken de "hangi oturum bekliyor" sorusunu yanıtlıyor
- **UX özenli:** Hiç odak almıyor, fare üzerinden geçerken hayalete dönüşüp tıklamayı altındaki pencereye geçiriyor, tam ekran uygulamada gizleniyor, üst kenara bastırınca hemen açılıyor, hareket azaltma ayarına uyuyor
- **Dürüst metrikler:** Bağlam bütçesi bilinmiyorsa yüzde çubuk göstermiyor, sadece token sayısı veriyor ("uydurulmuş paydaya göre yüzde" yok); host yanıt vermeyince çentik griye düşüp son sinyal zamanını yazıyor
- **Hafif eklenti, kendi kendine yeten pencere:** Eklenti ~30 KB; pencere ayrı bir tek dosya olarak GitHub release'ten indiriliyor, SHA-256 ile doğrulanıyor, .NET kurulumu gerekmiyor
- **Yerel ve şeffaf:** Veri `$DSH_HOME/state/agents-notch/` altında; ilk indirme dışında ağ trafiği yok, her şey makinede kalıyor
- **Test edilebilir:** 65 test ve `desktop/fixtures/` ile harness çalıştırmadan her durumu/ifadeyi ekran görüntüsüne alabiliyor; README'deki tüm görseller pencerenin kendisiyle üretilmiş
- MIT lisanslı, ayarları anında uygulanıyor (yeniden başlatma yok)

## Dezavantajlar
- **Yalnızca Windows 10/11 x64:** macOS veya Linux sürümü yok, kısmi sürüm de yok; `package.json` doğrudan `"os": ["win32"]` diyor. macOS'ta çalışıyorsan bu eklenti senin için hiç yok
- **Çok küçük topluluk:** 7 yıldız, 0 fork, tek bakımcı, iki buçuk haftalık proje. Uzun vadeli bakım ve topluluk desteği konusunda hiçbir garanti yok
- **DSH sürüm kapısı yok:** Manifest'te DSH sürümü bildirilmiyor, yani uyumsuz bir DSH'ye kurulum engellenmiyor. Host yarısı `session/event`, `ctx.agents`, `ctx.webServer` gibi iç arayüzlere dayanıyor; DSH güncellemesi sessizce bozabilir. README'nin kendisi bunu "hiçbir şey kontrol edilmiyor" diye kabul ediyor
- **İmzasız ikili:** İlk çalıştırmada SmartScreen uyarısı çıkar ve 65 MB'lık pencere GitHub'dan indirilir; ağ yoksa veya indirme engelliyse çentik açılmaz
- **Pencere taşınamıyor:** Tasarım gereği sabit; konum yalnızca `anchor` ve `screen` ayarlarıyla değişiyor, aynı anda iki pencere açılamıyor (mutex)
- **Tepsi menüsünden çıkış kalıcı değil:** "Çık" bir saatlik erteleme; host çentiği geri getiriyor. Bunu bilmezsen davranış "bozuk" gibi görünür
- **Bitiş satırları için harici bağımlılık:** Satırların doğru kapanması `session-finished` eklentisinin HTTP rotasına bağlı; o yoksa 15 dakikalık yedek süre sonunda temizleniyorlar
- **Pencereyi derlemek ayrı beceri:** WPF/C# ve `dotnet` SDK gerekiyor; JS tarafına katkı kolay, görsel tarafa katkı zor

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **19** · Fork: **0** · Açık issue/PR: **0** · Son push: 2026-11-10 · Son sürüm: **v0.2.1** (2026-11-10)
- Son commit: **30 Ekim 2026** · Yıldız: **7** · Açık issue: **0** · Son sürüm: **v0.1.9 (30 Ekim 2026)**
- Değerlendirme: **Aktif ama niş ve genç.** İki buçuk haftada 39 commit ve 9 sürüm, düzenli bir geliştirme temposu gösteriyor; buna karşılık 9 gündür commit yok, kullanıcı tabanı neredeyse sıfır ve tek bakımcı. "Kişisel araç olarak sağlam, üretim altyapısı olarak değil" değerlendirmesi yerinde.

## Best practices
- **Kurulum:** `dsh plugin --profile web add dsh-agents-notch` (kendi profiliniz farklıysa adını değiştirin). İlk çalıştırmada pencere indirilir; çentik görünmezse `$DSH_HOME/state/agents-notch/host-report.jsonl` dosyasının son satırına bakın — pencereyi nerede aradığını, indirmenin çalışıp çalışmadığını ve düzeltme komutunu yazıyor.
- **Bağlam bütçesi:** Gerçek pencere boyutunu `contextBudget`'a yazın (bu build'in DeepSeek V4 rotaları için `1000000`); bilmiyorsanız `null` bırakın. Uydurma payda ile yüzde göstermektense token sayısı görmek daha dürüst.
- **Bitiş satırları:** `session-finished` eklentisini de kurun ve satırları kenar çubuğundaki ✓ ile kapatın; yoksa bitmiş oturumlar 15 dakika board'da kalır.
- **Rahatsız edici uyarılar:** Yalnızca soru/hata bildirimi istiyorsanız `alerts: needs-you`; tamamen sessizlik için `off`. `hoverMode: ghost` ve `holdMs: 1600` varsayılanları çoğu kişi için doğru denge.
- **Çevrimdışı/kurumsal kurulum:** `autoDownload: false` + `tools/install-window.ps1` ile pencereyi elle koyun veya `downloadUrl` ile aynaya yönlendirin; imzasız ikili olduğu için SmartScreen onayını önceden planlayın.

## Alternatifler
- **dsh-desk-pet** — macOS'ta aynı ihtiyacı (ajan durumunu masaüstünde görmek) gerçek bir macOS penceresiyle karşılıyor; Windows çentiği yerine macOS'ta bunu kullanın.
- **dsh-hud** — uygulama içinde kalıp oturum, model, token ve bağlam bilgisini panelde görmek istiyorsanız; masaüstü katmanı ve "beni bekliyor" uyarısı yok.
- **dsh-better-sidebar** — kenar çubuğunda görev/alt ajan topolojisini ve arka plan işlerini izlemek için; uygulama önde değilken görünmez.
- **dsh-status-rotator** — yalnızca durum satırını kozmetik olarak değiştirmek istiyorsanız; işlevsel durum bilgisi üretmez.
- **DSH'nin kendi oturum listesi** — tek oturumla çalışıyorsanız veya pencere değiştirmek sizin için sorun değilse ek katman gereksiz.

## Karar özeti
- ✅ **Kullan:** Windows 10/11 x64'te, aynı anda birden çok DSH oturumu çalıştırıyorsan ve "hangi oturum beni bekliyor" sorusunu pencere değiştirmeden yanıtlamak istiyorsan.
- ❌ **Kullanma:** macOS veya Linux kullanıyorsan (destek yok); kurumsal ortamda imzasız ikili çalıştırmak yasaksa; DSH iç arayüzlerine bağlı bir eklentinin sürüm garantisi olmadan kurulmasını istemiyorsan; ya da tek oturumla çalışıyorsan.
- ↻ **2026-12-03 kontrolü:** 10 Kasım'dan beri commit yok (23 gün), yıldız **19**, fork 0. «Aktif» ifadesi zayıfladı; «kişisel araç olarak sağlam, üretim altyapısı değil» değerlendirmesi duruyor.
