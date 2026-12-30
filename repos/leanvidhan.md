# leanvidhan — Hindistan Anayasası’nın değişiklik geçmişini Lean ile inceleyen proje

**Repo:** https://github.com/Kuberwastaken/leanvidhan · **Dil:** Lean · **Lisans:** Apache-2.0

## Ne işe yarar?
Leanvidhan, Hindistan Anayasası'nın 1949 metnini ve 106 değişikliğini bilgisayarın izleyebileceği 710 düzenleme hâlinde sunar. Hangi kelimenin ne zaman eklendiğini veya kaldırıldığını görebilirsin. Lean 4, seçilen alıntıların kaynakla birebir uyuşmasını denetler. Site ayrıca kanunların birbirine atıflarını ve varsayımsal değişikliklerin etkisini inceletir.

Proje iki farklı iş yapar. İlki, 1949 metninden başlayıp her değişikliği sırasıyla uygulamaktır. Sonuç resmî baskıyla uyuşmazsa farkın yeri bulunur; örneğin bir satır sayfa sonunda kaybolmuş olabilir. İkincisi, bugünkü kanunların artık var olmayan eyalet, makam veya kanunlara yaptığı atıfları aramaktır. İlk iş metin karşılaştırmasıdır, ikincisinin önemi ise çoğu zaman hukukçunun yorumuna kalır.

Sitede varsayımsal kanun değişikliği de yazabilirsin. Araç, "bu madde kaldırılırsa hangi bağlantı boşta kalır?" sorusunu gösterir. Değişikliğin adil, anayasaya uygun veya uygulanabilir olduğuna karar vermez.

## Kullanım alanları
- Bir anayasa ifadesinin geçmişini izlemek.
- Eski madde veya kaldırılmış kanun atıflarını araştırmak.
- Hukuk metninde makineyle doğrulanabilen kısmı görmek.
- Eğitim için bir değişikliğin metin etkisini denemek.
- Gazeteci için hangi maddenin olağanüstü dönemde değiştiğini zaman üzerinde bulmak.
- Başka bir ülkenin metin geçmişini kodlamak için veri düzenini örnek almak.
- Basılı kanunda düşen sözcük veya satırı kaynakla karşılaştırmak.

## Avantajlar
- **Değişiklik geri oynatılabilir:** yalnız bugünkü metin değil, ara tarihler de kurulabiliyor.
- **Alıntı denetimi:** metin farkı kaynakla karşılaştırılıyor.
- **Görsel geçmiş:** kelimelerin hangi değişiklikten geldiği renkle izleniyor.
- **Sınırlar bölümünün bulunması** ve Apache 2.0 kaynak lisansı.
- **Çıkan sayılar aranabiliyor:** 2.321 sorunlu yer, 23 maddede baskı farkı ve değişikliklerin sözcük sayısı yalnız başlıkta değil, ayrı bulgularla açıklanıyor.
- **Resmî sayfayla bağ var:** ispatlanan baskı bulgularında iki alıntının PDF sayfasıyla karşılaştırıldığı belirtiliyor.
- **Varsayım denemesi tarayıcıda:** Lean kurmadan bir metin değişikliğinin hangi atıfı etkilediğini görebiliyorsun.
- **Eski metin silinmiyor:** kaldırılmış sözcükler de tarihsel güç sayımına katılıyor. Yalnız bugünkü anayasaya bakan karşılaştırmadan farklı bir yol sunuyor.

