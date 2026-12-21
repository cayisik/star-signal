# laya — metin üretmeden tek geçişte tipli kararlar (seçim, puan, evet/hayır) veren açık kaynak karar motoru

**Repo:** https://github.com/NandhaKishorM/laya · **Dil:** Python (TS/Go/Rust/Java/C#/C++ SDK'ları da var) · **Lisans:** Apache-2.0

## Ne işe yarar?
Laya bir dil modeli gibi metin yazmıyor; verdiğin metni (talep, e-posta, ilan, JSON) ve tanımladığın tipli soruları okuyup etiket + olasılık döndürüyor. Üç soru tipi var: `choice` (seçeneklerden biri), `score` (sıralı ölçek) ve `noul` (evet/hayır olasılığı). Classic encoder'lar (ModernBERT/mmBERT + alfabe tespitiyle yönlendiren router) yanında v0.6.0 ile varsayılan `laya.Agent()` yine İngilizce encoder'a döndü; `laya.Agent(vegaml=True)` ise dondurulmuş LLM okuyucu üstüne karar motoru koyan yeni vegaml motorunu açıyor (metin/görüntü/ses/video, 73.728 token bağlam). ConvAI Innovations'ın 18 Eylül 2026'da yayımladığı proje, TypeSafe'in kapalı "Jev" ürününün açık ve kendi sunucunda çalışan alternatifi olmayı hedefliyor: token ücreti yok, çıktı hep şema içinde, her cevabın yanında kalibre edilmiş olasılık, conformal tahmin kümesi, `abstain`/`unbound` ve otomatik `route` (auto/review) geliyor.

## Kullanım alanları
- Destek talebi triyajı: departman seçimi + aciliyet puanı + "iptal eder mi?" sorusu tek çağrıda
- LLM'den önce kapı: spam/phishing/jailbreak kontrolü, gereksiz pahalı çağrıları eleme (tek başına güvenlik kapısı olarak değil, bkz. Dezavantajlar)
- Çok dilli form/başvuru yönlendirme (51 dilde ölçülmüş, 48/51 dil rastgeleliğin 3 katı üstünde; "100+ dil" iddiası var)
- İnsan incelemesine düşecek kayıtları ayıklama: `abstain`, `prediction_set`, `route=review` ile ham güvene bakmadan yönlendirme
- Yüksek hacimli toplu etiketleme/ön etiketleme; sonra kendi verinle fine-tune
- Uzun belgelerde yapılandırılmış karar (çok dilli encoder 8.192 token; vegaml ile 73 bin token)

## Avantajlar
- **Halüsinasyon yok, şema garantili:** çıktı serbest metin değil; `choice`, `score`, `noul` ve olasılık dağılımı. Bozuk JSON üretmesi yapısal olarak mümkün değil.
- **GPU'da gerçekten hızlı, kendi makinede ucuz:** İngilizce encoder T4'te ~39,5 ms/soru, toplu kullanımda belirgin ucuz; v0.6.0 notuna göre classic encoder kısa İngilizce kararlarda yeni motordan 5-10 kat hızlı. Token başına maliyet sıfır, hava boşluklu (air-gapped) kurulum mümkün.
- **Kalibrasyon ve "karar verme" ciddiye alınmış:** sıcaklık fit'i sonrası ECE 0,081 (Jev 0,246); `abstain` yapılandırmalı riskin altında hatayı hedefler, `prediction_set` belirsizliği tek bakışta gösterir, `route` etiketsiz durumda bile eşik tahmin etmeden review'a düşürür.
- **Router sessiz çökmeyi engelliyor:** İngilizce kontrol noktası Khmer metninde %0,000 doğrulukta %0,952 güven veriyor; router 0,5 ms'nin altında alfabe tespitiyle doğru modele geçiyor.
- **Açık ve tekrarlanabilir:** Apache-2.0 ağırlıklar, eğitim defterleri (Kaggle 2xT4), benchmark harness'ları; BENCHMARKS.md kendi sınırlarını ve yeniden üretilemeyen kolonları açıkça yazıyor, bağımsız incelemeler de bunu doğruluyor.
- **Geniş entegrasyon:** Python + TS/Go/Rust/Java/C#/C++ SDK, Jev uyumlu HTTP sunucu (`/v1/systemone`), MCP, LangChain/LlamaIndex/CrewAI, Docker/Nix/ONNX; v0.6.0'da vegaml ile çok modlu giriş ve dondurulmuş okuyucu esnekliği (0,8B-27B).

