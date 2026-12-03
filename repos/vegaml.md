# vegaml — Donmuş bir dil modeli + küçük bir fizik motoruyla, önceden tiplenmiş kararlar üreten Python kütüphanesi

**Repo:** https://github.com/NandhaKishorM/vegaml · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
Vega'ya bir metin (durum) ve cevabın tipi önceden sabitlenmiş bir soru verirsiniz; serbest metin üretmeden doğrudan kullanılabilir bir cevap döndürür: bir seçenek, 0-1 skor ya da bir önermenin doğru olma olasılığı. Her cevapla birlikte kalibre edilmiş olasılık, konformal (conformal) cevap kümesi ve açık bir "çekinme" (abstain) bayrağı gelir. Arka planda Qwen3.5-0.8B/4B tabanı donmuş bir algılayıcı olarak çalışır; cevabı asıl üreten şey 14-31M parametrelik küçük bir "karar motoru"dur (partikül, cevap adaylarının oluşturduğu çukurlarda yuvarlanıp en derin çukura yerleşir).

## Kullanım alanları
- E-posta / destek ticket triyajı: hangi ekibe gitmeli, müşteri kaybı riski var mı gibi seçim ve evet/hayır soruları
- Spam ve phishing taraması: kalibre olasılık üzerinden eşik seçimi (README'de phishing'te %63 recall ile öne çıkıyor)
- Prompt injection / jailbreak tespiti: guardrail katmanı olarak boolean veya choice sorusu
- Çok uzun dökümanlarda (73k token'a kadar sözleşme vb.) tek okumayla çoklu soru cevaplama (prefix caching)
- Az etiketli (20+ örnek) sorularda few-shot başlık eğitimi (`fit`) ile intent classification
- Görsel triyaj: fatura / makbuz / form sınıflandırma (`decide_image`)

## Avantajlar
- Tamamen yerel çalışır: 0.8B model T4'te ~74-85 ms/karar; veri makineden hiç çıkmaz
- Belirsizlik yönetimi ciddi: kalibre olasılık + konformal kümeler + abstain/unbound bayrakları; benchmark'ta ana rakip API'den NLL ve KL metriklerinde 2-7 kat iyi
- Serbest metin üretmediği için halüsinasyon riski yok denecek kadar düşük ve çıktı tip güvenli (choice / score / boolean)
- Küçük motor (57-124 MB) sayesinde hızlı; 0.8B → 4B geçişi aynı arayüzle tek satır
- Mühendislik disiplini iyi: sürüm-kilitli benchmark not defteri, safetensors, CI'da pickle/eval/exec yasağı, allow-list indirme, CUDA/MPS/CPU desteği
- Dokümantasyon olağanüstü dürüst: zayıf benchmark satırlarını ("ince kazanımlar", "ipucu düzeyinde") kendisi açıkça yazıyor

## Dezavantajlar
- Çok yeni: repo 9 Ekim 2026'da açıldı, ~6 günlük; 5 günde 15 PyPI sürümü. Minor sürümlerde varsayılanlar değişiyor (`boolean` yeniden adlandırıldı, `mode="auto"` varsayılan oldu) — üretim için API stabilitesi garantisi düşük
- Neredeyse tek geliştirici projesi: 60 commit'in 47'si repo sahibinde (bus factor ≈ 1)
- Ham doğrulukta geride: 43 görev ortalamasında yerel modeller 0.556 / 0.717 iken rakip hosted API 0.836; görev bazlı kazanımlar 60 satırlık örneklemlerde 1-3 satırlık farklar — istatistiksel olarak ince
- Kaynak ihtiyacı: 0.8B taban 1.77 GB, 4B 9.34 GB + PyTorch; uzun bağlam ve 4B ciddi RAM/VRAM ister. MPS (Apple) desteği "experimental"
- Çıktı tipleri sabit: metin üretimi, serbest çıkarım veya yaratıcı görevler için uygun değil
- Görsel yol çalışıyor ama benchmark kapsamı dışında; 0.8.0 öncesi kurulu sürümlerde tamamen kırıktı (0.8.0'da giderildi)
- Ağırlıklar ayrı bir Hugging Face deposundan gelir; kod Apache-2.0 ama checkpoint kullanım şartlarını ayrıca kontrol etmek gerekir

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **324** · Fork: **41** · Açık issue/PR: **10** · Son push: 2026-12-02 · Son sürüm: **v0.20.8** (2026-12-02)
- Son commit: 2026-10-14 · Yıldız: 211 · Açık issue: 0 (1 açık PR var) · Son sürüm: v0.9.0 (2026-10-14)
- 26 fork · 6 katkıcı · 60 commit · repo ~2.7 MB (ağırlıklar repoda değil) · PyPI'da 15 sürüm
- Değerlendirme: **aktif** — günlük commit ve sürüm var; ancak "yeni repo + tek kişi ağırlıklı" riskiyle birlikte

## Best practices
- **Senaryo:** Destek ticket triyajı → **Nasıl kullanılır:** `team` tipi choice sorusu tanımlayın, `criteria` açıklamalarını kısa ve ayrık tutun; `abstain` dönen kayıtları insana yönlendirin, eşikleri kendi verinizle kalibre edin
- **Senaryo:** Spam/phishing filtresi → **Nasıl kullanılır:** boolean soru sorun, karar eşiğini `probs` üzerinden seçin ("olasılık ≥ x ise spam"); sabit 0/1 öğrenilmiş varsaymayın
- **Senaryo:** Intent classification (sinyal soru metninde) → **Nasıl kullanılır:** `fit()` ile ~20+ etiketli örnek verin ve her örneğe kendi question'ını geçin; yoksa başlık gürültüye fit olur
- **Senaryo:** 73k'lık sözleşme analizi → **Nasıl kullanılır:** durumu bir kez yükleyip aynı çağrıda 10+ soruyu birlikte sorun (tek okuma); girdi sığmazsa model kırpmaz, hata verir — metni kendiniz bölün
- **Senaryo:** Üretime alma öncesi → **Nasıl kullanılır:** kendi verinizden doğrulama setiyle kalibrasyonu ve abstain oranını ölçün; `vegaml==0.9.0` gibi sürüm pin'leyin (minor sürümler davranış değiştirebiliyor)

## Alternatifler
- **Laya** (aynı yazar, ModernBERT tabanlı ~421M non-autoregressive karar motoru) — LLM tabanı istemiyorsanız ve fine-tune'i baştan kabul ediyorsanız Vega yerine bunu seçin
- **Jev / hosted API (api.typesafe.ai)** — ham doğruluk kritikse ve veri dışarı çıkabiliyorsa hosted referans daha yüksek accuracy veriyor
- **SetFit / sentence-transformers + lojistik regresyon** — az etiketli basit sınıflandırmada çok daha hafif, olgun ve kanıtlanmış yol
- **ModernBERT / DeBERTa fine-tune** — görev başına en yüksek doğruluğu hedefliyor ve eğitim maliyetini göze alıyorsanız
- **LLM + yapılandırılmış çıktı (Instructor / Outlines / Pydantic)** — şema esnekliği ve genel yetenek gerekiyorsa (kalibrasyon ve hız kaybıyla)
- **GLiNER vb. zero-shot çıkarım modelleri** — karar değil, metinden varlık/bilgi çıkarmak istiyorsanız

## Karar özeti
- ✅ **Kullan:** Veri gizliliği / kurum içi çalışma şartsa; kalibre olasılık + abstain gerekiyorsa (guardrail, triyaj); uzun dökümanlarda hızlı yerel kararlar gerekiyorsa; GPU kısıtlıysa (0.8B, ~80 ms); az etiketle few-shot başlık kuruyorsanız
- ❌ **Kullanma:** En yüksek ham doğruluk tek öncelikse; üretimde uzun vadeli API stabilitesi / LTS bekliyorsanız (repo ~1 haftalık, tek geliştirici); Python dışı stack'teyseniz; metin üretimi veya serbest çıkarım gerekiyorsa; 3. parti ağırlık kabul edilmeyen sıkı tedarik zinciri denetimi varsa
