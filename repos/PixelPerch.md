# PixelPerch — Windows için açılır bilgi paneli ve isteğe bağlı görev çubuğu

**Repo:** https://github.com/Rover1218/PixelPerch · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
PixelPerch, Windows ekranının üstüne saat gösteren küçük bir panel ekler. Üzerine gelince müzik, arama, pano geçmişi, notlar, takvim, dosya rafı ve hızlı ayarlar açılır. İstersen görev çubuğunun yerine cam görünümlü bir dock, ayrıca kendi Başlat, Arama ve Alt+Tab ekranını açabilirsin. Bu ek parçalar başlangıçta kapalıdır.

Başlangıçta ekranda yalnız saat gösteren küçük bir kapsül vardır; fareyi yaklaştırınca büyür. Tam ekran oyun ve videoda saklanır, büyütülmüş pencere üstünde ince çizgiye döner. Dock, Başlat, Arama ve Alt+Tab ayrı anahtarlardır, bu yüzden bütün Windows arayüzünü bir günde değiştirmek zorunda değilsin. Taşınabilir ZIP sürümünde ayarlar uygulamanın yanındaki `data` klasöründe kalır.

Ana fikir, Windows'u bütünüyle değiştirmek değil, küçük bilgileri tek yerde toplamaktır. Yeni gelen Başlat ve Arama parçaları bu fikri büyütür, ama ilk kullanımda gerekli değildir.

## Kullanım alanları
- Müzik, ses ve parlaklığı tek yerden yönetmek.
- Dosyayı panele bırakıp başka pencerede geri almak.
- Sık kullanılan metinleri panoda sabitlemek.
- Uygulama kullanım süresini görmek.
- Windows arayüzünü adım adım sadeleştirmek.
- OLED ekranda sürekli duran çubuğu tamamen gizlemek.
- USB veya sabit klasörden, kurulum yapmadan aynı ayarlarla çalıştırmak.

## Avantajlar
- **Küçük:** kurulum dosyası yaklaşık 3 MB; bütün parçalar açıkken 50-70 MB bellek bildiriliyor.
- **Geri alınabilir:** her özelliğin anahtarı var, kapatınca Windows'un kendi arayüzü dönüyor.
- **Türkçe arayüz ve video anlatım** bulunuyor.
- **Hesap ve izleme yok:** veriler bilgisayardaki tek klasörde tutuluyor.
- **Kurulumsuz sürüm** ile x64 ve ARM64 paketleri var.
- **Güvenlik izni ayrıntılı anlatılmış:** bildirim sertifikasının neyi imzaladığı, özel anahtarın yok edildiği ve kaldırınca ne olduğu yazıyor.
- **Bildirim izni zorunlu değil:** "Hayır" dersen yalnız bildirim özelliği eksik kalır; diğer bölümler çalışmayı sürdürür.
- **Güncelleme yolu açık:** kurulumlu, Store ve taşınabilir sürümün nasıl yenilendiği ayrı ayrı belirtiliyor.
- **ARM bilgisayar düşünülmüş:** Snapdragon için ayrı kurulum ve ZIP dosyası, ARM'a özel güncellemeyi alıyor.
- **İsteğe bağlı tasarım korumacı:** beklemediğin bir arayüzle karşılaşmadan önce kapsül çalışıyor, ek parçalar açılmıyor. Bu, yeni bir masaüstü uygulamasını günlük bilgisayarda denemeyi kolaylaştırıyor.

