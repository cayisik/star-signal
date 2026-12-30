# tachyon — Photon API uyumlu Rust adres arama motoru

**Repo:** https://github.com/marselnenaj/tachyon · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Tachyon, yazılan adresi haritadaki konuma, konumu da adrese çeviren bir arama sunucusudur. Yazarken öneri verir; eksik aksan ve küçük yazım hatalarını anlayabilir. Seçtiğin ülkelerin hazır veri dosyalarını indirip tek Rust programıyla sunarsın. Photon API'siyle uyumlu olduğu için bazı uygulamalarda yalnız sunucu adresini değiştirmek yeterli olabilir.

Adres aramada iki ayrı iş vardır. İleri arama "Atatürk Caddesi 12" yazısını haritadaki noktaya çevirir; ters arama noktadan adrese gider. Tachyon her ülkeyi okunmaya hazır tek dosya olarak indirir ve bu dosyayı belleğin tamamına yüklemeden açar. Bu yüzden ayrı bir arama veritabanı işletmeden küçük sunucuda çalışabilir.

Veri OpenStreetMap kökenlidir. Altı Avrupa ülkesinde resmî adres kayıtları da eklenmiştir; Türkiye bunların arasında değildir. Bu, Türkiye'de çalışmayacağı anlamına gelmez, ancak kapı numarası başarısının haritaya gönüllülerin girdiği bilgiye bağlı kalacağını gösterir.

## Kullanım alanları
- Teslimat formunda adres önerisi göstermek.
- Haritaya bırakılan noktanın adresini bulmak.
- Dış adres servisine gönderilen istekleri azaltmak.
- Kendi CSV adres listeni aranabilir yapmak.
- Emlak ilanında konumdan mahalle ve sokak adını doldurmak.
- Saha ekibinin CSV adres listesini topluca koordinata çevirmek.
- İnterneti kısıtlı ağda yalnız gereken ülkeyle adres araması sunmak.

## Avantajlar
- **Basit altyapı:** Java, OpenSearch veya ayrı veritabanı istemez.
- **Düşük bellek hedefi:** proje bütün dünya verisini 2 GB sınırında çalıştırdığını bildiriyor.
- **Hazır ülke paketleri:** haftalık yenileniyor ve indirme doğrulanıyor.
- **Karşılaştırma açık:** yöntem ve ham tablolar belgelerde; lisans MIT.
- **Yalnız gereken ülke indirilir:** `TACHYON_SHARDS="at de ch"` gibi kısa kodlarla başlarsın. Bütün dünyayı saklamak zorunda kalmadan disk alanını küçük tutabilirsin.
- **Yeniden başlatma hafif:** değişmemiş dosyalar tekrar inmez; indirilen parçanın SHA-256 özeti denetlenir. Haftalık güncelleme betiği yazmak kolaylaşır.
- **Beş motor karşılaştırılmış:** Photon yanında Nominatim, Pelias ve Typesense de ölçülmüş. 20 binden fazla sorunun ayar sırasında saklı tutulduğu belirtiliyor.
- **Sonuç standart biçimde:** GeoJSON döndüğü için Leaflet ve MapLibre gibi harita araçlarında ayrıca dönüştürücü yazman gerekmeyebilir.

