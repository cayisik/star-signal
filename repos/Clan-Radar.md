# Clan-Radar — Home Assistant üzerinde aile içi konum paylaşımı

**Repo:** https://github.com/hurrell87/Clan-Radar · **Dil:** Python · **Lisans:** AGPL-3.0

## Ne işe yarar?
Clan Radar, ailenin konumunu kendi Home Assistant sunucusunda gösteren özel bir harita eklentisidir. iPhone ve Android telefonlar OwnTracks uygulamasıyla konum gönderir. Kim nerede, eve ne zaman vardı, hangi yoldan gitti ve telefonu çevrimiçi mi görebilirsin. İstenirse yer bildirimi ve ani duruş sonrası "iyi misin?" sorusu kullanılır.

Telefondaki OwnTracks uygulaması konumu şifreleyip Home Assistant'a yollar. Clan Radar bu kaydı harita, yolculuk ve bildirime dönüştürür. Bir telefon sustuğunda yalnız eski noktayı göstermez; son pil bilgisine bakıp sinyalin mi yoksa pilin mi bittiğini tahmin eder. Bu yine bir tahmindir, kişinin güvenli olduğunu kanıtlamaz.

Her oturum için kimin görüneceği seçilebilir. Çocuk hesabı izlenebilir ama ayarları değiştiremez veya anne babanın güvenlik uyarısını alamaz. Ailede yaşı büyüyen çocuk için bu kuralların bir defa kurulup yıllarca aynı kalmaması, düzenli konuşulması daha sağlıklıdır.

## Kullanım alanları
- Eve varış bildirimi almak.
- Birlikte yapılan yolculuğu geçmişte görmek.
- Telefonun kapandığı veya sinyal kaybettiği anı ayırmak.
- Farklı telefon markalarını aynı aile haritasında toplamak.
- Okul gezisinde ortak buluşma noktasına varışı görmek.
- Ayrı yaşayan aile bireyleri için farklı "ev" adresi tanımlamak.
- Dağ yolunda sinyalsiz kalan bölümü dönüşte haritada tamamlamak.

## Avantajlar
- **Ana kayıt evde:** ayrı Clan Radar hesabı gerekmiyor.
- **OwnTracks şifrelemesi** ve kişi bazında bölge bildirimi var.
- **Sinyal boşluğu saklanıyor:** telefon bağlanınca eksik yolu sonradan gönderebiliyor.
- **iPhone ve Android** aynı haritada; kaynak AGPL-3.0.
- **Dur-kalk trafik düşünülmüş:** araç kısa süre durunca hemen yürüyor veya vardı sanılmıyor; "sürüyor" durumu korunmaya çalışılıyor.
- **Eve süre yoldan hesaplanıyor:** kuş uçuşu uzaklık yerine yol bilgisi gösteriliyor. Nehrin karşısındaki kişiyi yanlışlıkla iki dakika uzakta sanmazsın.
- **Tek seferlik uyarı var:** "bugün sekizde okulda değilse" gibi istek, her gün çalan kalıcı kurala dönüşmek zorunda değil.
- **Dış servis listesi yayımlanmış:** hangi harita özelliğinin dışarı ne gönderdiği ayrı açıklanıyor. "Tamamen yerel" sözünün sınırını kontrol edebiliyorsun.

