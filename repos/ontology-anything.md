# ontology-anything — Belgelerden kaynağı izlenebilir bilgi grafikleri çıkarır

**Repo:** https://github.com/gogoymh/ontology-anything · **Dil:** Rust · **Lisans:** Apache-2.0

## Ne işe yarar?
Ontology Anything; belge, tablo, kod, görsel, ses ve videodan varlıkları ve aralarındaki ilişkileri çıkaran bir Rust servisidir. "Ayşe bu şirkette çalışıyor" gibi her bilgiyi sayfa, satır veya zaman bilgisiyle kaynağına bağlar. Yapılandırılmış dosyaları model kullanmadan okur, düz metin ve medyayı dil modeline gönderir. Sonuç Neo4j, JSON-LD, Mermaid ve başka biçimlere aktarılabilir.

## Kullanım alanları
- Belgelerden kişi, kurum ve proje ağı çıkarmak.
- Tablo, takvim ve sohbet kayıtlarını tek grafikte birleştirmek.
- RAG sistemine kaynağı belli bilgi vermek.
- Kod dosyalarındaki işlev çağrılarını haritalamak.
- Hazır şemaya göre veri toplamak.

## Avantajlar
- **Kaynak zorunlu:** modelin verdiği bilgi, alıntısı belgede bulunmazsa ayrı tutuluyor.
- **Çevrimdışı yol:** CSV, JSON, kod, takvim ve sohbet dosyaları anahtarsız işlenebiliyor.
- **Ölçümler açık:** 200 belgelik test ve model yanıtları repoda, sonuçlar yeniden hesaplanabiliyor.
- **Parçalar değişebilir:** girdi, yöntem, model ve çıktı ayrı seçiliyor.
- **Yerel model desteği** ve Apache 2.0 lisansı var.

## Dezavantajlar
- **İlişkiler zayıf halka:** İngilizce varlık puanı 0,889 iken ilişki puanı 0,620; birçok bağlantı kaçabilir veya yanlış kurulabilir.
- **Kaynaklı bilgi doğru bilgi değildir:** belgedeki yanlış cümle de kanıtıyla birlikte grafiğe girer.
- **Türkçe başarısı bilinmiyor:** README'nin ana tablosunda İngilizce ve Korece puanlar var.
- **Sunucu güvenliği tamamlanmamış:** yerel adrese bağlanma ve isteğe bağlı erişim anahtarı PR #2'de bekliyor.
- **Kalıcı veritabanı değildir:** grafiği sorgulamak için Neo4j gibi ayrı bir depo gerekir.
- **Video için ffmpeg,** gelişmiş metin için model ve bütçe gerekir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.976** · Fork: **220** · Açık issue/PR: **4** · Son commit: [2026-12-28](https://github.com/gogoymh/ontology-anything/commit/cebf3b5ef81552807b9db7a55de7bc97ef8e8197) · Son sürüm: [v0.2.0](https://github.com/gogoymh/ontology-anything/releases/tag/v0.2.0) (2026-12-28) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/gogoymh/ontology-anything)
- Değerlendirme (2026-12-30): **genç, orta tempoda** — 6 Aralık 2026'da açıldı, sürüm 0.2.0. Güvenlik iyileştirmesi bekliyor. Belgeler incelendi, çıkarım yapılmadı.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** `team.csv` örneğini `--offline` ile çalıştır ve çıkan şemayı elle kontrol et.
- **Senaryo:** Türkçe belge → **Nasıl kullanılır:** On sayfalık doğru cevaplı örnek hazırla; varlık ve ilişki hatasını ayrı say.
- **Senaryo:** Birleştirme → **Nasıl kullanılır:** Aynı adlı iki kişinin tek düğüm olup olmadığına bak, benzersiz kimlik alanı ekle.
- **Senaryo:** Sunucu → **Nasıl kullanılır:** PR #2 birleşene kadar yalnız yerel ağda, kimlik denetimi yapan bir ara sunucunun arkasında çalıştır.

## Alternatifler
- **OpenRefine** — Dağınık tabloyu insan kontrolüyle temizlemek istiyorsan.
- **Neo4j** — Hazır ilişkileri saklayıp sorgulayacaksan.
- **WeKnora** — Belgelerle soru-cevap için daha tam bir uygulama arıyorsan.

## Karar özeti
- ✅ **Kullan:** Farklı belgeleri ortak bir grafikte toplayıp her bilginin kaynağını görmek istiyorsan.
- ❌ **Kullanma:** İnsan kontrolü olmadan eksiksiz ilişki, doğrulanmış Türkçe başarı veya hazır bir bilgi portalı bekliyorsan.
