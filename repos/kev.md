# kev — Qwen tabanlı, kendi cihazında çalıştırıp eğitebileceğin açık kaynak karar (decision) modeli ailesi

**Repo:** https://github.com/jaredpalmer/kev · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
Kev, bir metni (destek talebi, sözleşme, e-posta, GitHub issue) ve ona sorulan tipli soruları (evet/hayır `noul`, çoktan seçmeli `choice`, puanlama `score`) tek geçişte okuyup her cevap için kalibre edilmiş olasılık döndüren küçük "karar modelleri" ailesidir; metin üretmez, sadece verdiğin seçenekler arasında dağılım verir. 0.8B, 4B, 9B ve 27B olmak üzere dört boyutu var; Qwen3.5/3.8 tabanına eklenen LoRA adaptörü + küçük bir "pointer head" ile kurulmuş ve TypeSafe'in Jev/System One API'siyle uyumlu bir sunucu (`/v1/systemone`) sunar — mevcut Jev istemci kodunu tek satırda Kev'e çevirebilirsin. Ağırlıklar Apache-2.0, Hugging Face'te; yerel GPU'da, Apple Silicon'da (MLX) veya Modal'da tek komutla çalışır.

## Kullanım alanları
- Destek taleplerini departmana yönlendirme, aciliyet/öfke skorlama ve "insana eskale?" kararı (README'deki örnek tam bu senaryo)
- Sözleşme ve uzun dokümanlardan (27B ile 65k token'a kadar) kural bazlı çıkarım: madde var mı, hangi taraf haklı, risk seviyesi ne
- Jev'e bağlı üretim hattını kendi sunucuna taşıma: API uyumlu olduğu için `base_url` değişimi yeterli, veri dışarı çıkmaz
- Kendi alanına özel etiketlerle ince ayar (destek kategorileri, kendi dilin, kendi politika kuralları) ve uç nokta olarak yayınlama
- Çok sorulu toplu karar: aynı metne 6+ soru tek istekte, sorular birbirini görmeden paketlenir (H100'de ~18 ms model süresi)
- Deneysel/ön eleme işleri: ucuza (H100'de 1M karar için ~$3,5–44 arası) yüksek hacimli sınıflandırma

## Avantajlar
- Tam açık: kod ve dört ağırlık da Apache-2.0; veri ve çıkarım tamamen kendi kontrolünde, API ücreti yok
- Jev'e damla uyumlu: TypeSafe Python SDK'sı ve System One istek/yanıt şeması değişmeden çalışır
- Boyut çeşitliliği: 0.8B herhangi bir Apple Silicon Mac veya 4 GB GPU'da; 4B 32 GB Mac'te; 27B tek 80 GB GPU'da
- Kalibre olasılıklar: her checkpoint ayarlı sıcaklıkla (temperature) gelir; eşik koyup güvenli olanı otomatikleştirebilirsin
- Hızlı ve ucuz: metin üretmediği için token maliyeti ve gecikme düşük; H100'de Kev-4B saniyede ~101 istek
- İyi dokümante edilmiş ince ayar: `kev-finetune` ajan becerisiyle Modal üzerinde uçtan uca (soru bulma → etiketleme → eğitim → sıcaklık → deploy); Kev-4B eğitimi ~$1
- Olgun mühendislik sinyalleri: CI, dondurulmuş değerlendirme setleri, tüm boyutlar için `v1.0` etiketi, SHA-256'lı sürüm

## Dezavantajlar
- PyPI adı çakışması: `pip install kev` 2016'dan kalma başka bir ORM paketini kurar; proje PyPI'da yok, kaynaktan `uv sync` ile kurulur (Python 3.12/3.13 şart)
- Kısa bağlam: 0.8B/4B/9B çoğunlukla ≤384 token'lık metinlerle eğitilmiş; doğrulanmış bağlam yalnızca 8.192 token, 32k'da ölçülebilir şekilde düşüyor. 65k sadece 27B'de ve 27B 51 GB ağırlık ister
- Jev'in gerisinde kaldığı yerler var: MMLU-Pro'da Kev-27B 0.675'e karşı Jev 0.840; tarih aritmetiğinde de zayıf. %5 hata bütçesinde otomatikleştirilebilen karar oranı 0.52–0.69'a karşı Jev 0.70
- Bağımsız testler karışık: Opper'ın 362 soruluk yeni testinde doğruluk 2 puan içinde eşdeğer ama Jev kalibrasyonda ve paraphrase'te önde (PAWS %87,0 vs %74,5); JevBench'te daha eski kev 0.6B 66,7 iken Jev 75,4; Jev Decision Index 0.4.1'de Kev-27B 59,56 vs Jev 1,14 60,24, küçük Kev'ler (9B/4B/0.8B) 40,9/34,9/16,3 ile çok geride
- Tek geliştiricili, çok genç proje: 17 Eylül 2026'da açıldı, 3 aylık; API ve ağırlıklar hızlı değişiyor (0.5B→0.6B→0.8B, 27B v1→v2), uzun vadeli bakım garantisi yok
- Deployment ve ince ayar reçetesi Modal'a bağlı; kendi sunucunda barındırmak için ayrıca proxy/TLS kurman gerekir
- Metin üretemez: serbest yanıt, gerekçe veya özet istiyorsan uygun araç değil; soruları ve kriterleri senin tanımlaman gerekir
- README'deki ana benchmark'lar yazarın kendi harness'ı; Jev'in eğitim verisi bilinmediği için kontrollü mimari karşılaştırma değil

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **10.938** · Fork: **772** · Açık issue/PR: **50** · Son commit: **2026-12-21** · Son sürüm: **kev-1.0** (2026-10-01) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve son push 2026-12-21; tek sürüm kev-1.0 hâlâ 2026-10-01 tarihli, sürüm temposu yavaş ama geliştirme sürüyor.

## Best practices
- **İlk deneme (kurulum maliyeti sıfır):** `git clone` + `uv sync --extra serve` + `uv run --extra serve python -m kev.serve --run jaredpalmer/kev-4b --port 8009`. README'deki örnek destek talebini `curl` ile gönder; kendi 20–30 gerçek örneğinle yanıt dağılımlarını karşılaştır. Tarayıcıdan denemek için HF Space yeterli.
- **Eşik belirleme:** Olasılıklara güvenip doğrudan karar verme; kendi etiketli setinde hata bütçesine (ör. %5) göre eşik çıkar, düşük güvenlileri insana yönlendir. Kalibrasyon uzun metinlerde (27B'de bile) bozulabildiği için uzun dokümanlarda ayrıca ölç.
- **İnce ayar:** 400 kayıt altında kazanç gürültü içinde kalır; en az birkaç bin etiket hedefle. `--init_from jaredpalmer/kev-4b` kullan (base'den başlamak Kev'in öğrendiklerini siler), lr ~2e-5, verinin %10–20'sini held-out ayır. Ajanla yapmak için `npx skills add jaredpalmer/kev@kev-finetune`.
- **Üretime taşıma:** Modal'da `kev_serve.py` deploy et (boşta sıfıra iner, ilk istek ~35 sn soğuk başlangıç); düşük gecikme şartsa `KEV_FLASH=1` ile en az bir GPU'yu sıcak tut (maliyet artar). API anahtarını `Authorization: Bearer` ile zorunlu kıl.
- **Sürüm sabitleme:** Ağırlıkları `jaredpalmer/kev-4b@v1.0` gibi Hub revizyonuyla sabitle; karşılaştırmalarını dondurulmuş eval setleriyle (HF `jaredpalmer/kev-suites`) tekrarlanabilir tut.

## Alternatifler
- **Jev (TypeSafe System One, hosted)** — en yüksek doğruluk/kalibrasyon ve MMLU-Pro skorları öncelikse; kendin barındırmak istemiyorsan ve verin dışarı çıkabiliyorsa
- **Düz LLM (GPT/Claude/Gemini/Qwen + yapılandırılmış çıktı)** — serbest metin gerekçe, özet veya tek seferlik düşük hacimli esnek mantık istiyorsan; maliyet ve gecikme daha yüksek
- **SetFit / ModernBERT gibi küçük encoder sınıflandırıcılar** — tek etiketli, sabit kategori setin varsa ve CPU'da sıfır maliyetle çok hızlı çıkarım yeterliyse
- **OpenRouter'daki Kev-4B uç noktası** — kodu kurmadan Kev'in çıktısını denemek/yük testi yapmak istiyorsan (M token başı ~$0,042)
- **llama.cpp/Ollama üstünde qwen3.5** — genel amaçlı yerel model ister, karar şemasına özel kalibrasyonu kendin yapmayı göze alırsan
- **Kendi kural motoru / düzenli ifadeler** — kararların net ve kalıplıysa (ör. anahtar kelime yönlendirme), modelden daha ucuz ve açıklanabilir

## Karar özeti
- ✅ **Kullan:** Destek/talep yönlendirme gibi tipli, çok sorulu kararları veri dışarı çıkarmadan kendi GPU'nda/Mac'inde çalıştırmak istiyorsan; Jev'den çıkmak için API-uyumlu açık bir yol arıyorsan; kendi alanına ince ayar yapacak etiketli verin varsa; 0.8B/4B ile düşük maliyetle yüksek hacim hedefliyorsan.
- ❌ **Kullanma:** MMLU-Pro, bilgi soruları veya tarih aritmetiği gibi zor akıl yürütmede Jev seviyesini şartsa; serbest yanıt/gerekçe üretmesini bekliyorsan; 16k+ bağlamı 27B dışında bir modelde istiyorsan; uzun vadeli olgunluk, düşük issue yükü ve stabil API arıyorsan; `pip install kev` ile tek adım kurulum bekliyorsan (ad çakışması).
