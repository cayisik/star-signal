# BarkLM — Havlama ve yüz görüntüsünden köpeğin olası niyetini tahmin eden prototip

**Repo:** https://github.com/GudevPatrik/BarkLM · **Dil:** Jupyter Notebook · **Lisans:** MIT

## Ne işe yarar?
BarkLM, köpeğin havlaması ve yüz görüntüsünden oyun, ilgi, açlık veya kaygı gibi olası niyetleri tahmin etmeye çalışan prototiptir. Raspberry Pi havlamayı bulur ve küçük yerel modelle ilk tahmini yapar. API anahtarı varsa ses ve isteğe bağlı yüz görüntüsü OpenAI modeline gider. Ekrandaki cümle köpeğin gerçek sözlü çevirisi değildir; tahminin insan dilindeki özetidir.

Aygıtta yedi küçük adım vardır. Mikrofon sesi alır, algılayıcı havlamanın başını bulur, özellikler çıkarılır ve isteğe bağlı kamera yüzü izler. Raspberry Pi'deki küçük model hızlı bir tahmin yapar. İnternet ve anahtar varsa ses parçası OpenAI modeline gider. Son adım sekiz niyet için olasılığı insan cümlesine dönüştürür.

Bu cümle ürünün en eğlenceli ama en kolay yanlış anlaşılan bölümüdür. "Benimle oynar mısın?" yazısı köpeğin bu sözcükleri düşündüğünü göstermez. Arkada yalnız "oyun" olasılığı ve heyecan değeri vardır. Belirsiz sonuçta susması bu yüzden iyi bir tasarım seçimidir.

## Kullanım alanları
- Ses ve görüntüyü birlikte işleyen cihaz mimarisini incelemek.
- Raspberry Pi üzerinde havlama algılamayı denemek.
- Sahte olaylarla çok cihazlı panel çalıştırmak.
- Köpek sesi araştırması için veri düzeni tasarlamak.
- Yapay ses ile gerçek kayıt arasındaki doğruluk farkını tez konusu yapmak.
- Birden fazla küçük cihazın durumunu tek panelden izleme düzenini öğrenmek.
- Hayvan davranışı ekibiyle güvenilir etiket toplama kuralı hazırlamak.

## Avantajlar
- **Belirsizlik gösteriyor:** emin değilse zorla cümle üretmek yerine bunu söyleyebiliyor.
- **Yerel yedek:** bağlantı yokken küçük model tahmini kalıyor.
- **Donanımsız demo:** altı sahte cihaz ve 400 olayla panel denenebiliyor.
- **Parçalar değiştirilebilir** ve kaynak MIT lisanslı.
- **Modüller ayrılmış:** mikrofon, algılama, yüz, model ve ekran ayrı dosyalarda. Yalnız havlama bulan kısmı alıp kendi araştırmanda kullanabilirsin.
- **Sonucun kaynağı işaretleniyor:** internet yoksa cevap `barknet-edge` diye yazılıyor; bulut sonucu ile yerel tahmin aynıymış gibi gösterilmiyor.
- **Değişiklik adım adım denenebiliyor:** yeni modeli önce az sayıda cihazda çalıştırma düşüncesi, küçük bir filo projesi için öğretici.
- **Donanım geçmişi açık:** tek mikrofonlu ilk düzenek ve kablolu kayıt fotoğraflarla anlatılıyor; hazır, güvenli bir tasma ürünü gibi sunulmuyor.