## Dezavantajlar
- **Lean hukuki yorumu kanıtlamaz:** metin eşleşmesi doğru olsa da kuralın anlamı insan yorumudur.
- **Uzman incelemesi yok:** README hukukçu ve hakem denetimi yapılmadığını belirtiyor.
- **Bazı bulgular itirazda:** 168. madde kaydının "kanıtlandı" etiketi düzeltme bekliyor (#10); eksik hükümler ve güncelliğini yitiren sonuçlar bildirilmiş (#11).
- **Merkezî kanun derlemesi 2023'te bitiyor;** güncel hukuk kaynağı olarak kullanma.
- **Hindistan'a özgü;** başka ülkenin anayasasını doğrudan incelemez.
- **Yetki sayısı güç demek değildir:** 39 maddeden 109 maddeye çıkmak, kurumun gerçekte üç kat güçlü olduğunu kanıtlamaz. Bazı kurallar çok daha önemli olabilir.
- **Kapsam zamanla ayrılır:** anayasa metni ile merkezî kanun derlemesinin son tarihleri aynı değil. Güncel iki kaynağı eşitmiş gibi birleştirme.
- **Uzman olmayanlar için etiket yanıltıcı olabilir:** "proved" sözcüğü yalnız metin eşleşmesi için doğruyken okuyucu hukuki kesinlik anlayabilir.
- **Bazı üye teklifleri okunamamış:** indirilen 272 tasarının 206'sı uygun ve okunur bulunmuş; eksik belgeler sonucu tek yöne çekebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **253** · Fork: **42** · Açık issue/PR: **7** · Son commit: [2026-12-14](https://github.com/Kuberwastaken/leanvidhan/commit/d2c49c54e5cf050c0edb88f1b5d9706bd50c44b0) · Son sürüm: yok · Son push: 2026-12-14 · Arşiv: hayır · [GitHub](https://github.com/Kuberwastaken/leanvidhan)
- Değerlendirme (2026-12-30): **durgun araştırma** — 8 Aralık 2026'da açıldı, son değişiklik 14 Aralık. Belgeler ve düzeltme kayıtları incelendi, hukuki sonuçlar doğrulanmadı.

## Best practices
- **Senaryo:** Atıf bulmak → **Nasıl kullanılır:** Sitedeki sonucu resmî metin ve değişiklik kanununda ayrı ayrı aç.
- **Senaryo:** Araştırma → **Nasıl kullanılır:** "Metin birebir kontrol edildi" ile "hukuki sonuç kanıtlandı" ifadelerini ayrı yaz.
- **Senaryo:** Kaynak göstermek → **Nasıl kullanılır:** Commit ve veri tarihini ekle, #10 ile #11'deki itirazları kontrol et.
- **Senaryo:** Haber kullanımı → **Nasıl kullanılır:** Bulduğun hatalı alıntı için resmî PDF sayfa numarasını ve değişiklik kanununu birlikte aç. Yalnız leanvidhan ekran görüntüsünü kaynak gösterme.
- **Senaryo:** Güncellik kontrolü → **Nasıl kullanılır:** Metnin karar tarihini baştan yaz. 2023 sonrası kanun için resmî kaynağa gitmeden "geçerli değil" deme.
- **Senaryo:** Etiketleri ayırmak → **Nasıl kullanılır:** Raporunda metin farkı, araştırmacı yorumu ve uzman görüşü için üç sütun kullan. #10'daki madde gibi tartışmalı işleri orta sütuna koy.
- **Senaryo:** Kendi ülken → **Nasıl kullanılır:** Önce tek kısa kanunun iki sürümünü modelle. Telif, resmî metin ve yürürlük tarihi düzenini çözmeden bütün anayasaya başlama.
- **Senaryo:** Öğretim → **Nasıl kullanılır:** Öğrencilere bir maddeyi elle değiştirip sonucu tahmin ettir. Sonra araçta kopan atıfları göster ve toplumsal etkisini ayrıca tartış.
- **Senaryo:** Yeniden üretme → **Nasıl kullanılır:** Veri commit'i ile Lean sürümünü sabitle. Beklenen 710 düzenleme ve PDF özetleri eşleşmeden sonraki sayıları aktarma.

## Alternatifler
- **India Code** — Güncel resmî kanun metnini arayacaksan.
- **Git** — Kendi iki belgenin kelime farkını görmek yetiyorsa.
- **Hukuk uzmanı** — Bir hak, dava veya yükümlülük hakkında karar vereceksen.
- **Akoma Ntoso** — Kanun metinlerini standart ve makine tarafından okunur XML yapısında saklayacaksan.
- **Catala** — Vergi veya yardım gibi hesap içeren hukuk kuralını programlamak istiyorsan.

## Karar özeti
- ✅ **Kullan:** Hindistan Anayasası'nın metin geçmişini ve biçimsel denetim yöntemini araştırıyorsan.
- ❌ **Kullanma:** Bağlayıcı hukuki görüş, tamamen güncel kanun veya başka ülke hukuku gerekiyorsa.
