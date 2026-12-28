# smooth — Windows 11'in görev çubuğu, Başlat menüsü ve Alt+Tab'ını tek cam çubukta toplayan Rust masaüstü kabuğu (shell — masaüstü kabuğu)

**Repo:** https://github.com/fursonek/smooth · **Dil:** Rust · **Lisans:** GPL-3.0

## Ne işe yarar?
Smooth, Windows 11'de görev çubuğunun (taskbar), Başlat menüsünün, Alt+Tab pencere değiştiricinin ve hızlı ayarların yerini alan tek bir yerel Rust programıdır. Ortada yüzen cam adacıklardan oluşan bir çubuk ve ihtiyaca göre büyüyen bir hap (pill) sunar: müzik, zamanlayıcı, sonraki takvim olayı, bildirim ve ses gibi o an önemli olan şeyler hapta görünür, tıklayınca ev paneline dönüşür. Tarayıcı motoru, arka plan servisi ve hesap yoktur; sistem dosyalarına dokunmaz, başka programlara enjeksiyon yapmaz ve yönetici hakkı istemez.

## Kullanım alanları
- Görev çubuğu yerine cam çubuk: sürüklenebilir uygulama ve adacıklar (tarih/hava durumu, bellek, işlemci, disk, ağ, ekran süresi), üstte ya da altta, her ekranda ortada
- Başlat ve arama: Win tuşuyla uygulama, Steam oyunu, ayar, dosya, hesap ve web araması; sağ tıklayla sabitleme, yönetici çalıştırma, dosya konumunu gösterme
- Pano (clipboard — kopyalananlar): Win+V ile metin, bağlantı, renk ve görünebilir resimler; yazarak arama ve Enter ile doğrudan yazılan yere yapıştırma
- Ekran görüntüsü hapı: alınan görüntü hapta bekler, sohbete/klasöre sürüklenir, üzerine çizilir; dokunulmazsa kaybolur ama listede kalır
- AI plan limitleri ve ajan bildirimleri: hesapların kalan limit halkaları çubukta; T3 Code'daki ajanlar bitince/sorunca hap haber verir
- Hızlı ayarlar: Wi-Fi, Bluetooth, uygulama başına ses, parlaklık, gece ışığı, renk seçici ve görev çubuğu simgelerini sabitleme

## Avantajlar
- Görev çubuğu her zaman geri gelir: durum gizlenmeden önce yazılır, bekleyen küçük bir süreç çökme/öldürülmede bile onu geri koyar ve Smooth'u yeniden başlatır; son çare `smooth --restore`
- Hafiflik ve hız: tek dosya 4,2 MB, açılışta çubuğu görme 120-150 ms, tek ekranda 25 MB bellek, boşta bir çekirdeğin %0,4-0,9'u; arayüz olaylar arasında uyur
- Gizlilik: hesap ve telemetri yok; ağa çıkan tek şey (kapatılabilir) birkaç günde bir GitHub'dan sürüm sorgusudur, hava durumu/takvim/AI limitleri siz açınca çalışır
- Kapsamlı yerellik: 16 dil (Türkçe dahil), ekran okuyucu adları/değerleri, Windows'un "animasyon yok" ayarına saygı, ortak kısayolların her birini Windows'a geri verme seçeneği
- Dahili güncelleme: hap yeni sürümü haber verir, tıkla-güncelle ile 1-2 saniyede geri döner; yeni sürüm açılmazsa eskisi devreye girer, tıklamadan hiçbir şey kurulmaz
- GPL-3.0 ana program; `motion`, `shapes` ve `compose` bileşenleri MIT/Apache-2.0 ile her şeyde kullanılabilir