## Dezavantajlar
- **Eski sürüm kullanma:** 1.4.1 öncesinde iki güvenlik sorunu vardı; güncel sürümde giderilmiş.
- **GitHub kurulumu imzasız:** SmartScreen uyarısı çıkar, Smart App Control tamamen engelleyebilir. Store sürümü 1,99 dolar.
- **Bildirimler için güven izni ister:** yönetici onayıyla bilgisayara özel sertifika eklenir; kaldırınca silinir.
- **Pano gizli veri tutabilir:** kopyalanan parola ve kişisel metinler geçmişte kalabilir.
- **Çoklu masaüstünde sorun:** dock diğer sanal masaüstündeki pencereyi göstermeyip yeni süreç açabiliyor ([#497](https://github.com/Rover1218/PixelPerch/issues/497)).
- **Ekran kartı gecikmesi:** iki ekran kartlı sistemde takılma bildirilmiş ([#506](https://github.com/Rover1218/PixelPerch/issues/506)).
- **Windows 10 görünümü sadeleşiyor:** pencerenin arkasındaki bulanıklık aynı yapılamadığı için cam etkisi renkli saydamlığa dönüyor.
- **Hava aramasında dil sorunu var:** Çince şehir adları sonuç vermeyebiliyor (#498); İngilizce yazımı denemen gerekebilir.
- **Store ile kurulum dosyası birlikte kullanılmamalı:** iki kopyanın ayarı ayrı, aynı anda yalnız biri çalışıyor.
- **Haftalık güncelleme alışkanlığı gerekir:** proje hızlı değişiyor; güvenlik düzeltmesi içeren yeni sürümü atlamak riskli, her sürümü beklemeden kurmak ise iş bilgisayarında bozulma yaratabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **3.055** · Fork: **275** · Açık issue/PR: **74** · Son commit: [2026-12-29](https://github.com/Rover1218/PixelPerch/commit/b5407edbb6a10d535ee1f5accb7b3f9725551793) · Son sürüm: [v1.4.2](https://github.com/Rover1218/PixelPerch/releases/tag/v1.4.2) (2026-12-28) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/Rover1218/PixelPerch)
- Değerlendirme (2026-12-30): **çok aktif** — 7 Aralık 2026'da açıldı, haftalık güncelleme hedefliyor. README ve açık kayıtlar incelendi, Windows'ta kurulmadı.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Önce yalnız paneli kullan. Dock, Başlat ve Alt+Tab'ı birer gün arayla aç ki sorunun kaynağı belli olsun.
- **Senaryo:** Güvenli indirme → **Nasıl kullanılır:** Yalnız GitHub veya Microsoft Store'dan al; 1.4.1'den eski sürümü hemen güncelle.
- **Senaryo:** Ekran paylaşımı → **Nasıl kullanılır:** Toplantıdan önce pano ve bildirim sekmelerini temizle veya kapat.
- **Senaryo:** Oyun bilgisayarı → **Nasıl kullanılır:** Tam ekran ve çift ekran kartı davranışını önce tek oyunda dene.
- **Senaryo:** Pano gizliliği → **Nasıl kullanılır:** Parola yöneticisi ve banka uygulamasını kullanırken pano geçmişini durdur, iş bitince saklanan öğeleri kontrol et.
- **Senaryo:** Görev çubuğu denemesi → **Nasıl kullanılır:** Önce iki sanal masaüstü ve iki ekranda pencere değiştir; sorun görürsen dock'u kapatıp yalnız kapsülü bırak.
- **Senaryo:** Geri dönüş → **Nasıl kullanılır:** Bir haftalık denemeden önce ayar klasörünü yedekle, sonra bütün ek özellikleri kapatıp Windows arayüzünün eksiksiz döndüğünü doğrula.
- **Senaryo:** Kurumsal ortam → **Nasıl kullanılır:** Güvenilir kişiler deposuna sertifika ekleme iznini bilgi işlem ekibine göster. Bildirim özelliğini kapatarak aynı işi bu izin olmadan sınamayı öner.
- **Senaryo:** Dosya rafı → **Nasıl kullanılır:** Önemli tek kopyayı panele bırakıp unutma. Taşıma ve kopyalama davranışını önce küçük dosyada dene, iş bitince asıl konumunu kontrol et.
- **Senaryo:** Performans → **Nasıl kullanılır:** İki farklı ekran kartın varsa monitörü sırayla ikisine bağla; bekleme sırasında işlemci ve hareket anında kart kullanımını kaydet.

## Alternatifler
- **Flow Launcher** — Yalnız klavyeyle uygulama ve dosya aramak istiyorsan.
- **Rainmeter** — Masaüstüne özelleştirilebilir göstergeler koyacaksan.
- **PowerToys** — Microsoft'un sürdürdüğü daha yalın araçlar yetiyorsa.
- **ExplorerPatcher** — Yalnız Windows 11 görev çubuğu ve Başlat davranışını değiştirmek istiyorsan.
- **Seelen UI** — Pencere döşeme ve daha geniş masaüstü düzeni arıyorsan.

## Karar özeti
- ✅ **Kullan:** Windows'ta müzik, pano, not ve hızlı ayarları tek küçük panelde toplamak istiyorsan.
- ❌ **Kullanma:** Yönetilen iş bilgisayarı kullanıyorsan, imzasız uygulama yasaksa veya yalnız arama gerekiyorsa.
