# ontology-anything — Belgelerden kaynağı izlenebilir bilgi grafikleri çıkarır

**Repo:** https://github.com/gogoymh/ontology-anything · **Dil:** Rust · **Lisans:** Apache-2.0

## Ne işe yarar?
Ontology Anything; belge, tablo, kod, görsel, ses ve videodan varlıkları ve aralarındaki ilişkileri çıkaran bir Rust servisidir. "Ayşe bu şirkette çalışıyor" gibi her bilgiyi sayfa, satır veya zaman bilgisiyle kaynağına bağlar. Yapılandırılmış dosyaları model kullanmadan okur, düz metin ve medyayı dil modeline gönderir. Sonuç Neo4j, JSON-LD, Mermaid ve başka biçimlere aktarılabilir.

Bir bilgi grafiğinde noktalar kişi, ürün veya olay gibi varlıkları, çizgiler de bunların ilişkisini gösterir. Bu araç üç kararı ayrı tutar: hangi dosyayı okuyacağın, ilişkiyi hangi yöntemle çıkaracağın ve sonucu hangi biçimde saklayacağın. Böylece aynı belgeyi önce ucuz, sonra daha güçlü modelle çalıştırıp karşılaştırabilirsin.

Resmî takvim, kişi kartı ve sohbet dosyası örneği model çağırmadan ilişki çıkarıyor. Taranmış sayfa, ses veya serbest metin için model gerekebilir; "çevrimdışı" seçeneğini bütün dosyalar için aynı yetenek sanmamalısın.

## Kullanım alanları
- Belgelerden kişi, kurum ve proje ağı çıkarmak.
- Tablo, takvim ve sohbet kayıtlarını tek grafikte birleştirmek.
- RAG sistemine kaynağı belli bilgi vermek.
- Kod dosyalarındaki işlev çağrılarını haritalamak.
- Hazır şemaya göre veri toplamak.
- Açık veri dosyaları arasındaki ortak kurum ve kişileri bulmak.
- Bir araştırma sonucunun hangi satırdan geldiğini izleyebilen küçük arşiv kurmak.
- Eski ve yeni sözleşme metninde hangi sorumlulukların eklendiğini ilişki olarak karşılaştırmak.

## Avantajlar
- **Kaynak zorunlu:** modelin verdiği bilgi, alıntısı belgede bulunmazsa ayrı tutuluyor.
- **Çevrimdışı yol:** CSV, JSON, kod, takvim ve sohbet dosyaları anahtarsız işlenebiliyor.
- **Ölçümler açık:** 200 belgelik test ve model yanıtları repoda, sonuçlar yeniden hesaplanabiliyor.
- **Parçalar değişebilir:** girdi, yöntem, model ve çıktı ayrı seçiliyor.
- **Yerel model desteği** ve Apache 2.0 lisansı var.
- **Sayfa ve satır kanıtı sonuçla taşınıyor:** görselde güzel görünen grafik yerine, tıklanan bağlantının nerede geçtiğini geri bulabiliyorsun.
- **Başka projelere bağımlı değil:** üç parçalı ailenin ilk aracı olarak tek başına çalışıyor; diğer iki deneysel projeyi kurma zorunluluğu yok.
- **Sınav verisi tekrar kullanılabiliyor:** kaydedilmiş model yanıtlarıyla puan hesaplarını anahtar almadan yeniden çalıştırabiliyorsun.
- **Dosya türü yalnız uzantıdan seçilmiyor:** okuyucu içeriğe de baktığı için yanlış adlandırılmış belgeyi fark etmeye yardımcı oluyor.
- **Çıktının kullanım amacı ayrılıyor:** insan gözden geçirecekse Mermaid, veritabanına gidecekse Neo4j, bağlam paylaşılacaksa JSON-LD seçilebiliyor. Aynı çıkarımı farklı ekiplere yeniden yazmak gerekmiyor.

