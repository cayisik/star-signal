# BarkLM — Havlama ve yüz görüntüsünden köpeğin olası niyetini tahmin eden prototip

**Repo:** https://github.com/GudevPatrik/BarkLM · **Dil:** Jupyter Notebook · **Lisans:** MIT

## Ne işe yarar?
BarkLM, köpeğin havlaması ve yüz görüntüsünden oyun, ilgi, açlık veya kaygı gibi olası niyetleri tahmin etmeye çalışan prototiptir. Raspberry Pi havlamayı bulur ve küçük yerel modelle ilk tahmini yapar. API anahtarı varsa ses ve isteğe bağlı yüz görüntüsü OpenAI modeline gider. Ekrandaki cümle köpeğin gerçek sözlü çevirisi değildir; tahminin insan dilindeki özetidir.

## Kullanım alanları
- Ses ve görüntüyü birlikte işleyen cihaz mimarisini incelemek.
- Raspberry Pi üzerinde havlama algılamayı denemek.
- Sahte olaylarla çok cihazlı panel çalıştırmak.
- Köpek sesi araştırması için veri düzeni tasarlamak.

## Avantajlar
- **Belirsizlik gösteriyor:** emin değilse zorla cümle üretmek yerine bunu söyleyebiliyor.
- **Yerel yedek:** bağlantı yokken küçük model tahmini kalıyor.
- **Donanımsız demo:** altı sahte cihaz ve 400 olayla panel denenebiliyor.
- **Parçalar değiştirilebilir** ve kaynak MIT lisanslı.

## Dezavantajlar
- **Gerçek köpek doğruluğu kanıtlanmamış:** yayımlanan yüksek sonuç yalnız 800 yapay ses klibindeki yerel modele ait.
- **OpenAI yolu ölçülmemiş:** GPT-6.3 Astra başarımı deney tablosunda yok.
- **Ağrı veya hastalık aracı değildir:** veteriner kararını bu etikete göre geciktirme.
- **Ses ve evdeki yüz görüntüsü buluta gidebilir;** API anahtarı eklemeden önce rıza ve saklama koşuluna bak.
- **Köpeğe takılan düzen rahatsız edebilir;** kablo, ısı ve ağırlık gözetim ister.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **229** · Fork: **15** · Açık issue/PR: **0** · Son commit: [2026-12-15](https://github.com/GudevPatrik/BarkLM/commit/2b1b0fd655a0493cfc540cdc66c43a4d8f29985f) · Son sürüm: yok · Son push: 2026-12-19 · Arşiv: hayır · [GitHub](https://github.com/GudevPatrik/BarkLM)
- Değerlendirme (2026-12-30): **durgun prototip** — GitHub deposu 19 Aralık 2026'da oluşturulmuş, son commit 15 Aralık tarihli; sürüm yok. Belgeler incelendi, köpek üzerinde denenmedi.

## Best practices
- **Senaryo:** Kod denemesi → **Nasıl kullanılır:** API anahtarı vermeden demo olaylarını ve yapay sesleri kullan.
- **Senaryo:** Gerçek araştırma → **Nasıl kullanılır:** Aynı köpeği yalnız eğitim ya da test kümesine koy; niyet etiketini birden çok uzman gözlemlesin.
- **Senaryo:** Köpek güvenliği → **Nasıl kullanılır:** Cihazı zorla takma, kısa tut ve rahatsızlık görünce çıkar.

## Alternatifler
- **YAMNet** — Genel ses olayı sınıflandırması yetiyorsa.
- **ELAN** — Uzmanların köpek davranışını videoda etiketlemesi gerekiyorsa.
- **Veteriner / davranış uzmanı** — Ağrı, korku veya ani davranış değişikliği varsa.

## Karar özeti
- ✅ **Kullan:** Çok kipli tahmin prototipini eğitim veya araştırma için eleştirel biçimde inceleyeceksen.
- ❌ **Kullanma:** Köpeğinin ne dediğini güvenilir çevirmek veya sağlık kararı vermek istiyorsan.
