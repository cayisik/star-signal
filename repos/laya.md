# laya — metin üretmeden tek geçişte tipli kararlar (seçim, puan, evet/hayır) veren açık kaynak karar motoru

**Repo:** https://github.com/NandhaKishorM/laya · **Dil:** Python (TS/Go/Rust/Java/C#/C++ SDK'ları da var) · **Lisans:** Apache-2.0

## Ne işe yarar?
Laya bir dil modeli gibi metin yazmıyor; verdiğin metni (talep, e-posta, ilan, JSON) ve tanımladığın tipli soruları okuyup etiket + olasılık döndürüyor. Üç soru tipi var: `choice` (seçeneklerden biri), `score` (sıralı ölçek) ve `noul` (evet/hayır olasılığı). ModernBERT/mmBERT tabanlı küçük bir encoder'a karar başlığı eklenmiş; İngilizce ve çok dilli kontrol noktası arasında alfabe tespitiyle yönlendirme yapıyor. ConvAI Innovations'ın Eylül 2026'da yayımladığı proje, TypeSafe'in kapalı "Jev" ürününün açık ve kendi sunucunda çalışan alternatifi olmayı hedefliyor: token ücreti yok, çıktı hep şema içinde, her cevabın yanında kalibre edilmiş olasılık, belirsizlik ve "insana gönder" bayrağı geliyor.

## Kullanım alanları
- Destek talebi triyajı: departman seçimi + aciliyet puanı + "iptal eder mi?" sorusu tek çağrıda
- LLM'den önce kapı: spam/phishing/jailbreak kontrolü, gereksiz pahalı çağrıları eleme
- Çok dilli form/başvuru yönlendirme (51 dilde ölçülmüş, 48/51 dil rastgeleliğin 3 katı üstünde; "100+ dil" iddiası var)
- İnsan incelemesine düşecek kayıtları ayıklama: `abstain`, `prediction_set`, `route=review`
- Yüksek hacimli toplu etiketleme/ön etiketleme; sonra kendi verinle fine-tune
- Uzun belgelerde yapılandırılmış karar (çok dilli kontrol noktası 8.192 token; `vega` ile 73 bin token)

## Avantajlar
- **Halüsinasyon yok, şema garantili:** çıktı serbest metin değil; `choice`, `score`, `noul` ve olasılık dağılımı. Bozuk JSON üretmesi yapısal olarak mümkün değil.
- **GPU'da gerçekten hızlı:** T4'te tek soru 32,8 ms, 10 soru toplu 72,3 ms; Jev'in yayımlanmış 236-276 ms'sine göre ~7,8 kat. Token başına maliyet sıfır, hava boşluklu (air-gapped) kurulum mümkün.
- **Kalibrasyon ciddiye alınmış:** sıcaklık fit'i sonrası ECE 0,081 (Jev 0,246); conformal tahmin kümesi, `abstain` ve `unbound` alanları eşik seçimini kolaylaştırıyor.
- **Router sessiz çökmeyi engelliyor:** İngilizce kontrol noktası Khmer metninde %0,000 doğrulukta %0,952 güven veriyor; router 0,5 ms'nin altında alfabe tespitiyle doğru modele geçiyor.
- **Açık ve tekrarlanabilir:** Apache-2.0 ağırlıklar, eğitim defterleri (Kaggle 2xT4), benchmark harness'ları; BENCHMARKS.md kendi sınırlarını ve yeniden üretilemeyen kolonları açıkça yazıyor.
- **Geniş entegrasyon + bakım:** Python + TS/Go/Rust/Java/C#/C++ SDK, Jev uyumlu HTTP sunucu, MCP, LangChain/LlamaIndex/CrewAI, Docker/Nix/ONNX; 175 katkıcı, 13 CI iş akışı, 114 test dosyası, ayda ~272 bin PyPI indirmesi.

