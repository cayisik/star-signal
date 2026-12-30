# kimodo-qwen-adapter — Kimodo ile hareket üretirken GPU belleği ihtiyacını azaltan metin kodlayıcı

**Repo:** https://github.com/ubaada/kimodo-qwen-adapter · **Dil:** Python · **Lisans:** Apache-2.0 (README)

## Ne işe yarar?
Bu adaptör, NVIDIA'nın metinden insan hareketi üreten Kimodo modelini daha az ekran belleğiyle çalıştırır. Kimodo'nun büyük Llama 3 metin kodlayıcısı yerine küçük Qwen modeli kullanır. "El sallıyor" gibi İngilizce bir tarif verip kendi iskeletli GLB karakterine hareket ekleyebilirsin. Hareket modelini yeniden eğitmeye gerek yoktur.

Kimodo iki parçadan oluşur: yazdığın cümleyi sayılara çeviren metin kodlayıcı ve bu sayılardan insan hareketi üreten model. Asıl yer kaplayan parça, 8 milyar parametreli Llama kodlayıcısıdır. Bu proje onun yerine 0,6 milyar parametreli Qwen modelini ve 67 MB'lık bir uyum dosyasını koyar. Hareket üreten model aynen kalır, yalnız cümleyi ona anlatan çevirmen değişir.

İki kullanım yolu vardır. `kimodo_glb.py` iskeletli karakterini alıp hareketli GLB verir. Python yolu ise eklem konumlarını ve dönüşlerini ham veri olarak döndürür; kendi oyun aracını yazan kişi için bu daha uygundur.

## Kullanım alanları
- Oyun karakterine kısa hareket üretmek.
- Metinden yürüme, zıplama veya selamlaşma denemek.
- Hareketi farklı insansı iskelete aktarmak.
- Az bellekli ekran kartında Kimodo kullanmak.
- Web sayfasındaki karaktere kısa bir karşılama hareketi eklemek.
- Büyük ve küçük metin kodlayıcısının aynı cümleyi nasıl yorumladığını karşılaştırmak.
- Ajana tarif verip çok sayıda taslak hareket hazırlatmak.

## Avantajlar
- **Büyük bellek kazancı:** yazarın ölçümünde toplam kullanım 17,2 GB'tan 2,43 GB'a düşmüş.
- **Daha küçük kip:** 4 bit seçenekte 1 GB'ın altı bildiriliyor.
- **Hazır karakter akışı:** GLB verip hareketli GLB alabiliyorsun.
- **Karşılaştırma var:** 64 örnekte ilk sonuç başarısı Llama ile aynı ölçülmüş.
- **İndirme de küçülüyor:** kodlayıcı için yaklaşık 16 GB yerine 1,27 GB iniyor. Bu, kısa süreli bulut makinede bekleme süresini de azaltır.
- **Ölçüler açıklanmış:** benzerlik, ilk sırada bulma ve eklem farkı gibi terimlerin ne anlattığı README'de sade biçimde yazıyor.
- **Farklı hassasiyetler denenmiş:** fp16, 8 bit ve 4 bit sonuçları ayrı tabloda. Yalnız en iyi satıra bakmak zorunda kalmadan belleğe göre seçim yapabilirsin.
- **Kurmadan bakılabiliyor:** Hugging Face üzerindeki canlı 3B demo, dört hassasiyeti ve örnek hareketleri yan yana göstermeyi amaçlıyor.

