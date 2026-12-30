# FreeHand — modele tek bash aracı, ~200 kelimelik prompt ve kendi bağlam yönetimini bırakan minimal ajan harness'i

**Repo:** https://github.com/microsoft/FreeHand · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Freehand, kodlama ajanlarına (Codex, Claude Code, OpenCode vb.) alıştığımız "çok araç + uzun kural prompt'u + otomatik sıkıştırma" yaklaşımının tersini dener: modele ~200 kelimelik betimleyici bir çalışma ortamı tarifi, tek bir `bash` aracı ve kendi bağlamını (transcript) düzenleme özgürlüğü verir. Model komut zaman aşımını, neyi hatırlayacağını ve işi nasıl çözeceğini kendisi seçer; her turda bağlam boyutu, token (cache payı), maliyet ve süre göstergesi görür. Terminal (`freehand`), tarayıcı (`freehand web`), beta masaüstü uygulaması ve editörler için ACP arayüzü vardır. Microsoft Research'ün AgentOpt serisinden, arXiv:2612.02442 makalesiyle birlikte yayınlandı.

**Kurulum notu.** [pyproject.toml](https://github.com/microsoft/FreeHand/blob/0a88f41e7122cc23be9a9f427f999850f8e4ae7f/pyproject.toml) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `Python >=3.10`. Bağımlılık bildiriminde `prompt_toolkit`, `rich`, `anthropic` ve `pillow` yer alıyor.

## Kullanım alanları
- Frontier modellerle (GPT-6-astra, Claude Opus 5.5, Gemini 4 Carbon) uzun, açık uçlu kodlama görevlerinde token maliyetini düşürmek
- Uzun süren komutlarda sabit timeout/polling yerine modelin kendi zaman aşımını belirlemesini istemek (ör. 150 sn süren simülasyon)
- Headless otomasyon: `freehand -p "..."` ile CI/script içinden tek seferlik görev çalıştırmak
- OpenAI (ChatGPT planı), Anthropic, Bedrock, Azure, Vertex AI veya OpenAI-uyumlu gateway arkasındaki modelleri tek arayüzden kullanmak
- Harness araştırması/benchmark: `src/freehand/runtime` kütüphanesini kendi değerlendirme ortamına gömmek

## Avantajlar
- Çok küçük başlangıç bağlamı (~0,35K token, 1 araç); yazarların 11 ayarında en yüksek skor, en düşük maliyet ve en kısa ortalama süre
- MIT lisansı, saf Python (3.10+), `pip install freehand-ai` veya tek satır `install.sh`; model sağlayıcı seçenekleri geniş
- İnsan tarafı eksiksiz: TUI, web, masaüstü (beta), oturum devam ettirme, tur başına geri alma, model değiştirme, HTML dışa aktarma
- Telemetri yok; yalnızca seçilen model servisi ve yapılandırılmış MCP sunucularıyla konuşur
- Otomatik sıkıştırma istenirse açılabiliyor (varsayılan kapalı; son çare fallback var), yani felsefe zorunlu değil

## Dezavantajlar
- **Sandbox ve onay yok (alpha):** komutlar sizin izinlerinizle, sormadan çalışır; güvenilmeyen kod için container/VM şart
- Sadece frontier modellerde kazanıyor; yazarların kendi verisinde GPT-6 Sol, Sonnet 5.5 ve DeepSeek V4.1 Flash'ta geleneksel harness'ler daha iyi
- Benchmark'lar yazarların kendi çalıştırması; bağımsız incelemelerde sonuçlar karışık: HN'de bir kullanıcı Fable 5.2 ile yerel harness'ten kötü sonuç aldığını, bir issue'da 17 satırlık sarmalayıcının benzer maliyet düşüşü sağladığını bildirdi
- Olgunluk yok: v0.1.6 hâlâ "Preview", imzasız macOS derlemeleri (`xattr -cr` gerekiyor), native Windows yok
- Yüksek issue yükü (573 açık) ve erken dönem hataları: headless fork'un orijinal transcript'i değiştirmesi, terminal kopyalamada satır kırılması, Copilot login hatası gibi raporlar
- "Durmaya karar vermek" de modele kalıyor; bağımsız testte zayıf modeller bazen döngüde kaldı veya hata durumuyla bitti

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **14.102** · Fork: **1.185** · Açık issue/PR: **596** · Son commit: **2026-12-21** · Son sürüm: **yok** · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit 2026-12-21, son push 2026-12-22; GitHub Release yayımlanmasa da neredeyse günlük commit akışı sürüyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/microsoft/FreeHand/commits/0a88f41e7122cc23be9a9f427f999850f8e4ae7f/) 2026-12-29 ile 2026-12-30 arasındaki 2 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

