# disbar — macOS koruma göstergelerinin görünümünü yöneten menü çubuğu aracı

**Repo:** https://github.com/stuible/disbar · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
Disbar, macOS 27.3 ve sonrasında bir uygulama System & App Protection Override yetkisini kullanınca çıkan uyarıyı yönetir. Bu yetki eski sürümlerdeki Erişilebilirlik iznidir. Disbar uyarıyı tamamen gizleyebilir, küçük menü çubuğu simgesine indirebilir veya Apple'ın Canlı Etkinliğini bırakabilir. Uygulamaların yetkisini değiştirmez; yalnız sana gösterilen işareti değiştirir.

Bu araç uygulamalara yeni yetki vermez ve verilen yetkiyi geri almaz. macOS'un "bu uygulama şu an geniş koruma yetkisi kullanıyor" göstergesini değiştirir. Bu ayrım önemlidir: simge yok olduktan sonra pencere yöneticisinin yetkisi aynı kalır, yalnız gözüne daha az çarpar.

Üç görünüm vardır. Hiçbir şey göstermeyebilir, küçük menü simgesi bırakabilir veya canlı etkinliği sürdürebilirsin. "Untrusted Apps" seçeneği, tanıdığın araçları sakin tutup yeni ve güvenmediğin uygulamaları görünür bırakmayı amaçlar.

Disbar'ı bir temizlik aracı olarak düşünmek hatalı olur. Rahatsız eden ekran işareti azalır, ama bilgisayarın hangi uygulamaya güvendiği değişmez. Kararın değeri, işareti gizledikten sonra yetkileri ayrıca gözden geçirmene bağlıdır.

## Kullanım alanları
- Pencere düzenleyici gibi güvendiğin araçların sürekli uyarısını azaltmak.
- Büyük Canlı Etkinlik yerine küçük simge kullanmak.
- Uyarıyı yalnız güvenmediğin uygulamalar için göstermek.
- Son dönemde bu yetkiyi kullanan uygulamaları görmek.
- Sunum sırasında sürekli açılan pencere düzenleyici işaretini sadeleştirmek.
- Hangi uygulamanın geniş yetkiyi son zamanda kullandığını gözden geçirmek.
- Kişisel Mac'te uyarı kapalıyken yine de geri dönüş yolu tutmak.

## Avantajlar
- **Uygulama bazında seçim:** güvenilenler sessiz kalırken diğerleri görünür olabilir.
- **Durumu söyler:** simgenin gerçekten gizlendiğini doğrulayamazsa uyarır.
- **Dar dosya erişimi:** Tam Disk Erişimi istemez, iki ayar dosyasını kullanır.
- **Geri alınabilir:** dahili kaldırıcı önceki ayarları geri yükler; kod MIT lisanslı.
- **Görünürlük durumunu saklamıyor:** ekran üzerinden doğrulayamadığında "tamam" demek yerine soru işareti gösterebiliyor.
- **Uykudan dönüş de düşünülmüş:** macOS simgeyi yeniden getirirse uygulama giriş, uyanma ve menü yenilemesini izlemeye çalışıyor.
- **Eski ayarı hatırlıyor:** menüdeki kaldırıcı, başta saklanan görünüm bilgisini geri vermeyi hedefliyor. Dosyayı çöpe atmakla aynı değil.
- **Tek satırlık ağ sınırı:** belgede ayarların bilgisayardan çıkmadığı yazıyor. Yine de güncel uygulamayı resmî kaynaktan indirdiğini doğrulamalısın.
- **İzinleri iki parçaya ayırıyor:** simge ayar dosyasını değiştirmek için dar erişim istenirken, simgenin gerçekten kalktığını görmek için daha geniş izin öneriliyor. Neden iki adım bulunduğu belgede açıklanıyor.

