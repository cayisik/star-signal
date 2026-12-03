# MemT-1.0 — konuşma geçmişini sabit boyutlu bellekte tutmayı hedefleyen temel model ailesi

**Repo:** https://github.com/MemTensor/MemT-1.0 · **Dil:** Python · **Lisans:** Yazılım için PolyForm Noncommercial 1.0.0 (ticari kullanım izni vermez); makale CC BY-NC-SA 4.0. Model ağırlıkları ve veri setleri bu lisanslarla otomatik kapsanmaz.

## Ne işe yarar?
MemT-1.0, geçmiş konuşmayı her sorguda yeniden bağlama eklemek yerine model içinde evrilen bir bellek durumunda tutmayı amaçlayan model mimarisi ve inference uygulamasıdır. Depoda MemT-1.0-Nano ve Flash model aileleri, SGLang tabanlı sunucu ve Python istemcisi bulunuyor. Projenin makalesi bellek kıyaslamalarında parametric-memory (model içi bellek) yöntemleri arasında iyi sonuçlar ve uzun geçmişlerde daha düşük bellek depolama iddia ediyor; makale, metinsel retrieval sistemlerinin özellikle ayrıntılı kanıt bulmada hâlâ daha güçlü olduğunu da belirtiyor.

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
- **Canlı (2026-12-03):** Yıldız: **653** · Fork: **51** · Açık issue/PR: **9** · Son push: 2026-11-20 · Son sürüm: yok
- Son commit: 20 Ekim 2026 · Yıldız: 366 · Açık issue: 4 · Son sürüm: Yok
- Değerlendirme: **Aktif, erken aşamada** — repo 19 Ekim 2026’da açılmış, son commit bir gün sonra yapılmış; henüz GitHub Release görünmüyor. Veriler 23 Ekim 2026’da GitHub API’den alındı.

## Best practices
- **Senaryo:** Uzun sohbetli ajan prototipi → **Nasıl kullanılır:** Önce kendi görevlerinle bellekten geri çağırma ve yanlış hatırlama testleri yaz; yalnızca hız/depolama değil, kritik ayrıntı kaybını da ölç.
- **Senaryo:** Benchmark karşılaştırması → **Nasıl kullanılır:** Makaledeki kıyaslama koşullarını ve tam bağlam/retrieval baseline’larını yeniden üret; proje tarafından bildirilen hızlanmayı kendi donanımına doğrudan genelleme.
- **Senaryo:** Hassas veya denetlenebilir kayıt gerektiren uygulama → **Nasıl kullanılır:** Önemli kaynak metni harici, sorgulanabilir bir depoda sakla; model belleğini tek doğruluk kaynağı yapma.
- **Senaryo:** Ürünleştirme → **Nasıl kullanılır:** Lisansları ve model ağırlıklarının şartlarını hukuk/uyum incelemesinden geçir; GPU kapasitesi, checkpoint dağıtımı ve model sürüm sabitlemesini önceden planla.

## Alternatifler
- RAG / metinsel bellek sistemleri — hangi geçmiş pasajın yanıtı desteklediğini göstermek ve ayrıntı sadakatini korumak daha önemliyse.
- Mem0 veya Graphiti — mevcut bir temel modelin yanına ayrı bellek altyapısı eklemek istendiğinde.
- Uzun bağlamlı genel amaçlı modeller — özel model sunucusu ve GPU altyapısı kurmadan prototip yapmak istediğinde.

## Karar özeti
- ✅ **Kullan:** Model içinde evrilen belleği araştırmak, kontrollü benchmark yapmak veya GPU’lu deney ortamında prototip kurmak için; makale iddialarını bağımsızca ölç.
- ❌ **Kullanma:** Ticari kullanıma açık lisans, düşük donanım maliyeti, kaynak gösterilebilir/kanıtlı geçmiş erişimi veya olgun üretim garantisi gerekiyorsa.
