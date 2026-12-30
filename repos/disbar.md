# disbar — macOS koruma göstergelerinin görünümünü yöneten menü çubuğu aracı

**Repo:** https://github.com/stuible/disbar · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
Disbar, macOS 27.3 ve sonrasında bir uygulama System & App Protection Override yetkisini kullanınca çıkan uyarıyı yönetir. Bu yetki eski sürümlerdeki Erişilebilirlik iznidir. Disbar uyarıyı tamamen gizleyebilir, küçük menü çubuğu simgesine indirebilir veya Apple'ın Canlı Etkinliğini bırakabilir. Uygulamaların yetkisini değiştirmez; yalnız sana gösterilen işareti değiştirir.

## Kullanım alanları
- Pencere düzenleyici gibi güvendiğin araçların sürekli uyarısını azaltmak.
- Büyük Canlı Etkinlik yerine küçük simge kullanmak.
- Uyarıyı yalnız güvenmediğin uygulamalar için göstermek.
- Son dönemde bu yetkiyi kullanan uygulamaları görmek.

## Avantajlar
- **Uygulama bazında seçim:** güvenilenler sessiz kalırken diğerleri görünür olabilir.
- **Durumu söyler:** simgenin gerçekten gizlendiğini doğrulayamazsa uyarır.
- **Dar dosya erişimi:** Tam Disk Erişimi istemez, iki ayar dosyasını kullanır.
- **Geri alınabilir:** dahili kaldırıcı önceki ayarları geri yükler; kod MIT lisanslı.

## Dezavantajlar
- **Güvenlik işaretini gizler:** kötü niyetli bir uygulamanın geniş yetki kullandığını geç fark edebilirsin.
- **Otomatik güven risklidir:** yeni uygulamaları kendiliğinden güvenilir sayma seçeneği var.
- **Disbar'ın kendisi yetki ister:** simgeyi kesin doğrulamak için aynı geniş izni vermen öneriliyor.
- **Yalnız Apple silicon ve macOS 27.3+;** Apple güncellemesi yöntemi bozabilir.
- **Mikrofon ve ekran kaydı işaretlerini yönetmez;** bunlar için istekler açık.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **770** · Fork: **24** · Açık issue/PR: **3** · Son commit: [2026-12-29](https://github.com/stuible/disbar/commit/e47ed4cf269e6ebd99f62ef37fa2b36ace025d10) · Son sürüm: [v1.7.3](https://github.com/stuible/disbar/releases/tag/v1.7.3) (2026-12-29) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/stuible/disbar)
- Değerlendirme (2026-12-30): **aktif** — 15 Aralık 2026'da açıldı, 1.7.3 yayımlandı. Belgeler ve kayıtlar incelendi, Mac ayarları değiştirilmedi.

## Best practices
- **Senaryo:** Güvenli ayar → **Nasıl kullanılır:** Tam gizlemek yerine "Untrusted Apps" ile simgeyi açık bırak ve otomatik güveni kapat.
- **Senaryo:** Yetki kontrolü → **Nasıl kullanılır:** Ayda bir Sistem Ayarları'nda bu izne sahip uygulamalara bak, kullanmadıklarını kaldır.
- **Senaryo:** Kaldırmak → **Nasıl kullanılır:** Uygulamayı çöpe sürüklemek yerine menüdeki kaldırıcıyı kullan ki eski ayarlar dönsün.

## Alternatifler
- **macOS varsayılanı** — Her kullanımı açıkça görmek önceliğinse.
- **İzni kaldırmak** — Uyarıyı çıkaran uygulamaya artık ihtiyacın yoksa.
- **Ice** — Sorun güvenlik işareti değil, genel menü çubuğu kalabalığıysa.

## Karar özeti
- ✅ **Kullan:** Kişisel Mac'inde güvendiğin araçların tekrarlanan uyarısını azaltıp diğerlerini görünür tutacaksan.
- ❌ **Kullanma:** Şirket yönetimindeki Mac kullanıyorsan veya güvenlik göstergelerinden hiçbirini kaçırmak istemiyorsan.
