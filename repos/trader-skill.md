# trader-skill — halka açık verilerle yatırım araştırması ve işlem önerisi hazırlayan 11 Claude skill’i

**Repo:** https://github.com/Jakeschincariol/trader-skill · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Trader skill paketi, Claude için halka açık finansal verileri işleyen 11 ayrı beceri ve Python aracından oluşur. SEC dosyalarından yatırımcı portföyü ve şirket verilerini inceleme, haberleri ve Kongre üyelerinin beyanlarını izleme, bütçe/riske göre emir taslağı hazırlama gibi işler sunar. README’ye göre araçlar kendi başına emir vermez; broker entegrasyonu ve her bir emir için açık onay gerekir. Yatırım tavsiyesi değildir.

## Kullanım alanları
- SEC EDGAR’daki 13F bildirimlerinden geçmiş portföyleri incelemek
- Hisse senetleri için haber ve 8-K dosyalarını izlemek
- House PTR bildirimlerinden Kongre üyelerinin açıkladığı işlemleri takip etmek
- SEC XBRL verilerinden şirket finansallarını özetlemek ve kurallara göre tarama yapmak
- Bütçe, nakit tamponu ve pozisyon sınırlarına göre emir önerisi hesaplamak
- Risk, vergi lotları, fiyat uyarıları ve portföy dengelemesi için yardımcı araçlar kullanmak

## Avantajlar
- Halka açık veri kaynaklarına dayalı; temel Python araçları standart kütüphane kullanıyor
- İşlevleri ayrı skill’lere bölmüş; dosya tabanlı iş akışı ve örnekler sunuyor
- Risk kontrolü ve bütçe hesaplaması, broker adımından önce ayrı aşamalar
- Belgelenen varsayılanlar kâğıt işlem hesabı ve açık kullanıcı onayı yönünde
- Offline test paketi ve örnek veri fixture’ları var; MIT lisanslı

## Dezavantajlar
- İçerik ABD piyasalarına ve SEC/House Clerk gibi ABD kaynaklarına odaklı; diğer ülkeler için uygun kapsam sunmuyor
- 13F verileri çeyrek sonundan sonra 45 güne kadar gecikebilir ve kısa pozisyonları ya da nakdi göstermez; güncel portföy kopyası değildir
- Yahoo Finance chart uç noktası README’de gayriresmî olarak tanımlanıyor; değişebilir. Haber akışları ve kamu verilerinin kapsamı da sınırlı
- Broker emri akışı Claude Code/Claude, Alpaca MCP ve doğru izin ayarlarına bağlı; doküman tek başına işlemin güvenli veya hatasız olacağını garanti etmez
- Vergi, risk ve pozisyon büyüklüğü hesapları kişisel danışmanlık yerine geçmez; yanlış veya eski girdiler sonucu bozabilir
- Repo tek ilk sürüm commit’ine sahip; henüz yayımlanmış GitHub Release veya uzun dönem bakım geçmişi yok

## Repo sağlığı
- Son commit: 14 Ekim 2026 · Yıldız: 426 · Açık issue: 1 · Son sürüm: Yok
- Değerlendirme: **Yeni ve sınırlı geçmişe sahip** — repo 14 Ekim 2026’da oluşturulmuş, son commit de aynı gün. MIT ve testlerin belgelenmesi olumlu; sürdürülebilirlik ve saha güvenilirliği henüz zaman içinde kanıtlanmış değil. Veriler 23 Ekim 2026’da GitHub API’den alındı.

## Best practices
- **Senaryo:** Yatırımcı 13F’sini araştırma amacıyla inceleme → **Nasıl kullanılır:** Bildirim tarihini ve gecikmesini göster; ağırlıkları güncel öneri değil, geçmiş açıklama olarak değerlendir.
- **Senaryo:** Emir taslağı hazırlama → **Nasıl kullanılır:** Önce paper trading kullan; risk limitlerini, hesap bakiyesini ve üretilen tam emir detaylarını kendin doğrula.
- **Senaryo:** Broker bağlama → **Nasıl kullanılır:** İzinleri “her zaman izin ver” yerine işlem başına onayda tut; parola/anahtarları sohbete veya proje dosyalarına koyma.
- **Senaryo:** Şirket ya da fiyat verisiyle karar desteği → **Nasıl kullanılır:** Kritik veriyi broker veya birincil kaynakla karşılaştır; eksik/gecikmiş veri durumunda işlem yapma.

## Alternatifler
- SEC EDGAR/XBRL ve House Clerk kaynaklarını doğrudan incelemek — veriyi beceri paketi olmadan, birincil kaynak üzerinden doğrulamak istediğinde.
- Broker’ın kendi araştırma ve paper-trading araçları — aracı kurum içinde desteklenen veri ve emir simülasyonu gerektiğinde.
- Portfolio Visualizer veya benzeri portföy analiz araçları — geçmiş portföy/varlık dağılımı analizi için; yine kişisel yatırım tavsiyesi değildir.

## Karar özeti
- ✅ **Kullan:** ABD piyasalarına ilişkin kamuya açık verileri düzenlemek ve emir öncesi araştırma/hesaplama taslağı hazırlamak için; sonuçları doğrulayarak ve paper trading ile başla.
- ❌ **Kullanma:** Otomatik kâr, güncel içeriden bilgi, eksiksiz portföy görünümü veya kişiye özel finansal/tax tavsiyesi bekliyorsan.
