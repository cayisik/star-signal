# Ollaya — açık karar modellerini yerel API üzerinden sunan model sunucusu

**Repo:** https://github.com/ollaya-dev/ollaya · **Dil:** Rust · **Lisans:** Apache-2.0 (sunucu; indirilen modellerin lisansları ayrıca değişebilir)

## Ne işe yarar?
Ollaya, metin üretmeyen karar modellerini (sınıflandırma, skor ve seçenek seçimi yapan modelleri) bilgisayarında veya kendi sunucunda çalıştırır. Ollama benzeri CLI/daemon sunar; ayrıca TypeSafe’in Jev API biçimiyle uyumlu `/v1/systemone` uç noktası üzerinden açık modelleri uygulamalara bağlamayı hedefler. Amaç LLM’in yerine uzun yanıt yazmak değil; ajan yönlendirme, triage, guardrail ve araç onayı gibi yapılandırılmış kararları hızlıca vermektir.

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
- **Canlı (2026-12-03):** Yıldız: **1.498** · Fork: **96** · Açık issue/PR: **10** · Son push: 2026-12-01 · Son sürüm: **v0.18.0** (2026-10-25)
- Son commit: **26 Ekim 2026** · Yıldız: **1.405** · Açık issue: **2** · Son sürüm: **v0.18.0 (25 Ekim 2026)**
- Değerlendirme: **Çok aktif, erken aşama.** 23 Eylül 2026’da açılmış; hızlı sürüm ve model ekleme temposu olumlu, ancak olgunluk ve uzun dönem uyumluluk henüz kanıtlanmış değil.

## Best practices
- **Ticket yönlendirme:** Gerçek etiketli örneklerden test seti ayır; modelin olasılık kalibrasyonunu ve yanlış yönlendirme maliyetini ölç.
- **Ajan guardrail:** Model kararını tek başına güvenlik sınırı sayma; yüksek riskli işlemleri izin listesi ve insan onayıyla koru.
- **Jev istemcisi taşıma:** URL ve model adını değiştir; API uyumu ile birlikte kendi sorularında doğruluk ve gecikmeyi karşılaştır.
- **Yerel dağıtım:** Küçük CPU modeliyle başla; RAM/VRAM, ilk yükleme ve eşzamanlı istekleri ölçüp sonra model boyutunu artır.
- **Lisans uyumu:** Seçilen model ağırlıklarının lisansını ayrıca oku; model etiketini ve sürümünü sabitle.

## Alternatifler
- **Ollama** — genel amaçlı metin üreten LLM’leri yerelde sunmak için; özel karar-modeli ölçümlerini/etiketlerini aramıyorsan.
- **TypeSafe Jev** — açık model ve self-hosting yerine yönetilen Jev hizmeti istiyorsan.
- **ONNX Runtime / llama.cpp** — kendin model yükleme ve API katmanı kurup daha fazla düşük seviye kontrol istiyorsan.
- **Kural tabanlı sınıflandırıcılar** — az sayıda deterministik kuralda model indirme/çalıştırma altyapısını istemiyorsan.

## Karar özeti
- ✅ **Kullan:** Ajanlar veya uygulamalar için hızlı, yapılandırılmış kararları yerel/self-hosted açık modellerle vermek; Jev uyumlu uç noktayı denemek istiyorsan.
- ❌ **Kullanma:** Uzun serbest metin yanıtı üreten bir sohbet modeli arıyorsan veya kendi verindeki doğruluğu ölçmeden kritik kararları otomatikleştireceksen.
