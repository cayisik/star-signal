# arc-task-gen — ARC-AGI-1'e benzer dağılımda özgün test soruları üreten değerlendirme aracı

**Repo:** https://github.com/pathwaycom/arc-task-gen · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
ARC-AGI-1'in 400 soruluk açık değerlendirme seti web kazıma ile eğitim verilerine girmiş durumda; bir modelin bu setteki skoru ezber mi yoksa gerçek kural çıkarımı mı olduğunu ayırt edemiyor. Bu repo, OpenAI uyumlu herhangi bir dil modeli API'sine (OpenAI, vLLM, Ollama, LM Studio) sorular vererek o setin istatistiksel dağılımına (grid boyutu, renk sayısı, eğitim/test örnek çifti sayısı) eşleşen *yeni* ARC görevleri üretiyor. Çıktı standart `{"train": [...], "test": [...]}` formatında `tasks.json`; mevcut ARC değerlendirme araçlarına doğrudan yüklenir. Model eğitmez, yalnızca "modelin hiç görmediği bir sınav kağıdı" üretir (BDH-CQ makalesinin değerlendirme ihtiyacı için Pathway tarafından yayınlandı).

## Kullanım alanları
- Kendi modelinizin/prompt'unuzun ezberden değil gerçekten kural çıkarımdan mı puan aldığını ölçmek (özel, yayınlanmamış sınav seti)
- Prompt/model/ince ayar denemelerini halka açık 400 soru üzerinde aşırı uyumlanmadan tekrarlanabilir biçimde karşılaştırmak
- ARC-AGI-1 ile aynı dağılımda çok sayıda sentetik görevle veri artırma veya model davranışı araştırması
- `generate_tasks_stratified.py` ile her görevi bir gerçek eval sorusuna/kategoriye/transformation mekaniğine koşullayarak daha sıkı eşleşen ("stratified") set üretmek
- ARC formatı bekleyen kendi değerlendirme düzeneğinize özel test seti beslemek

## Avantajlar
- Ölçülebilir eşleştirme: 400 görevlik `gpt-5.6` çalıştırmasında input alanı ort. 224.70'e karşı 226.92, satır ort. 13.19'a karşı 13.23, ≥4 çiftli görev %34.8'e karşı %34.2 — dağılım gerçekten yakın
- Anlamsal tekrar filtreleri var: model her görevin kuralını yazıyor, embedding benzerliğiyle üretilenler arası tekrarlar (eşik 0.80) ve gerçek eval sorularına çok benzeyenler (eşik 0.92) yeniden üretiliyor
- Lisans MIT, kod tabanı küçük ve okunabilir (5 Python betiği + `pixi` ortamı); OpenAI uyumlu yerel modelle de (vLLM/Ollama) çalışır
- Üretilen setler bilinçli olarak repoya konmuyor; README "yayınlarsanız yakılır" mantığını açıkça anlatıyor, özel tutma konusunda doğru duruş
- Sınırları dürüstçe yazıyor (`instructions.md` Caveats): çözülebilirlik programatik doğrulanmıyor, tekrar tespiti modelin ifade biçimine bağlı, görev id'leri kuralı sızdırıyor
- Görselleştirme (`visualize_tasks.py`) ve iki aşamalı etiketleme (`describe_eval_tasks.py`, `label_eval_tasks.py`) ile insan denetimine destek