## Dezavantajlar
- **Sıfır kurulumda zayıf:** classic checkpoint'ler tipli-karar benchmark'ında 0,362/0,352 (rastgele 0,318, çoğunluk sınıfı 0,461'in altında). 0,766'lık manşet, aynı benchmark'ın eğitim bölümüyle fine-tune edilmiş kontrol noktasına ait; değer, etiketleme + fine-tune ile geliyor (bağımsız inceleme de aynı sonucu buluyor).
- **Geniş seçenek setinde düşüyor:** seçenekler 192-256 token'lık sabit bir başlık bütçesini paylaşıyor; 20 seçeneğin üstünde bozuluyor, Banking77'de 0,425 (Jev 0,870). `predict_shortlist` veya kaba/ince iki aşamalı soru gibi işarounds şart.
- **Güven ve olumsuzlama kırılgan:** ham ECE 0,466 (fit sonrası 0,081); boolean etiketler (`true`/`false`) seçimi etikete çalabiliyor, olumsuzlanmış iptal istemlerinde `cancel_account` yanlış seçilebiliyor (#377). Belge içi istem enjeksiyonunu da güvenilir yakalamıyor; güvenlik kapısı olarak tek başına kullanılmamalı.
- **Bağlam ve maliyet iddiaları koşullu:** İngilizce encoder 512 token; vegaml modu 73 bin token sunsa da okuyucu LLM indiriyor ve 33 ms iddiası o mod için geçerli değil; CPU'da zayıf VPS ölçüleri saniyeler mertebesine çıkabiliyor. 808 MB checkpoint + torch/transformers bağımlılığı da hesaba katılmalı.
- **Sürüm fırtınası:** 52 günde 68 PyPI sürümü, v0.5.0'da motor değişimi, v0.6.0'da varsayılanın classic encoder'a dönüşü gibi davranış kırılmaları sürüyor; paket ve model revizyonunu pinlemek şart.
- **Popülerlik/muhasebe sinyali karışık:** ~36,5 bin yıldıza karşılık takipçi oranı düşük, bağımsız tartışma sınırlı; 125 açık issue arasında haftalardır kapanmayan doğruluk raporları var. "100+ dil" yalnızca 51 dilde ölçülmüş; atıf yapılan makale preprint (Preprints 2026), hakemli dergi değil.

## Repo sağlığı
- **Canlı (2026-12-21):** Yıldız: **36.454** · Fork: **3.260** · Açık issue: **125** · Son commit: **19 Aralık 2026** · Son sürüm: **v0.6.0** (9 Aralık 2026) · Son push: 19 Aralık 2026
- Önceki kayıt (2026-12-03): Yıldız: **36.151** · Son sürüm: v0.5.12 (2 Aralık 2026)
- 18 Eylül 2026'da açıldı; API'ye göre `archived: false` — arşivlenmiş değil, son iki günde commit atılmış.
- Değerlendirme: **aktif** — tempo çok yüksek ama sürüm kırılmaları ve katkı yoğunlaşması nedeniyle üretimde pinleme şart; "istikrarlı olgun ürün" demek için erken.

## Best practices
- **Senaryo:** Destek triyajı → `Router(preload=True)` ile iki kontrol noktasını bellekte tut; tek `predict` çağrısında departman + aciliyet + churn sor; kararı `route`/`abstain`/`prediction_set` üzerinden ver, ham güvene göre eşik koyma. 20'den fazla seçenek varsa önce kısa liste kullan (issue #102'de BANKING77 %54,3 → %60,8).
- **Senaryo:** Kendi alanına uyarlama → 2-4 bin etiketli karar topla; Kaggle 2xT4 defteriyle fine-tune et; soru tipi başına sıcaklık fit et; ECE ve "kapsama altı doğruluk" ölç. Önce gölge modda çalıştır, sonra trafiği al.
- **Senaryo:** LLM önünde guardrail → `guard` presetini deterministik kurallarla birleştir; belge içi talimatlarda tek kapı yapma. Uzun metinlerde çok dilli checkpoint'i `max_len=8192` ile ya da vegaml modunu kullan; kısa İngilizce kararlarda CPU'da classic encoder (v0.6.0 varsayılanı) daha hızlı.
- **Senaryo:** Üretim dağıtımı → paket sürümünü ve model revizyonunu pinle; CUDA'da `LAYA_CUDA_AMP=fp16` (bf16 varsayılanı sapma gösterebiliyor); p50/p99'u kendi donanımında ölç. CPU-only ise istek yolunda değil, toplu işte kullan; `laya-serve`'yi `LAYA_API_KEY` olmadan 0.0.0.0'a açma.
- **Senaryo:** Çok dilli trafik → Router'ın alfabe tespitine güven ama kendi dillerinde smoke test yaz; olumsuzlama ve boolean etiket tuzağını (#377) kendi promptlarınla doğrula. Portekizce yönlendirme regresyonu gibi dil bazlı kırılmalar sürümle gelebiliyor.

## Alternatifler
- **Jev (TypeSafe)** — sıfır kurulumda ve geniş seçenek setinde daha iyi (bağımsız testte 0,907'ye karşı 0,686 classic encoder için; Banking77 0,870'e karşı 0,425); kapalı, API, veri ABD'de kalıyor.
- **Küçük LLM + kısıtlı çözümleme (Qwen2.5-1.5B PCD 0,605)** — çok adımlı akıl yürütme ve esneklik gerektiğinde; yavaş, üretimde halüsinasyon riski, kalibrasyon yok. vegaml modu da aynı ailenin içinden dondurulmuş okuyucu seçtiriyor.
- **Kendi ModernBERT/DeBERTa + sınıflandırma başlığı** — tam kontrol ve en iyi maliyet/performans; ML mühendisliği ve bakımı sana kalır.
- **SetFit / embedding + kNN** — az etiketle hızlı sınıflandırma; tipli çok soru, olasılık kalibrasyonu ve router yok.
- **LLM-as-judge API (GPT/Claude)** — sıfır kurulum ve geniş kapsam; yavaş, pahalı, deterministik değil ve aynı soruya farklı cevap verebilir.

## Karar özeti
- ✅ **Kullan:** Etiketli verin ve en az bir T4 sınıfı GPU'n varsa; yüksek hacimli, dar ve yapılandırılmış kararları (triyaj, yönlendirme, puanlama, spam/phishing) kendi altyapında, token ücreti ödemeden ve olasılık + "emin değilim" çıktısıyla almak istiyorsan. Fine-tune ve kalibrasyon için birkaç mühendislik günü ayırabiliyorsan.
- ❌ **Kullanma:** Sıfır kurulumla genel amaçlı sınıflandırıcı arıyorsan; 20+ seçenekli geniş etiket uzayı, tek başına güvenlik kapısı, CPU-only düşük gecikme, çok adımlı akıl yürütme veya metin üretimi gerekiyorsa; sürüm sabitlemeden sürekli değişen bir bağımlılık istemiyorsan.