## Dezavantajlar
- Çok yeni: 24 Aralık 2026'da açıldı, 27 Aralık'ta v0.6.0; README'nin kendi uyarısı "0.6, erken — pürüzlü kenarlar bekleyin"; 873 açık issue bu yaş için devasa
- İmzalı değil: tek `smooth.exe` ilk açılışta Windows uyarısı verir, sertifika güveni yok
- Yalnızca Windows 11 x64 ve şimdilik tek bir derlemede (26300) denenmiş; dokunmatik ekran, giriş yöntemi düzenleyicisi (IME), tam ekran oyunlar ve ARM64 hiç denenmemiş
- Bilinen sınırlar: sanal masaüstleri ve Win+Tab Windows'ta kalır; gece ışığı ve yayınlama (casting) kamuya açık arayüzü olmadığı için ayar sayfasını açar; yönetici program öndeyken Win/Alt+Tab yine Windows'a gider
- Bazı parçalar sahte veriyle test edilmiş: pil, dizüstü parlaklığı, Wi-Fi'ye katılma yazarın makinesinde donanım olmadığı için gerçek cihazda doğrulanmadı
- GPL-3.0 bulaşıcılığı: programı değiştirip dağıtan herkes kaynak açmak zorunda; kapalı ürüne gömmek isteyenler için engel

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **8057** · Fork: **829** · Açık issue: **873** · Son commit: [2026-12-26](https://github.com/fursonek/smooth/commit/f8599a83c7216d11eca02cb884f4af203839281f) · Son sürüm: [v0.6.0](https://github.com/fursonek/smooth/releases/tag/v0.6.0) (2026-12-26) · Son push: 2026-12-26 · Arşiv: hayır · [GitHub](https://github.com/fursonek/smooth)
- Değerlendirme (2026-12-27): **aktif ama çok genç** — 3 günde açıldı, v0.6.0 ve 73 katkıcıya ulaştı; tempo yüksek ama ürün hâlâ erken sürümde, 873 açık issue birikiyor.

## Best practices
- **Senaryo:** İlk deneme, görev çubuğunu kaybetmeden → **Nasıl kullanılır:** Önce `smooth.exe --try` ile normal çubuğun yanında, hiçbir tuşu almadan çalıştırın; beğenirseniz gerçek moda geçin, vazgeçerseniz `--quit`/`--uninstall` ile her şeyi geri alın
- **Senaryo:** Ortak tuşları Windows'a bırakmak → **Nasıl kullanılır:** Her kısayol ayarlardan geri verilebilir; Win+V panoyu ya da Alt+Tab'i sevmiyorsanız tek tek Windows'a iade edin, çubuğu kullanmaya devam edin
- **Senaryo:** Çoklu ekran düzeni → **Nasıl kullanılır:** Çubuğu yalnızca ana ekranda istiyorsanız *Settings → Bar → On every screen*'i kapatın; yüzen panellerin çubuk üstünde açılmasını isterseniz *Floating panels*'i açın
- **Senaryo:** AI limit halkalarını besleme → **Nasıl kullanılır:** T3 Code/Claude/Codex dosyaları otomatik okunur; kendi limitiniz için *Settings → AI limits → Something else*'e JSON dosyası ya da `https://` adresi verin, birkaç dakikada bir yeniden okunur
- **Senaryo:** Güncellemeyi yönetme → **Nasıl kullanılır:** Hapın sürüm haberini tıklayıp "yenilikler"i okuyun, *Update now* deyin; otomatik kontrolü istemiyorsanız *Settings → About*'taki anahtarı kapatın

## Alternatifler
- **Seelen UI / komorebi vb. döşeme yöneticileri** — Windows'u karo (tiling — pencereleri yan yana dizme) düzeninde ve çok masaüstlü istiyorsan; Smooth Başlat/pano/hızlı ayar bütününü vermez
- **PowerToys** — resmi, imzalı ve olgun bir araç seti yeterliyse; görev çubuğunu değiştirmez, yalnızca ayrı güç araçları ekler
- **Stardock Fences / ObjectDock** — yalnızca masaüstü simge düzeni ya da macOS dock görünümü istiyorsan; Smooth'un pano, hap ve AI limit halkaları yok
- **Windows'un kendi görev çubuğu** — düzen ve kararlılık her şeyden önceyse; `--try` sizde aynı hissi bırakmazsa geri dönüş `smooth --restore` kadar kolay

## Karar özeti
- ✅ **Kullan:** Windows 11'de görev çubuğu, Başlat, pano ve hızlı ayarları tek hafif çubukta toplamak istiyorsan; önce `--try` ile denemeyi, tuşları teker teker Windows'a iade edebilmeyi ve AI limit halkalarını seviyorsan.
- ❌ **Kullanma:** Kritik makinede v0.6.x'i günlük sürücü yapacaksan; Windows 11 x64 dışında (ARM64, dokunmatik, tam ekran oyun) çalışman şartsa; imzalı ürün bekliyorsan; ya da GPL-3.0 kodunu kapalı ürüne gömmeyi planlıyorsan.