## Dezavantajlar
- **Yanlış ev dönebilir:** ABD'de numaralı sokaklar farklı bir sokağın adresiyle eşleşebiliyor ([#75](https://github.com/marselnenaj/tachyon/issues/75)).
- **Türkiye başarısını kendin ölçmelisin:** README resmî ek adres kaydı verilen ülkeler arasında Türkiye'yi saymıyor.
- **Anlık veri değil:** yeni sokaklar haftalık pakette hemen görünmez.
- **Kaynak veri eksikse sonuç eksiktir;** hızlı sunucu yanlış kapı numarasını düzeltmez.
- **Hız ve doğruluk sayıları geliştiricinin:** kendi arama biçiminle ayrıca sınanmalı.
- **Bölgesel açıklar art arda çıkıyor:** Asya, Afrika, Amerika ve Okyanusya adresleri için ayrı düzeltme PR'ları açık. Avrupa dışı kullanımda kendi örneklerin olmadan karar verme.
- **Toplu işte satır kayabilir:** tırnaksız hücrede tırnak işareti geçerse satırların birbirine karışması PR #95'te düzeltiliyor. Bu tür CSV'yi önce temizle.
- **Yakındaki işletme ile adres karışabilir:** ters aramada kafe adının mı, bina adresinin mi önce gelmesi gerektiği hâlâ tartışılıyor (#90).
- **Tek dosya yazılamaz:** kullanıcının bildirdiği yeni kapıyı o anda ekleyemezsin; kaynağı güncelleyip dosyayı yeniden kurmak gerekir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **471** · Fork: **46** · Açık issue/PR: **9** · Son commit: [2026-12-28](https://github.com/marselnenaj/tachyon/commit/8c748cbcd9f5f9f60941b860e60aa7f66d775d61) · Son sürüm: [v0.2.20](https://github.com/marselnenaj/tachyon/releases/tag/v0.2.20) (2026-12-28) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/marselnenaj/tachyon)
- Değerlendirme (2026-12-30): **aktif** — 9 Aralık 2026'da açıldı, 0.2.20'ye geldi. Bölgesel adres düzeltmeleri sürüyor. Belgeler ve kayıtlar incelendi, Türkiye verisi denenmedi.

## Best practices
- **Senaryo:** Türkiye pilotu → **Nasıl kullanılır:** Mahalle, sokak, apartman ve kapı numarası içeren en az 200 gerçek örnek hazırla; il bazında hata say.
- **Senaryo:** Photon'dan geçiş → **Nasıl kullanılır:** Aynı sorguları iki sunucuya gönder, ilk üç sonucu ve kapı numarasını karşılaştır.
- **Senaryo:** Teslimat → **Nasıl kullanılır:** Ev düzeyindeki eşleşmeyi kullanıcıya haritada onaylat.
- **Senaryo:** Veri yaşı → **Nasıl kullanılır:** İndirdiğin parçanın tarihini servis yanıtından veya kurulum kaydından takip et. Yeni taşınılan sitelerde bir haftadan eski veriyi hata nedeni olarak kontrol et.
- **Senaryo:** Türkçe yazım → **Nasıl kullanılır:** "Cad.", "Cd.", "Sok.", "Mah." ve aksansız yazılmış biçimleri aynı adresle dene. Yalnız düzgün yazılmış tam adreste başarı ölçme.
- **Senaryo:** Puanlama → **Nasıl kullanılır:** İl, sokak ve kapı düzeyini ayrı say. Sokak doğru ama numara yanlışsa bunu tam başarı değil, "elle onay" sonucu olarak kaydet.
- **Senaryo:** Güvenli yayın → **Nasıl kullanılır:** Sunucuyu yalnız yerel adreste aç, önüne istek sınırı ve HTTPS koyan bir vekil yerleştir. Kullanıcı adresleri kişisel veri sayılabilir; günlükte tam metin tutma.
- **Senaryo:** Yedek yol → **Nasıl kullanılır:** Sonuç boş veya güven düşükse formu engelleme. Kullanıcıya haritadan nokta seçme ve adresi elle yazma imkânı bırak.
- **Senaryo:** Kapasite → **Nasıl kullanılır:** README'deki istek sayısını satın alma kararına çevirmeden kendi makinede on dakika yazma sırasında öneri testi yap; bellek ve en yavaş yanıtı kaydet.

## Alternatifler
- **Photon** — Java/OpenSearch sorun değilse ve özgün API'yi istiyorsan.
- **Nominatim** — Daha yerleşik OpenStreetMap adres araması arıyorsan.
- **Google Maps API** — Ücretli ama yönetilen, geniş kapsamlı bir servis tercih ediyorsan.
- **Pelias** — Birden çok veri kaynağını kendi kurallarınla birleştirecek ekip varsa.
- **LocationIQ** — Kendi sunucunu yönetmeden Nominatim benzeri hazır servis istiyorsan.

## Karar özeti
- ✅ **Kullan:** Adres aramayı kendi sunucunda düşük kaynakla çalıştırıp sonuçları ülken için sınayabiliyorsan.
- ❌ **Kullanma:** İlk günden doğrulanmış Türkiye kapı numarası, anlık harita güncellemesi veya hizmet garantisi gerekiyorsa.
