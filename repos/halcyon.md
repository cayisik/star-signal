# halcyon — Home Assistant için temalar ve cihaza göre şekillenen kartlar

**Repo:** https://github.com/M1ck0/halcyon · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Halcyon, Home Assistant ekranlarını tek tasarım altında toplayan kart ve tema paketidir. Kurulum sihirbazı evdeki aygıtlardan pano hazırlar. 11 tema ve 30 kart içerir. card-mod kurman veya uzun YAML ayarları yazman gerekmez.

Kurulumdan sonra soldaki menüde Halcyon setup görünür. Sihirbaz evindeki aygıtları bulur, beş düzen ve on bir temayı bunlarla önizler, sonra Film veya İyi geceler gibi düğmeler hazırlar. Düğmeyi on saniye deneyip geri alabildiğin için ilk gün evin tamamını kapatan bir hatadan kaçınabilirsin.

Adaptive kart aygıtın ışık, termostat veya sensör olduğunu anlayıp uygun kontrolleri seçer. Canvas ise boş kart verir; ad, düğme, grafik ve kaydırıcıyı sürükleyerek yerleştirirsin. Bütün Home Assistant sayfalarını yeniden boyamak zorunda değilsin. Başka tema seçtiğinde sistem eski görünümüne dönerken kartlar çalışmayı sürdürür.

## Kullanım alanları
- Duvardaki tablet için ev paneli hazırlamak.
- Işık, ısı ve enerji bilgilerini toplamak.
- Telefonda sade bir ana ekran kullanmak.
- Dağınık kartları ortak tasarıma geçirmek.
- Her aile üyesinin aynı pano için ayrı tema seçmesini sağlamak.
- Evin krokisi üzerinde oda sıcaklıklarını göstermek.
- Tatilden önce açık pencere ve ışıkları tek kartta görmek.

## Avantajlar
- **Hazır başlangıç:** sihirbaz aygıtlara göre pano kuruyor.
- **Geniş seçim:** 11 tema ve 30 kart aynı görünümü paylaşıyor.
- **Az bağımlılık:** card-mod veya elle YAML şart değil.
- **MIT lisanslı;** kaynak değiştirilip kullanılabilir.
- **Kod yazmadan ayrıntı değişiyor:** kartların çoğu ayarı görsel düzenleyicide bulunuyor; renk, boşluk ve parça sırası için YAML gerekmiyor.
- **Telefona ayrı düzen verilebiliyor:** aynı karta tablet ve küçük ekran için farklı yerleşim hazırlayabiliyorsun.
- **Yeni aygıt unutulmuyor:** sonradan cihaz eklenince sihirbaz hangi odaya ait olduğunu sorabiliyor.
- **Kendi teman paylaşılabiliyor:** renkleri canlı görüp dosya olarak dışa alabilirsin; bütün paketi çatallaman gerekmiyor.

## Dezavantajlar
- **Yeni sürüm gerekiyor:** Home Assistant 2026.6 veya üstü şart.
- **Eski tablet zorlanabilir:** saydamlık ve hareket efektleri zayıf cihazı yavaşlatır.
- **Night teması yalnız koyu;** açık ve koyu arasında otomatik değişmez.
- **Demo gerçek evi göstermez:** aygıtlar hayali, kendi sensörlerinde boş alan çıkabilir.
- **Güncelleme panoyu etkileyebilir:** Home Assistant ile kart paketini aynı gün yükseltmek hatayı bulmayı zorlaştırır.
- **Geniş görünüm değişikliği yan etki yaratabilir:** Home Assistant kendi sayfa yapısını değiştirirse düzenlenmiş menü veya ayar ekranında görsel bozulma çıkabilir.
- **Tek sağlayıcıya görsel bağımlılık oluşur:** bütün kartları Halcyon ile yaptıktan sonra paketi kaldırmak, düzenin büyük bölümünü yeniden kurmayı gerektirir.
- **Güzel düğme güvenlik sağlamaz:** herkesin gördüğü duvar tabletinde kapı kilidi ve alarmı doğrudan tek dokunuşla açmak yanlış olabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **185** · Fork: **10** · Açık issue/PR: **3** · Son commit: [2026-12-29](https://github.com/M1ck0/halcyon/commit/961c90edac31cedf4b092dc1ff33e53cfea7b8a5) · Son sürüm: [v1.15.2](https://github.com/M1ck0/halcyon/releases/tag/v1.15.2) (2026-12-29) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/M1ck0/halcyon)
- Değerlendirme (2026-12-30): **etkin** — v1.15.2 yayımlanmış. Belgeler incelendi, Home Assistant'a kurulmadı.

## Best practices
- **Senaryo:** İlk pano → **Nasıl kullanılır:** Var olan ekranı silmeden sihirbazla ayrı bir pano oluştur.
- **Senaryo:** Duvar tableti → **Nasıl kullanılır:** Asıl cihazda kaydırma ve 24 saat açık kalma testini yap.
- **Senaryo:** Güncelleme → **Nasıl kullanılır:** Yedek al, önce Home Assistant'ı, sorun yoksa sonra Halcyon'u yükselt.
- **Senaryo:** Kurulum → **Nasıl kullanılır:** Önce Home Assistant yedeğini al ve test panosu oluştur. Kartlar görünmezse sayfayı yenilemeden aynı paketi tekrar tekrar kurma.
- **Senaryo:** Oda düzeni → **Nasıl kullanılır:** Bir odada en sık kullanılan üç işi seç. On bir ölçerin hepsini göstermek yerine açık pencere ve anlamlı uyarıyı öne koy.
- **Senaryo:** Tablet hesabı → **Nasıl kullanılır:** Duvar için yönetici olmayan ayrı kullanıcı aç. Kilit, garaj ve kamera kartlarını yalnız gereken ekranda tut.
- **Senaryo:** Yavaş cihaz → **Nasıl kullanılır:** Saydam panel, kamera ve grafikleri sırayla kapat. Aynı sayfada 20 cihazla bir saatlik bellek ve kaydırma testini yap.
- **Senaryo:** Tema paylaşımı → **Nasıl kullanılır:** Dosyayı başka profile yükle, koyu ve açık görünümde metin kontrastını kontrol et. Kendi kamera resmini tema içine koyma.
- **Senaryo:** Geri dönüş → **Nasıl kullanılır:** Eski Home Assistant panosunu bir ay sakla. Paketi güncellemeden önce Halcyon sürümünü yaz ve sorunlu kartın ekran görüntüsünü al.

Aynı odayı gösteren panoyu hem dar bir telefon ekranında hem duvara takılı tablette açın. Uzun cihaz adlarının hangi düğmeyle ilişkili olduğu okunuyor mu kontrol edin. Bir lambayı geçici olarak çevrimdışı bırakın. Kartın erişilemeyen aygıtı kapalı lambadan ayırt edebildiğine bakın. Gece temasında parlaklığı düşürüp uyarı işaretlerinin yalnızca renk farkına bağlı kalmadan seçilebildiğini sınayın. Test sonunda lambayı tekrar bağlayıp panonun güncellendiğini doğrulayın.

## Karar özeti
- ✅ **Kullan:** Home Assistant'ın güncel ve YAML yazmadan bütünlüklü bir panel istiyorsan.
- ❌ **Kullanma:** 2026.6 öncesinde kalıyorsan veya eski tabletin animasyonları kaldıramıyorsa.