## Dezavantajlar
- **Gerçek köpek doğruluğu kanıtlanmamış:** yayımlanan yüksek sonuç yalnız 800 yapay ses klibindeki yerel modele ait.
- **OpenAI yolu ölçülmemiş:** GPT-6.3 Astra başarımı deney tablosunda yok.
- **Ağrı veya hastalık aracı değildir:** veteriner kararını bu etikete göre geciktirme.
- **Ses ve evdeki yüz görüntüsü buluta gidebilir;** API anahtarı eklemeden önce rıza ve saklama koşuluna bak.
- **Köpeğe takılan düzen rahatsız edebilir;** kablo, ısı ve ağırlık gözetim ister.
- **Niyet etiketi baştan tartışmalıdır:** açlık ile ilgi isteği aynı sesi doğurabilir. İki uzman aynı kayda farklı cevap veriyorsa modelin yüzde doğruluğu da belirsizleşir.
- **Kurgu bilgisi gerçek kanıt sanılabilir:** saha günlüğü ve köpek adı etkileyici olsa da kontrollü çalışma yerine geçmez.
- **Yüz izleme her ırka uymaz:** uzun tüy, sarkık kulak veya siyah surat 46 noktanın yerini bozabilir.
- **Sürekli mikrofon insanı da kaydeder:** ev konuşması ve misafir sesi, yalnız havlama ararken bile hassas veri oluşturur.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **229** · Fork: **15** · Açık issue/PR: **0** · Son commit: [2026-12-15](https://github.com/GudevPatrik/BarkLM/commit/2b1b0fd655a0493cfc540cdc66c43a4d8f29985f) · Son sürüm: yok · Son push: 2026-12-19 · Arşiv: hayır · [GitHub](https://github.com/GudevPatrik/BarkLM)
- Değerlendirme (2026-12-30): **durgun prototip** — GitHub deposu 19 Aralık 2026'da oluşturulmuş, son commit 15 Aralık tarihli; sürüm yok. Belgeler incelendi, köpek üzerinde denenmedi.

## Best practices
- **Senaryo:** Kod denemesi → **Nasıl kullanılır:** API anahtarı vermeden demo olaylarını ve yapay sesleri kullan.
- **Senaryo:** Gerçek araştırma → **Nasıl kullanılır:** Aynı köpeği yalnız eğitim ya da test kümesine koy; niyet etiketini birden çok uzman gözlemlesin.
- **Senaryo:** Köpek güvenliği → **Nasıl kullanılır:** Cihazı zorla takma, kısa tut ve rahatsızlık görünce çıkar.
- **Senaryo:** Panel denemesi → **Nasıl kullanılır:** Altı sahte cihazla başla ve bağlantı kesme, geç olay ile yanlış model sürümünü dene. Gerçek köpek kaydı bu yazılım kontrolü için gerekmez.
- **Senaryo:** Etiketleme → **Nasıl kullanılır:** Aynı on kaydı üç davranış uzmanına ayrı izlet. Anlaşamadıkları örneği zorla tek sınıfa koyma, "belirsiz" olarak sakla.
- **Senaryo:** Bağımsız test → **Nasıl kullanılır:** Eğitimde kullanılan köpekleri, evleri ve mikrofonları sınavdan çıkar. Yalnız aynı köpeğin başka gününü ayırmak yeni köpekte başarıyı göstermez.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Mikrofonu görünür düğmeyle kapat ve kaydı kısa tut. Buluta göndermeden önce konuşma içeren parçayı at, kullanıcıya hangi bölümün gittiğini göster.
- **Senaryo:** Cihaz güvenliği → **Nasıl kullanılır:** Pil ve kabloyu köpeğin ağzından uzak tut. Kısa süre insan gözetiminde kullan; ısı veya kaşınma olursa hemen çıkar.
- **Senaryo:** Sağlık sınırı → **Nasıl kullanılır:** "Ağrı" sonucu gelmese bile topallama, iştahsızlık ya da ani havlamada veterinere başvur. Uygulama olumsuz dediği için bekleme.

## Alternatifler
- **YAMNet** — Genel ses olayı sınıflandırması yetiyorsa.
- **ELAN** — Uzmanların köpek davranışını videoda etiketlemesi gerekiyorsa.
- **Veteriner / davranış uzmanı** — Ağrı, korku veya ani davranış değişikliği varsa.
- **DeepLabCut** — Hayvanın vücut noktalarını araştırma videosunda izlemek istiyorsan.
- **BirdNET** — Köpek niyeti değil, saha kaydından kuş türü tanıma araştırıyorsan.

## Karar özeti
- ✅ **Kullan:** Çok kipli tahmin prototipini eğitim veya araştırma için eleştirel biçimde inceleyeceksen.
- ❌ **Kullanma:** Köpeğinin ne dediğini güvenilir çevirmek veya sağlık kararı vermek istiyorsan.
