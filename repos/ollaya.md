# Ollaya — açık karar modellerini yerel API üzerinden sunan model sunucusu

**Repo:** https://github.com/ollaya-dev/ollaya · **Dil:** Rust · **Lisans:** Apache-2.0 (sunucu; indirilen modellerin lisansları ayrıca değişebilir)

## Ne işe yarar?
Ollaya, metin üretmeyen karar modellerini (sınıflandırma, skor ve seçenek seçimi yapan modelleri) bilgisayarında veya kendi sunucunda çalıştırır. Ollama benzeri CLI/daemon sunar; ayrıca TypeSafe’in Jev API biçimiyle uyumlu `/v1/systemone` uç noktası üzerinden açık modelleri uygulamalara bağlamayı hedefler. Amaç LLM’in yerine uzun yanıt yazmak değil; ajan yönlendirme, triage, guardrail ve araç onayı gibi yapılandırılmış kararları hızlıca vermektir.

**Kurulum notu.** [Cargo.toml](https://github.com/ollaya-dev/ollaya/blob/1fe5027dd5e01855527b75f73b44c499f6e998dc/Cargo.toml) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `Rust 1.90`. Bağımlılık bildiriminde `ollaya-api`, `ollaya-decision`, `ollaya-lang`, `ollaya-mlx` ve `ollaya-mlx-sys` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/ollaya-dev/ollaya/tree/1fe5027dd5e01855527b75f73b44c499f6e998dc) GitHub tarafından listelenen 1264 dosyanın 11 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `registry/` (261), `convert/` (204) ve `crates/` (196). `registry/` altında en sık görülen uzantıların dağılımı 3 `.8b`, 1 `.6b` ve 1 `.1`. Test adlandırmasına uyan 20 kaynak dosyası arasında [convert/tests/test_fork.py](https://github.com/ollaya-dev/ollaya/blob/1fe5027dd5e01855527b75f73b44c499f6e998dc/convert/tests/test_fork.py) ve [convert/tests/test_fp16.py](https://github.com/ollaya-dev/ollaya/blob/1fe5027dd5e01855527b75f73b44c499f6e998dc/convert/tests/test_fp16.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 3 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/ollaya-dev/ollaya/blob/1fe5027dd5e01855527b75f73b44c499f6e998dc/.github/workflows/ci.yml) ve [.github/workflows/desktop.yml](https://github.com/ollaya-dev/ollaya/blob/1fe5027dd5e01855527b75f73b44c499f6e998dc/.github/workflows/desktop.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Gelen e-posta/ticket’ı kategori ve önceliğe göre ayırmak
- Ajan isteğini uygun modele veya araca yönlendirmek
- Risk/duygu/niyet gibi etiket ve skorları üretmek
- Araç çağrısını çalıştırmadan önce yerel bir karar modeliyle kontrol etmek
- TypeSafe/Jev kullanan istemciyi self-hosted açık modelle denemek

## Avantajlar
- Yerel veya self-hosted çalıştırma, verinin makineden çıkmamasını sağlayabilir
- Ollama benzeri `pull`, `run`, `list` CLI ve HTTP API sunuyor
- CPU ve farklı hızlandırma seçenekleri, model ve işletim sistemine göre destekleniyor
- Çok sayıda model ailesi ve CLI, masaüstü uygulaması, MCP sunucusu entegrasyonu var
- Proje model ölçümlerini benchmark ve ham verilerle yayımladığını belirtiyor; model bazında doğruluk, kalibrasyon, hız ve bellek kıyaslanabiliyor

## Dezavantajlar
- API biçiminin uyumlu olması model kalitesinin veya davranışının Jev ile aynı olduğu anlamına gelmez; bazı modeller belirli görevlerde çok daha zayıf olabilir
- Uzun girdiler, çok seçenekli sorular ve model başına bağlam limitleri için kısıtlar var; örneğin doküman Laya modellerinde kısa bağlam limitleri ve 20’den fazla seçenekli sorularda zayıflama uyarısı yapıyor
- Büyük modeller GPU/RAM/VRAM isteyebilir; model dosyaları indirilmeli ve ilk yükleme/ısınma gecikmesi olabilir
- Benchmark’lar proje tarafından çalıştırılmış; kendi veriniz ve donanımınızla test etmeden üretim performansı varsaymayın
- Apache-2.0 repo lisansı indirilen tüm modellerin lisansı değildir; bazı ağırlıklarda ticari kullanım sınırlaması olabilir
- Çok genç proje ve hızlı değişen model kataloğu; sürüm ve model etiketlerini sabitlemek gerekebilir

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **1.532** · Fork: **98** · Açık issue/PR: **9** · Son commit: **2026-12-18** · Son sürüm: **v0.18.0** (2026-10-25) · Son push: 2026-12-18 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve son push 2026-12-18; son sürüm v0.18.0 (2026-10-25) tarihli olsa da haftalık geliştirme akışı sürüyor, 1.532 yıldız ve 98 fork ile erken aşamada hızlı büyüyor.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/ollaya-dev/ollaya/commits/1fe5027dd5e01855527b75f73b44c499f6e998dc/) 2026-10-25 ile 2026-12-18 arasındaki 11 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-18 · 1fe5027](https://github.com/ollaya-dev/ollaya/commit/1fe5027dd5e01855527b75f73b44c499f6e998dc) — 30 dosyada 5114 satır eklenmiş, 137 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `crates/ollaya-server/src/scheduler.rs` ve `crates/ollaya-server/tests/http.rs`.

- [2026-12-05 · cd1022e](https://github.com/ollaya-dev/ollaya/commit/cd1022e9580770cfd18f34ab4703510130d08250) — 3 dosyada 97 satır eklenmiş, 23 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `convert/tests/test_fork.py` ve `convert/ollaya_convert/families/kev/export.py`.

## Best practices
- **Ticket yönlendirme:** Gerçek etiketli örneklerden test seti ayır; modelin olasılık kalibrasyonunu ve yanlış yönlendirme maliyetini ölç.
- **Ajan guardrail:** Model kararını tek başına güvenlik sınırı sayma; yüksek riskli işlemleri izin listesi ve insan onayıyla koru.
- **Jev istemcisi taşıma:** URL ve model adını değiştir; API uyumu ile birlikte kendi sorularında doğruluk ve gecikmeyi karşılaştır.
- **Yerel dağıtım:** Küçük CPU modeliyle başla; RAM/VRAM, ilk yükleme ve eşzamanlı istekleri ölçüp sonra model boyutunu artır.
- **Lisans uyumu:** Seçilen model ağırlıklarının lisansını ayrıca oku; model etiketini ve sürümünü sabitle.

**Uygulama örneği.** Üç etiketli küçük bir karar kümesi oluşturun. Doğru sınıf oranını, yanıtın beklenen biçimde ayrıştırılmasını ve isteğin dönüş süresini ayrı ölçün. Uyumlu bir API üzerinden gelen geçerli JSON yanlış sınıf içerebilir. Model değiştirirken daha önce hatalı sınıflandırılan örnekleri özellikle yeniden çalıştırın.

İlgili kaynak — [Dockerfile](https://github.com/ollaya-dev/ollaya/blob/1fe5027dd5e01855527b75f73b44c499f6e998dc/Dockerfile).

## Alternatifler
- **Ollama** — genel amaçlı metin üreten LLM’leri yerelde sunmak için; özel karar-modeli ölçümlerini/etiketlerini aramıyorsan.
- **TypeSafe Jev** — açık model ve self-hosting yerine yönetilen Jev hizmeti istiyorsan.
- **ONNX Runtime / llama.cpp** — kendin model yükleme ve API katmanı kurup daha fazla düşük seviye kontrol istiyorsan.
- **Kural tabanlı sınıflandırıcılar** — az sayıda deterministik kuralda model indirme/çalıştırma altyapısını istemiyorsan.

## Karar özeti
- ✅ **Kullan:** Ajanlar veya uygulamalar için hızlı, yapılandırılmış kararları yerel/self-hosted açık modellerle vermek; Jev uyumlu uç noktayı denemek istiyorsan.
- ❌ **Kullanma:** Uzun serbest metin yanıtı üreten bir sohbet modeli arıyorsan veya kendi verindeki doğruluğu ölçmeden kritik kararları otomatikleştireceksen.