## Dezavantajlar
- **Sıfır kurulumda zayıf:** tipli-karar benchmark'ında 0,362 (çoğunluk sınıfı 0,461'in altında). 0,766'lık manşet, aynı benchmark'ın eğitim bölümüyle fine-tune edilmiş kontrol noktasına ait. Bağımsız değerlendirme, İngilizce kök kontrol noktasıyla 0,686'ya karşı Jev 0,907 (#555; router ve çok dilli model denenmedi); değer, etiketleme + fine-tune ile geliyor.
- **Geniş seçenek setinde düşüyor:** 20 seçeneğin üstünde bozuluyor; Banking77'de 0,425 (Jev 0,870). `score` en zayıf tip (SST-5 0,372) ve çok dilli model ilk sıradaki puan seçeneğini hiç seçmiyor (#131, İngilizcede 0/290).
- **Güven her zaman doğru değil:** ham ECE 0,466; "positive" kelimesi `noul` sorusunda 0,000 cevabı %1,0 güvenle dönüyor (#1244); belge içine gömülü istem enjeksiyonunu 0,18-0,30 ile kaçırıyor (#781). Güvenlik kapısı olarak tek başına kullanılmamalı.
- **Gecikme iddiası GPU + kısa metin koşullu:** zayıf 4 vCPU VPS'te 49 s ısınmış tahmin ölçülmüş; soru sayısıyla maliyet artıyor (1 soru 39,5 ms → 10 soru 158,6 ms İngilizce). 808 MB kontrol noktası, torch 2.14 + transformers 5.x; 0.4.23'ten beri `vega` seçeneği 0,8B'lik bir LLM indiriyor, yani "33 ms" o mod için geçerli değil.
- **Sürüm fırtınası ve doküman kayması:** 52 günde 68 PyPI sürümü; davranış hızla değişiyor, bağımsız incelemede quickstart çıktısı dokümanla uyuşmuyor. Sürüm ve model revizyonunu pinlemek şart.
- **Dikkat/olgunluk sinyalleri karışık:** 35 bin yıldıza karşı 122 izleyici (%0,35) ve Hacker News'te neredeyse sıfır tartışma; 50 açık issue arasında haftalardır kapanmayan doğruluk hataları var. "100+ dil" yalnızca 51 dilde ölçülmüş; atıf yapılan makale hakemli dergide değil, preprint.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **36.151** · Fork: **3.233** · Açık issue/PR: **119** · Son push: 2026-12-02 · Son sürüm: **v0.5.12** (2026-12-02)
- Son commit: **9 Kasım 2026** (bugün) · Yıldız: **35.265** · Açık issue: **50** (+51 açık PR) · Son sürüm: **v0.4.30** (8 Kasım 2026)
- 18 Eylül 2026'da açıldı: 52 günde 2.910 commit, 175 katkıcı, 3.160 fork, 1.011 birleşmiş PR, 169 kapanmış issue, ayda ~272 bin PyPI indirmesi, 13 CI iş akışı.
- Değerlendirme: **çok aktif** — ama tempo ve katkı dağılımı (ilk 3 katkıcı commit'lerin ~%66'sı) "istikrarlı ve tek başına yeterli" demek için erken; üretimde sürüm pinle.

## Best practices
- **Senaryo:** Destek triyajı → `Router(preload=True)` ile iki kontrol noktasını bellekte tut; tek `predict` çağrısında departman + aciliyet + churn sor; kararı `route`/`abstain`/`prediction_set` üzerinden ver, ham güvene göre eşik koyma. 20'den fazla seçenek varsa önce kısa liste kullan (issue #102'de BANKING77 %54,3 → %60,8).
- **Senaryo:** Kendi alanına uyarlama → 2-4 bin etiketli karar topla; Kaggle 2xT4 defteriyle fine-tune et; soru tipi başına sıcaklık fit et; ECE ve "kapsama altı doğruluk" ölç. Kitsuno örneğindeki gibi önce gölge modda çalıştır, sonra trafiği al.
- **Senaryo:** LLM önünde guardrail → `guard` presetini deterministik kurallarla birleştir; belge içi talimatlarda #781 nedeniyle tek kapı yapma. İngilizce 512 token sınırını aşan metinlerde çok dilli kontrol noktasını `max_len=8192` ile kullan.
- **Senaryo:** Üretim dağıtımı → paket sürümünü ve model revizyonunu pinle; CUDA'da `LAYA_CUDA_AMP=fp16` (bf16 varsayılanı #443'te 0,073'e varan sapma gösteriyor); p50/p99'u kendi donanımında ölç. CPU-only ise istek yolunda değil, toplu işte kullan.
- **Senaryo:** Çok dilli trafik → Router'ın alfabe tespitine güven ama kendi dillerinde smoke test yaz; Portekizce yönlendirme regresyonu gibi dil bazlı kırılmalar sürümle gelebiliyor.

## Alternatifler
- **Jev (TypeSafe)** — sıfır kurulumda ve geniş seçenek setinde daha iyi (bağımsız testte 0,907'ye karşı 0,686); kapalı, API, veri ABD'de kalıyor.
- **Küçük LLM + kısıtlı çözümleme (Qwen2.5-1.5B PCD 0,605)** — çok adımlı akıl yürütme ve esneklik gerektiğinde; yavaş, üretimde halüsinasyon riski, kalibrasyon yok.
- **Kendi ModernBERT/DeBERTa + sınıflandırma başlığı** — tam kontrol ve en iyi maliyet/performans; ML mühendisliği ve bakımı sana kalır.
- **SetFit / embedding + kNN** — az etiketle hızlı sınıflandırma; tipli çok soru, olasılık kalibrasyonu ve router yok.
- **LLM-as-judge API (GPT/Claude)** — sıfır kurulum ve geniş kapsam; yavaş, pahalı, deterministik değil ve aynı soruya farklı cevap verebilir.
- **Hugging Face pipeline / GLiNER** — görev bazlı sınıflandırma/çıkarım; karar şeması, conformal küme ve dil yönlendirmesi yok.

## Karar özeti
- ✅ **Kullan:** Etiketli verin ve en az bir T4 sınıfı GPU'n varsa; yüksek hacimli, dar ve yapılandırılmış kararları (triyaj, yönlendirme, puanlama, spam/phishing) kendi altyapında, token ücreti ödemeden ve olasılık + belirsizlik çıktısıyla almak istiyorsan. Fine-tune ve kalibrasyon için birkaç mühendislik günü ayırabiliyorsan.
- ❌ **Kullanma:** Sıfır kurulumla genel amaçlı sınıflandırıcı arıyorsan; 20+ seçenekli geniş etiket uzayı, güvenlik kapısı olarak tek başına kullanım, CPU-only düşük gecikme, çok adımlı akıl yürütme veya metin üretimi gerekiyorsa; sürüm sabitlemeden sürekli değişen bir bağımlılık istemiyorsan.