## Dezavantajlar
- **Rıza şarttır:** eş, çocuk veya yaşlıyı gizlice izlemek güvenli ve doğru değildir; geçmişe kimin baktığını konuşun.
- **Acil servis değildir:** ani duruş kaza anlamına gelmez, uyarının ulaşması garanti edilmez.
- **Bazı harita hizmetleri dışarıya gider;** bütün konumun evde kaldığını varsayma.
- **Büyük kurulumda açılış hatası bildirilmiş:** 30 günlük kayıt işlenirken eklenti yüklenemiyor ([#223](https://github.com/hurrell87/Clan-Radar/issues/223)).
- **Güncelleme riskli olabilir:** 0.9.1 ve öncesinden geçişte önce tam yedek isteniyor.
- **Konum geçmişi hassas bir arşivdir:** okul, iş, doktor ve ziyaret alışkanlığı aynı veride toplanır. Home Assistant parolası çalınırsa sonuç yalnız ışıkların açılması olmaz.
- **Pil ile sıklık arasında ödün var:** sürekli yürüyüş noktası veya 15 dakikalık istek, telefonun pilini daha hızlı tüketebilir.
- **Evde teknik biri gerekir:** güncelleme, dış erişim, yedek ve OwnTracks bağlantısı bozulunca aile haritası da çalışmaz.
- **Yanlış alarm ilişkiyi yıpratabilir:** sinyal kaybı veya ani frenin suçlama ya da panik nedeni olmaması için önceden konuşmak gerekir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **262** · Fork: **35** · Açık issue/PR: **6** · Son commit: [2026-12-30](https://github.com/hurrell87/Clan-Radar/commit/344fbec189528ab0f310374bce6515ad32cd7eeb) · Son sürüm: [v0.9.8.22](https://github.com/hurrell87/Clan-Radar/releases/tag/v0.9.8.22) (2026-12-28) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/hurrell87/Clan-Radar)
- Değerlendirme (2026-12-30): **çok aktif** — 10 Aralık 2026'da açıldı, 0.9.8.22 yayımlandı. Belgeler ve kayıtlar incelendi, konum sistemi kurulmadı.

## Best practices
- **Senaryo:** Aile kararı → **Nasıl kullanılır:** Kimin neyi, ne kadar süre göreceğini yazın; paylaşımı kapatma yolunu herkese gösterin.
- **Senaryo:** Deneme → **Nasıl kullanılır:** Kilitli telefonda kısa yürüyüş yap, son güncelleme saatini kontrol et; yalnız haritadaki noktaya güvenme.
- **Senaryo:** Güncelleme → **Nasıl kullanılır:** Home Assistant yedeğini geri açabildiğini doğrula, sonra eklentiyi güncelle.
- **Senaryo:** Rıza görüşmesi → **Nasıl kullanılır:** Haritayı kurmadan herkesle birlikte ekranı aç. Kim görür, geçmiş kaç gün kalır ve paylaşım nasıl durur sorularını yanıtla; çocuğun yaşına göre yeniden gözden geçir.
- **Senaryo:** İzin denemesi → **Nasıl kullanılır:** Her aile üyesinin kendi hesabıyla gir. Yönetici ekranındaki doğru görünüm, sıradan kullanıcının neyi gördüğünü kanıtlamaz.
- **Senaryo:** Konum doğruluğu → **Nasıl kullanılır:** Evden okula, oradan markete kısa bir deneme yap. Varış saatini gerçek saatle karşılaştırıp beş dakikalık gecikmeye göre kural yaz.
- **Senaryo:** Kaza uyarısı → **Nasıl kullanılır:** Park hâlinde deneme özelliğini kullan ve yalnız test mesajı gönder. Gerçek acil durumda 112'yi aramanın yerine geçmediğini herkese söyle.
- **Senaryo:** Kayıt süresi → **Nasıl kullanılır:** Gerekmiyorsa 30 günden kısa geçmiş tut. Büyük kurulumda #223'teki açılış sorununu da düşünerek veritabanı boyutunu izle.
- **Senaryo:** Ayrılma planı → **Nasıl kullanılır:** Aile üyesi vazgeçtiğinde telefon bağlantısını, eski kayıtlarını ve hesap yetkisini birlikte kaldır. Yalnız harita simgesini gizlemek yeterli değildir.

## Alternatifler
- **Home Assistant Companion** — Basit eve geliş otomasyonu yetiyorsa.
- **Apple Find My** — Bütün aile Apple cihaz kullanıyorsa.
- **Google Haritalar konum paylaşımı** — Sunucu yönetmeden geçici paylaşım istiyorsan.
- **Traccar** — Aile yerine araç veya cihaz takibini kendi sunucunda yöneteceksen.
- **Life360** — Sunucu bakımı istemeyen, ticari aile uygulaması arıyorsan ve veri koşullarını kabul ediyorsan.

## Karar özeti
- ✅ **Kullan:** Aile açıkça onaylıyor, Home Assistant'ı düzenli yedekliyor ve konum kaydını kendi yönetmek istiyorsa.
- ❌ **Kullanma:** Gizli takip, kesin kaza uyarısı veya bakım istemeyen bir hizmet arıyorsan.
