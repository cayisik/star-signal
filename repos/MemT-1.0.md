# MemT-1.0 — konuşma geçmişini sabit boyutlu bellekte tutmayı hedefleyen temel model ailesi

**Repo:** https://github.com/MemTensor/MemT-1.0 · **Dil:** Python · **Lisans:** Yazılım için PolyForm Noncommercial 1.0.0 (ticari kullanım izni vermez); makale CC BY-NC-SA 4.0. Model ağırlıkları ve veri setleri bu lisanslarla otomatik kapsanmaz.

## Ne işe yarar?
MemT-1.0, geçmiş konuşmayı her sorguda yeniden bağlama eklemek yerine model içinde evrilen bir bellek durumunda tutmayı amaçlayan model mimarisi ve inference uygulamasıdır. Depoda MemT-1.0-Nano ve Flash model aileleri, SGLang tabanlı sunucu ve Python istemcisi bulunuyor. Projenin makalesi bellek kıyaslamalarında parametric-memory (model içi bellek) yöntemleri arasında iyi sonuçlar ve uzun geçmişlerde daha düşük bellek depolama iddia ediyor; makale, metinsel retrieval sistemlerinin özellikle ayrıntılı kanıt bulmada hâlâ daha güçlü olduğunu da belirtiyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/MemTensor/MemT-1.0/tree/30b971de00afcd6190bca3ed935117e64e3d6dff) GitHub tarafından listelenen 150 dosyanın 6 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `inference/` (138), `assets/` (5) ve `.github/` (1). `inference/` altında en sık görülen uzantıların dağılımı 126 `.py`, 3 `.patch` ve 3 `.sh`. Test adlandırmasına uyan 3 kaynak dosyası arasında [inference/tests/test_compat.py](https://github.com/MemTensor/MemT-1.0/blob/30b971de00afcd6190bca3ed935117e64e3d6dff/inference/tests/test_compat.py) ve [inference/tests/test_nemotron.py](https://github.com/MemTensor/MemT-1.0/blob/30b971de00afcd6190bca3ed935117e64e3d6dff/inference/tests/test_nemotron.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor.

## Kullanım alanları
- Uzun etkileşimlerde geçmiş bilgisini sabit boyutlu model belleğinde taşımayı araştırmak
- Agentik kodlama akışlarında önceki prosedürel deneyimi yeniden kullanmayı denemek
- Nano/Flash model checkpoint’lerini SGLang ile sunmak
- Bellek benchmark’larında yerel geçmiş bağlamı saklamadan sonuçları değerlendirmek
- Araştırma ve deney amaçlı bellekli LLM prototipleri kurmak

## Avantajlar
- Geçmişi tekrar tekrar tam KV bağlamında taşımak yerine kalıcı bellek durumuna dönüştürme yaklaşımı sunuyor
- Makalede 128K geçmiş uzunluğu için Nano’da tam bağlam KV cache’e kıyasla yaklaşık 66× daha az kalıcı durum depolaması ve yaklaşık 1.86× uçtan uca hızlanma raporlanmış (belirli benchmark/kurulum koşullarında)
- İki model boyutu ve SGLang entegrasyonuna ilişkin çalıştırma yönergeleri var
- Bellek kıyaslamalarının yanı sıra genel yetenek ve agentik kodlama değerlendirmeleri raporlanmış
- Teknik rapor ve model aile bağlantıları sağlanıyor

## Dezavantajlar
- Bu sonuçlar proje makalesinin kendi deneyleridir; donanım, batch ve ölçüm koşullarıyla sınırlı, bağımsız üretim garantisi değildir
- Sabit boyutlu bellek ayrıntılı geçmiş bilgisini kaybedebilir; makalenin kendisi bellek sadakati/uzun geçmiş erişimini sınırlılık olarak kabul ediyor. Güçlü metinsel bellek sistemleri bazı görevlerde önde
- Gereksinimler ağır: README’de Nano için Linux, NVIDIA CUDA ve iki GPU örneği; Flash için ayrı sunum yönergeleri belirtiliyor
- Kurulum ve inference yapısı SGLang, checkpoint ve tokenizer sürümleriyle uyum gerektiriyor; mevcut bir modele basit bir eklenti gibi takılmaz
- Yazılım PolyForm Noncommercial lisanslıdır; ticari kullanım için ayrı izin gerekir. Ağırlıklar, veri ve üçüncü taraf bileşenler için ayrıca koşulları kontrol etmek gerekir
- Repo çok yeni ve GitHub Release yok; bakım ve saha kullanımı geçmişi kısıtlı

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **677** · Fork: **53** · Açık issue/PR: **4** · Son commit: **2026-12-21** · Son sürüm: **yok** · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve son push 2026-12-21 ile canlı, ancak hiç GitHub release yok.

**Geliştirme geçmişi.** [Ana dalda incelenen 9 kayıt](https://github.com/MemTensor/MemT-1.0/commits/30b971de00afcd6190bca3ed935117e64e3d6dff/) 2026-10-20 ile 2026-12-30 arasındaki 7 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

- [2026-12-30 · 30b971d](https://github.com/MemTensor/MemT-1.0/commit/30b971de00afcd6190bca3ed935117e64e3d6dff) — 9 dosyada 417 satır eklenmiş, 275 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `LICENSE` ve `inference/LICENSE`.

- [2026-12-21 · 8581cb1](https://github.com/MemTensor/MemT-1.0/commit/8581cb1a43a06122f8ef188070bba1487a299c4c) — 14 dosyada 242 satır eklenmiş, 13 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `inference/tests/test_compat.py` ve `inference/tests/test_rocm_guard.py`.

## Best practices
- **Senaryo:** Uzun sohbetli ajan prototipi → **Nasıl kullanılır:** Önce kendi görevlerinle bellekten geri çağırma ve yanlış hatırlama testleri yaz; yalnızca hız/depolama değil, kritik ayrıntı kaybını da ölç.
- **Senaryo:** Benchmark karşılaştırması → **Nasıl kullanılır:** Makaledeki kıyaslama koşullarını ve tam bağlam/retrieval baseline’larını yeniden üret; proje tarafından bildirilen hızlanmayı kendi donanımına doğrudan genelleme.
- **Senaryo:** Hassas veya denetlenebilir kayıt gerektiren uygulama → **Nasıl kullanılır:** Önemli kaynak metni harici, sorgulanabilir bir depoda sakla; model belleğini tek doğruluk kaynağı yapma.
- **Senaryo:** Ürünleştirme → **Nasıl kullanılır:** Lisansları ve model ağırlıklarının şartlarını hukuk/uyum incelemesinden geçir; GPU kapasitesi, checkpoint dağıtımı ve model sürüm sabitlemesini önceden planla.

**Uygulama örneği.** Uzun bir konuşmanın başında bir teslim günü belirleyin, ortasında değiştirin ve sonunda yalnız güncel tarihi sorun. Eski tarihi hatırlamakla yeni kararı uygulamak farklı başarı ölçütleri. Konuşma uzadıkça yanıt doğruluğunu ve bellek kullanımını ayrı grafiklerde izleyin.

İlgili kaynak — [inference/pyproject.toml](https://github.com/MemTensor/MemT-1.0/blob/30b971de00afcd6190bca3ed935117e64e3d6dff/inference/pyproject.toml).

## Alternatifler
- RAG / metinsel bellek sistemleri — hangi geçmiş pasajın yanıtı desteklediğini göstermek ve ayrıntı sadakatini korumak daha önemliyse.
- Mem0 veya Graphiti — mevcut bir temel modelin yanına ayrı bellek altyapısı eklemek istendiğinde.
- Uzun bağlamlı genel amaçlı modeller — özel model sunucusu ve GPU altyapısı kurmadan prototip yapmak istediğinde.

## Karar özeti
- ✅ **Kullan:** Model içinde evrilen belleği araştırmak, kontrollü benchmark yapmak veya GPU’lu deney ortamında prototip kurmak için; makale iddialarını bağımsızca ölç.
- ❌ **Kullanma:** Ticari kullanıma açık lisans, düşük donanım maliyeti, kaynak gösterilebilir/kanıtlı geçmiş erişimi veya olgun üretim garantisi gerekiyorsa.