## Dezavantajlar
- **İlişkiler zayıf halka:** İngilizce varlık puanı 0,889 iken ilişki puanı 0,620; birçok bağlantı kaçabilir veya yanlış kurulabilir.
- **Kaynaklı bilgi doğru bilgi değildir:** belgedeki yanlış cümle de kanıtıyla birlikte grafiğe girer.
- **Türkçe başarısı bilinmiyor:** README'nin ana tablosunda İngilizce ve Korece puanlar var.
- **Sunucu güvenliği tamamlanmamış:** yerel adrese bağlanma ve isteğe bağlı erişim anahtarı PR #2'de bekliyor.
- **Kalıcı veritabanı değildir:** grafiği sorgulamak için Neo4j gibi ayrı bir depo gerekir.
- **Video için ffmpeg,** gelişmiş metin için model ve bütçe gerekir.
- **0 yanlış bilgi iddiası dar okunmalı:** 2.757 sonucun kaynakta bulunması, yorumun ve ilişki türünün hepsinin doğru olduğu anlamına gelmez.
- **İnsan ve kurum adları birleştirilmeli:** aynı isimli iki kişi, kısaltma veya eski unvan graf içinde tek noktaya dönüşebilir.
- **Ses ve videoda gizlilik ayrı risktir:** uzak model kullanırsan kaydın içeriği sağlayıcıya gidebilir; belge klasörünü sorgusuz verme.
- **Uzun belge parçalara bölününce bağlam kaybolabilir:** varlık birinci sayfada, ilişki otuzuncu sayfada geçiyorsa modelin eksik bağlantı kurma ihtimali artar; yalnız genel puana güvenme.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.976** · Fork: **220** · Açık issue/PR: **4** · Son commit: [2026-12-28](https://github.com/gogoymh/ontology-anything/commit/cebf3b5ef81552807b9db7a55de7bc97ef8e8197) · Son sürüm: [v0.2.0](https://github.com/gogoymh/ontology-anything/releases/tag/v0.2.0) (2026-12-28) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/gogoymh/ontology-anything)
- Değerlendirme (2026-12-30): **genç, orta tempoda** — 6 Aralık 2026'da açıldı, sürüm 0.2.0. Güvenlik iyileştirmesi bekliyor. Belgeler incelendi, çıkarım yapılmadı.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** `team.csv` örneğini `--offline` ile çalıştır ve çıkan şemayı elle kontrol et.
- **Senaryo:** Türkçe belge → **Nasıl kullanılır:** On sayfalık doğru cevaplı örnek hazırla; varlık ve ilişki hatasını ayrı say.
- **Senaryo:** Birleştirme → **Nasıl kullanılır:** Aynı adlı iki kişinin tek düğüm olup olmadığına bak, benzersiz kimlik alanı ekle.
- **Senaryo:** Sunucu → **Nasıl kullanılır:** PR #2 birleşene kadar yalnız yerel ağda, kimlik denetimi yapan bir ara sunucunun arkasında çalıştır.
- **Senaryo:** Şema seçimi → **Nasıl kullanılır:** İlk denemede on varlık türü oluşturma. Kişi, kurum ve olayla başla; her birine hangi benzersiz kimliğin geleceğini yaz.
- **Senaryo:** Kalite kontrolü → **Nasıl kullanılır:** Rastgele 30 varlık ve 30 ilişkiyi ayrı incele. Yalnız kaynak cümle var mı diye değil, ilişkinin yönü ve tarihi doğru mu diye bak.
- **Senaryo:** Yeni belge → **Nasıl kullanılır:** Eski grafiğin üstüne yazma. Aynı bilgiyi eski ve yeni sürümle ayrı tut, sonra kaldırılan ilişkileri rapor et.
- **Senaryo:** Kişisel veri → **Nasıl kullanılır:** Dosyayı modele göndermeden önce telefon, kimlik numarası ve özel adres gerekip gerekmediğini kontrol et. Gereksiz alanı grafikte saklamak daha sonra temizlemeyi zorlaştırır.
- **Senaryo:** Arama deneyi → **Nasıl kullanılır:** Aynı on soruyu düz belge aramasıyla ve graf ile sor. Yanıtın doğruluğu artmıyorsa sırf daha gelişmiş göründüğü için grafiği tutma.
- **Senaryo:** Bakım → **Nasıl kullanılır:** Yanlış bağlantıları düzeltmek için ayrı bir insan onay listesi oluştur; aynı belge yeniden işlendiğinde hangi elle düzeltmenin korunacağını önceden yaz.

## Alternatifler
- **OpenRefine** — Dağınık tabloyu insan kontrolüyle temizlemek istiyorsan.
- **Neo4j** — Hazır ilişkileri saklayıp sorgulayacaksan.
- **WeKnora** — Belgelerle soru-cevap için daha tam bir uygulama arıyorsan.
- **LlamaIndex** — Belgelerle konuşan uygulamayı Python'da kendin birleştireceksen.
- **Microsoft GraphRAG** — Çok belgeli soru-cevapta ilişki özetlerini de kullanmak istiyorsan.

## Karar özeti
- ✅ **Kullan:** Farklı belgeleri ortak bir grafikte toplayıp her bilginin kaynağını görmek istiyorsan.
- ❌ **Kullanma:** İnsan kontrolü olmadan eksiksiz ilişki, doğrulanmış Türkçe başarı veya hazır bir bilgi portalı bekliyorsan.