## Dezavantajlar
- Üretim kalitesi tamamen kullandığınız LLM + embedding modeline bağlı: yapılandırılmış JSON + 5 sayısal kısıtı aynı anda tutturması gerekiyor; API ücreti ve parse hatası retry maliyeti var (400 görevde 758 çağrı, 27 parse hatası)
- "Yakın dağılım ≠ aynı zorluk": README'deki ölçüm yalnızca yüzeysel istatistikler (alan, satır/kolon, renk, çift sayısı). Anlamsal/derin kural dağılımını ve çözülebilirliği garanti etmiyor — 20 görevlik kör elle kontrolde 19'u çözülebilir bulunmuş (1 tanesi değil); dış inceleme de doğrulama/CI/test yok diye işaret ediyor
- Topluluktan gelen ciddi bir itiraz (açık issue #1): ARC-AGI-1'in 400 eval sorusunun 375'inin ARC-AGI-2 eğitim setinde D4/simetri dönüşümleriyle zaten bulunduğu, yani "kirlenmemiş set" fikrinin statik kalması riski; buna karşın üretilen yeni görevler de zamanla internete sızabilir
- Bakım durgun görünüyor: son commit 2026-08-11 (yarından fazla zaman geçti), hiç release yok, 3 açık issue cevapsız
- Kurulum varsayılan olarak API anahtarı + `describe_eval_tasks.py` gibi ayrı pahalı ön adımlar gerektiriyor; o adım atlanırsa "gerçek soruya benzerlik" filtresi uyarı verip atlanıyor
- Çıktıların değerlendirilmesi (bir modeli bu sette koşturup puanlamak) bilinçli olarak kapsam dışı; harness'i siz sağlamalısınız
- `--mechanics`/kategoriler gibi bazı alanlar İngilizce; küçük bir araç olduğundan API değişen yeni modellerde/endpoint'lerde kendi testinizi yapmanız gerekir

## Repo sağlığı
- Son commit: 2026-08-11 · Yıldız: **10.760** · Fork: 78 · Açık issue: 3 · Son sürüm: yok (hiç release yayınlanmamış) · Oluşturma: 2026-08-04 · Lisans: MIT · Durum: arşivlenmemiş
- Değerlendirme: **durgun** — açılıştan (~1 hafta) sonra commit durmuş; yüksek yıldız (10.7K) büyük ölçüde BDH-CQ duyurusunun ilgisinden geliyor, açık issue'lara yanıt yok ve aktif bakım sinyali yok.

## Best practices
- **Önce parametreleri ölç:** `python describe_eval_tasks.py` (~5 dk) ve `python label_eval_tasks.py`'yi bir kez çalıştırıp önbelleği hazırla; aksi halde gerçek eval sorusuna benzerlik filtresi devre dışı kalır ve uyarı alırsın.
- **Küçük pilot set üret:** `python generate_tasks.py --n 32` ile dene, `sanity_check.json` içindeki dağılım karşılaştırmasına ve retry/parse geçmişine bak; `gpt-5.6` yerine güçlü bir model ya da kredi maliyeti düşük bir endpoint dene. Kaliteni `--dry-run-plan` ile stratified plan da kontrol et.
- **Yeni görevleri gizli tut:** `data/generations/` klasörünü repoya/arvive ekleme; üretilen `tasks.json` içindeki görev id'leri (`diagonal_corner_echo` gibi) kuralı sızdırdığı için insan denetimi öncesinde id'leri yeniden numaralandır veya anonimleştir.
- **Çözülebilirliği insanla doğrula:** Her partiden en az 20-30 görevi `separated/` veya `visualize_tasks.py` ile elle çöz; çözülemeyen oranı yüksekse model değiştir veya filtre/stratejiyi sıkılaştır. Bu adımı atlama — README de açıkça uyarıyor.
- **Dağılım eşleşmesini kendi verinizle yeniden hesapla:** Alan/satır/kolon yanında renk sayısı, test çifti = 1 oranı gibi (`sanity_check.json`'da) metrikleri de raporla; yalnızca ortalamaya değil medyana da bak.

## Alternatifler
- **fchollet/ARC-AGI orijinal seti** — sadece standart referans setini kullanacaksan (kirlenme riskini kabul ediyorsan) bu repoya gerek yok
- **ARC-AGI-2 / ARC Prize yeni setleri** — statik ama resmi zorluk seviyeli yeni benchmark istiyorsan
- **ARC-AGI-1 public training set üzerinden kendi artırım/filtre hattını yazmak** — LLM maliyeti istemiyorsan, yalnızca geometrik dönüşüm ve benzersizlik kanıtıyla yetiniyorsan
- **arc-agi-gym / program generation araştırma kodları** — kural tabanlı, programatik gen doğrulamalı görev üretimi arıyorsan (bu repo LLM'e bağımlı ve doğrulama yapmıyor)
- **Kendi eval harness'ınızdaki sabit değerlendirme setleri** — yeni sentetik set yerine standart, bakımlı bir set yeterliyse

## Karar özeti
- ✅ **Kullan:** ARC-AGI-1'deki model skorunun ezbere mi dayandığını ayırt etmek istiyorsan, OpenAI uyumlu bir model/LLM bütçen varsa, çıktıları insanla örnekleyerek doğrulamayı ve seti özel tutmayı kabul ediyorsan, standart ARC formatını zaten kullanan bir değerlendirme düzeneğin varsa.
- ❌ **Kullanma:** Bakımı düzenli sürdürülen, release'li, testli/CI'lı bir proje arıyorsan; tamamen programatik doğrulanmış (her görevin çözülebilirliği kanıtlı) sentetik set şartsa; LLM API maliyeti/bağımlılığı istemiyorsan; yalnızca tek seferlik bir benchmark setiyle işin bittiyse.