## Dezavantajlar
- **Güvenlik işaretini gizler:** kötü niyetli bir uygulamanın geniş yetki kullandığını geç fark edebilirsin.
- **Otomatik güven risklidir:** yeni uygulamaları kendiliğinden güvenilir sayma seçeneği var.
- **Disbar'ın kendisi yetki ister:** simgeyi kesin doğrulamak için aynı geniş izni vermen öneriliyor.
- **Yalnız Apple silicon ve macOS 27.3+;** Apple güncellemesi yöntemi bozabilir.
- **Mikrofon ve ekran kaydı işaretlerini yönetmez;** bunlar için istekler açık.
- **Uyarı kör noktası oluşturur:** yeni ve zararsız görünen uygulama geniş yetkiye geçince gözünden kaçabilir. İşaret rahatsız etse de bazı durumlarda erken uyarı değeri vardır.
- **Güvenilen liste zamanla eskir:** eskiden seçtiğin uygulama satılabilir, güncellenebilir veya artık kullanılmayabilir. İşareti gizlemek bu değişimi incelemenin yerini tutmaz.
- **Gelecek macOS sürümü kırabilir:** aracın kullandığı iki dahili ayar ve günlük kaydı Apple için kalıcı arayüz sözü değildir.
- **Diğer canlı uyarılar kapsam dışında:** mikrofon ve ekran kaydı gibi göstergeleri de saklamasını isteyen kayıtlar var. Aynı düzen onlara uygulanmıyor; menüde kalan işareti Disbar hatası sanmamalısın.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **770** · Fork: **24** · Açık issue/PR: **3** · Son commit: [2026-12-29](https://github.com/stuible/disbar/commit/e47ed4cf269e6ebd99f62ef37fa2b36ace025d10) · Son sürüm: [v1.7.3](https://github.com/stuible/disbar/releases/tag/v1.7.3) (2026-12-29) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/stuible/disbar)
- Değerlendirme (2026-12-30): **aktif** — 15 Aralık 2026'da açıldı, 1.7.3 yayımlandı. Belgeler ve kayıtlar incelendi, Mac ayarları değiştirilmedi.

## Best practices
- **Senaryo:** Güvenli ayar → **Nasıl kullanılır:** Tam gizlemek yerine "Untrusted Apps" ile simgeyi açık bırak ve otomatik güveni kapat.
- **Senaryo:** Yetki kontrolü → **Nasıl kullanılır:** Ayda bir Sistem Ayarları'nda bu izne sahip uygulamalara bak, kullanmadıklarını kaldır.
- **Senaryo:** Kaldırmak → **Nasıl kullanılır:** Uygulamayı çöpe sürüklemek yerine menüdeki kaldırıcıyı kullan ki eski ayarlar dönsün.
- **Senaryo:** İlk seçim → **Nasıl kullanılır:** "Untrusted Apps" kipinde başla ve "yeni uygulamaları kendiliğinden güven" ayarını kapat. Önce güvenilen iki uygulamayı ekleyip hangi gösterge değişti bak.
- **Senaryo:** Yetki denetimi → **Nasıl kullanılır:** Ayın bir gününü seç. Sistem Ayarları'nda System & App Protection Override listesini aç, artık kullanmadığın uygulamanın iznini gerçekten kaldır.
- **Senaryo:** Şüpheli durum → **Nasıl kullanılır:** Bilinmeyen araç yetki isterse uyarıyı tekrar aç. Disbar'da "trusted" yapıp soruyu kapatmak yerine yayıncı ve izin nedenini araştır.
- **Senaryo:** Güncelleme sonrası → **Nasıl kullanılır:** Mac'i uyandır, yeniden başlat ve menü görünümünü kontrol et. Eski yöntemin çalıştığını varsaymadan önce Disbar durum satırını oku.
- **Senaryo:** Şirket bilgisayarı → **Nasıl kullanılır:** Kişisel tercih diye işareti gizleme. Yönetim ekibi yetki uyarılarını güvenlik kaydı olarak kullanıyor olabilir; yazılı izin almadan kurma.
- **Senaryo:** Güvenilmez uygulama testi → **Nasıl kullanılır:** Listeye eklemediğin ikinci bir aracı çalıştırıp uyarısının gerçekten geldiğini gör. Yalnız tanıdığın pencere düzenleyicide deneme yapmak, "sadece bilinmeyenlerde göster" ayarının çalıştığını kanıtlamaz.
- **Senaryo:** Geri dönüş → **Nasıl kullanılır:** Kaldırmadan önce hangi göstergeyi seçtiğini yaz. Menüdeki kaldırıcıdan sonra Sistem Ayarları'nda erişimi kapat ve eski işaretin geri geldiğini kontrol et.

## Alternatifler
- **macOS varsayılanı** — Her kullanımı açıkça görmek önceliğinse.
- **İzni kaldırmak** — Uyarıyı çıkaran uygulamaya artık ihtiyacın yoksa.
- **Ice** — Sorun güvenlik işareti değil, genel menü çubuğu kalabalığıysa.
- **Hidden Bar** — Göstergeyi yok etmek değil, bütün menü simgelerinin sırasını düzenlemek istiyorsan.
- **Bartender** — Uygulama yetkisine karışmadan menü çubuğu simgelerini düzenlemek için ücretli araç arıyorsan.

## Karar özeti
- ✅ **Kullan:** Kişisel Mac'inde güvendiğin araçların tekrarlanan uyarısını azaltıp diğerlerini görünür tutacaksan.
- ❌ **Kullanma:** Şirket yönetimindeki Mac kullanıyorsan veya güvenlik göstergelerinden hiçbirini kaçırmak istemiyorsan.