## Best practices
- **İlk deneme (güvenli ortam):** Projeyi container veya ayrı bir kullanıcı hesabında aç → `freehand login` (ChatGPT planı veya API key) → `freehand -p "testleri düzelt"` ile headless dene, çıktı ve maliyet metresini gör. Kendi makinenizde doğrudan çalıştırmayın.
- **Maliyet karşılaştırması:** Aynı görevi önce mevcut ajanınızla, sonra Freehand ile bir kez çalıştırın; metre satırındaki token ve `$` değerini karşılaştırın. Ucuz/zayıf model kullanıyorsanız sonucun tersine dönebileceğini baştan kabul edin.
- **Bağlam denetimi:** Oturum sonunda `transcript.json`'a bakın; model geçmişi gerçekten temizledi mi? Uzun işlerde otomatik sıkıştırmayı (Settings → Context) açmayı deneyip farkı ölçün.
- **Ekip kullanımı:** Git hook'ları ve kimlik bilgilerini içeren repolarda container mount'unu sadece çalışma dizinine sınırlayın; oturum loglarının komut çıktılarını sakladığını unutmayın.
- **Headless CI:** `freehand -p "..." --json` çıktısını ayrıştırın; fork/resume davranışını sürüm yükseltmeden önce kendi senaryonuzla test edin (0.1.3'te bilinen bir hata vardı).

**Uygulama örneği.** Boş bir deneme klasöründe yalnız dosya sayımı isteyin. Komut geçmişinden hangi ek işlemlerin seçildiğini inceleyin. Tek araç sunulması o aracın yetkilerini kendiliğinden daraltmaz.

İlgili kaynak — [SUPPORT.md](https://github.com/microsoft/FreeHand/blob/0a88f41e7122cc23be9a9f427f999850f8e4ae7f/SUPPORT.md).

## Alternatifler
- **Claude Code / Codex / Gemini CLI** — zayıf veya orta modellerle çalışıyorsanız, onay adımları ve olgun araç seti istiyorsanız
- **OpenCode / Pi** — açık kaynak, çoklu sağlayıcı ve daha geniş topluluk; Freehand'in iddiasını bağımsız testte kıyaslamak için
- **mini-swe-agent** — sadece bash tabanlı, çok daha küçük bir baseline yeterliyse (Freehand'in kıyasladığı referans)
- **DeepSeek Harness / kendi kurduğunuz sarmalayıcı** — zaten bir harness'iniz varsa prompt ve araç sayısını kısaltarak maliyet düşüşünü kendiniz test etmek için

## Karar özeti
- ✅ **Kullan:** Frontier model (Opus 5.5, GPT-6-astra, Gemini 4 Carbon) ile uzun ve pahalı kodlama görevleriniz varsa, token maliyetini düşürmek için kontrollü bir container'da denemek istiyorsanız; minimal harness fikrini araştırma/benchmark için kurcalayacaksanız.
- ❌ **Kullanma:** Daha küçük/ucuz modellerle çalışıyorsanız; her komutta onay isteyen veya sandbox'lı bir araç zorunluysa; alpha/Preview yazılımı kritik iş akışına koyacaksanız; imzalı macOS paketi veya native Windows desteği şartsa.