## Dezavantajlar
- **Aynı hareketi vermez:** aynı tohumda Llama sonucundan ortalama 0,232 metre eklem farkı bildirilmiş.
- **Test küçük:** 64 istem ayak kayması, el teması ve uzun hareket kalitesini kanıtlamaz.
- **NVIDIA ve CUDA odaklı;** Kimodo ağırlıkları ile lisansı ayrıca gerekir.
- **İskelet şart:** hareketsiz GLB'yi otomatik iskeletlendirmez.
- **Tek günlük repo:** sürüm ve ayrı lisans dosyası yok; Apache-2.0 beyanı README'de.
- **Başarı ölçümü başka bir modele ait:** hareketin cümleye uyup uymadığını insanlar değil, NVIDIA'nın ayrı modeli puanlamış. Doğal duruş için kendi gözüne de ihtiyacın var.
- **İnsan dışı karakter için hazırlanmamış:** dört ayaklı hayvan, uzun kollu yaratık veya eksik eklem beklenmedik bükülme üretebilir.
- **Ana kod ayrı değişebilir:** kurulum Kimodo'nun GitHub sürümünü çekiyor. NVIDIA kodunu değiştirirse bugün çalışan komut ileride bozulabilir.
- **İngilizce dışı istem ölçülmemiş:** Türkçe cümle vermek mümkün görünse de paylaşılan sonuçlar İngilizce tariflere ait.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **422** · Fork: **43** · Açık issue/PR: **0** · Son commit: [2026-12-18](https://github.com/ubaada/kimodo-qwen-adapter/commit/9d78389a1478e1e622adf80adf9448e449cb5973) · Son sürüm: yok · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/ubaada/kimodo-qwen-adapter)
- Değerlendirme (2026-12-30): **durgun** — 18 Aralık 2026'da açıldı, aynı gün son kez değişti. Belgeler incelendi, hareket üretilmedi.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Hazır demodan aynı hareketi seç, sonra kendi karakterinde kısa el sallama üret.
- **Senaryo:** Kontrol → **Nasıl kullanılır:** Ayakların kaydığını, ellerin gövdeye girdiğini ve başlangıç/bitiş uyumunu izle.
- **Senaryo:** Çeşitler → **Nasıl kullanılır:** Aynı istemi birkaç tohumla dene, metin kodlayıcısını yalnız bellek yüzünden suçlama.
- **Senaryo:** Karakter hazırlığı → **Nasıl kullanılır:** GLB'de tek insan iskeleti, düzgün eklem adları ve T veya A duruşu olduğunu kontrol et. İskelet yoksa önce ayrı bir araçla ekle.
- **Senaryo:** İstem yazmak → **Nasıl kullanılır:** Bir cümlede tek hareket iste: "A person waves with the right hand." Yürüme, dönme ve oturmayı ayrı klipler yapıp sonra oyun motorunda birleştir.
- **Senaryo:** Bellek seçimi → **Nasıl kullanılır:** 8 GB kartta önce bf16'yı dene, sığmazsa q4'e geç. İkisini aynı tohumla üretip omuz, diz ve ayak farkını yan yana izle.
- **Senaryo:** Ayak düzeltme → **Nasıl kullanılır:** Zemine değen karelerde ayağın kaydığını Blender'da ölç. Kısa düzeltme yetmiyorsa yeni tohum üretmek, bozuk klibi saatlerce onarmaktan ucuzdur.
- **Senaryo:** Lisans dosyası → **Nasıl kullanılır:** Ticari kullanımdan önce adaptör, Qwen ve Kimodo ağırlıklarının lisansını ayrı satırlara yaz. README'deki Apache beyanı üç parçanın tamamını kapsamaz.
- **Senaryo:** Tekrarlanabilirlik → **Nasıl kullanılır:** Kimodo commit'ini, model sürümünü, istemi ve tohumu GLB'nin yanında sakla. Repo tek günlük olduğundan çalışan ortamını da dışa aktar.

## Alternatifler
- **Mixamo** — Hazır ve denenmiş hareket seçmek yetiyorsa.
- **mov2rig** — Videodaki gerçek hareketi karaktere aktaracaksan.
- **Kimodo ile Llama 3** — Bellek yeterliyse ve özgün ayarı istiyorsan.
- **HY-Motion** — Başka bir açık metinden harekete modeli karşılaştırmak istiyorsan.
- **Cascadeur** — Kısa hareketi elle, fizik yardımıyla düzeltmek istiyorsan.

## Karar özeti
- ✅ **Kullan:** NVIDIA kartında bellek az olduğu için Kimodo kullanamıyor ve kısa hareket denemesi yapıyorsan.
- ❌ **Kullanma:** Temiz ayak teması, uzun sahne, iskeletsiz model veya bakım garantisi gerekiyorsa.
