# underlay — Apple Silicon Mac’te tam ekran Linux sanal makinesi

**Repo:** https://github.com/seg6/underlay · **Dil:** Swift · **Lisans:** GPL-3.0

## Ne işe yarar?
Underlay, Apple silicon Mac'te Linux'u sanal makine olarak çalıştırır ve iki masaüstü arasında kısayolla geçiş yapar. macOS'u silmeden veya diski yeniden bölmeden Arch, Fedora, Ubuntu ya da Debian deneyebilirsin. Geçiş tuşu ⌃⌥⌘H'dir.

Kurulumda dağıtımın yanında masaüstünü de seçersin: GNOME, KDE Plasma veya yalnız konsol. Arch'ta Hyprland da vardır. Linux, Mac'in grafik işlemcisini kullanır; uygun ekranda 120 Hz çalışabilir. Bu, video çözmenin de grafik biriminde yapıldığı anlamına gelmez. İzlediğin film hâlâ işlemciyi kullanır.

Linux dünyası kapalı kutu gibi kalmaz. Metin ve resim iki sistem arasında kopyalanabilir, Linux bildirimi Mac'te görünür ve Mac uygulaması Linux'tan açılabilir. Proje klasörü paylaşılınca `underlay make` komutunu doğrudan Mac Terminal'inde kullanabilirsin.

## Kullanım alanları
- Mac'te Linux masaüstünü denemek.
- Linux'a özgü geliştirme aracı kullanmak.
- Uygulamayı iki işletim sisteminde sınamak.
- Dağıtımlar arasındaki farkı görmek.
- Bir ekranda Mac tarayıcısı, diğerinde Linux düzenleyicisi tutmak.
- Linux sunucusunu Mac'ten `localhost` adresiyle denemek.
- Güncelleme öncesinde anlık kopya alıp eski masaüstüne dönmek.

## Avantajlar
- **Mac kurulumu yerinde kalır:** Linux sanal diskte çalışıyor.
- **Hızlı geçiş:** tam ekran masaüstleri tek kısayolla değişiyor.
- **Dört dağıtım hazır:** Arch, Fedora, Ubuntu ve Debian seçilebiliyor.
- **Kodu açık:** GPL-3.0 ile incelenebilir ve değiştirilebilir.
- **Dokunmatik yüzey gerçek hissediyor:** çok parmaklı hareket, kaydırma ve imleç hızını Linux yönetiyor; yalnız tek fare işaretçisi taklit edilmiyor.
- **Şifreli disk seçilebiliyor:** kurulumda parola belirleyebilir ve anlık kopya alabilirsin. Var olan ARM64 diski de içe aktarılabiliyor.
- **Touch ID düşünülmüş:** ekran kilidi ve yönetici isteğinde kullanılabiliyor; uzun Linux parolasını her seferinde yazman gerekmiyor.
- **Paket yöneticisi değişmiyor:** Linux içindeki programları yine `apt`, `dnf` veya `pacman` ile güncelliyorsun; Underlay yalnız kendi çekirdek ve araçlarını sağlıyor.

## Dezavantajlar
- **Yalnız yeni Mac'ler:** Apple silicon ve macOS 26 ya da üstü gerekiyor.
- **İlk açılış engellenebilir:** macOS uygulamayı güvenlik ayarından elle onaylatabilir.
- **Video işi zayıf:** Linux tarafında görüntü çözme işlemciyle yapılıyor.
- **USB paylaşımı deneysel;** ses ve görüntü aygıtlarını kapsamıyor.
- **Aynı anda tek makine çalışıyor;** var olan Linux bölümünü kullanma isteği hâlâ açık ([#15](https://github.com/seg6/underlay/issues/15)).
- **Özel çekirdek uyumu gerekir:** çekirdek Underlay'den geliyor. Dağıtımın kendi çekirdek modülünü isteyen sürücü veya güvenlik aracı farklı davranabilir.
- **ARM paket sınırı sürer:** Linux çalışsa da yalnız x86-64 için verilen kapalı program kendiliğinden açılmaz.
- **İki sistem bellek paylaşır:** 8 GB Mac'te tarayıcı, derleme ve tam masaüstü birlikte açılınca diske yazma artabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **204** · Fork: **22** · Açık issue/PR: **2** · Son commit: [2026-12-30](https://github.com/seg6/underlay/commit/e6f57decd61b89494e7c9bdcc4811356a836168f) · Son sürüm: [v0.5.0](https://github.com/seg6/underlay/releases/tag/v0.5.0) (2026-12-29) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/seg6/underlay)
- Değerlendirme (2026-12-30): **etkin** — v0.5.0 yayımlanmış, erken aşamada. Belgeler ve kayıtlar incelendi, sanal makine kurulmadı.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** 1–3 GB indirme ve sanal disk için boş alan bırakıp Ubuntu veya Debian ile başla.
- **Senaryo:** Günlük kullanım → **Nasıl kullanılır:** Önemli dosyaları yalnız sanal diskte tutma, Mac veya uzak depoya yedekle.
- **Senaryo:** USB aygıtı → **Nasıl kullanılır:** Asıl veriyi bağlamadan önce boş bir bellekle okuma ve yazma dene.
- **Senaryo:** Masaüstü seçimi → **Nasıl kullanılır:** Az bellekte GNOME ve Plasma'yı aynı boş belgeyle ayrı ayrı dene. Linux'u kapattığında geri verilen belleği Etkinlik Monitörü'nde kontrol et.
- **Senaryo:** Kısayol → **Nasıl kullanılır:** Kurulumdaki geçiş alıştırmasını bitir. Bir uygulama ⌃⌥⌘H'yi kullanıyorsa çalışma günü başlamadan yeni düzen belirle.
- **Senaryo:** Proje klasörü → **Nasıl kullanılır:** Kaynak kodu paylaş, ama veritabanı ve `node_modules` için hız karşılaştır. Çok küçük dosyada Linux'un kendi diski daha hızlı olabilir.
- **Senaryo:** Şifreleme → **Nasıl kullanılır:** Parolayı parola yöneticisine kaydet ve kurtarma belgesini oku. Anlık kopya, unuttuğun disk parolasını geri getirmez.
- **Senaryo:** Yedek → **Nasıl kullanılır:** Makineyi kapatıp diski dışa al, sonra başka bir kütüphane kaydı olarak açmayı dene. Yalnız dosyanın kopyalanması yedeğin çalıştığını kanıtlamaz.
- **Senaryo:** Sorun ayırma → **Nasıl kullanılır:** ⌃⌥⌘F ile kare bilgisini aç. Yalnız video sırasında işlemci yükseliyorsa grafik sürücüsünü değil video çözmeyi ara.

Linux masaüstüne geçtikten sonra klavye düzenini, pencere değiştirme kısayollarını ve tam ekrandan çıkış tuşlarını deneyin. Özellikle Türkçe klavyede terminalde sık kullanılan köşeli parantezlerin doğru yazıldığını kontrol edin. Sanal makine açıkken Mac’i uykuya alın. Uyandırdıktan sonra ağ bağlantısının geri geldiğini ve açık dosyaların değişmediğini doğrulayın. Bellek kullanımını ölçerken ana sistemde çalışan uygulamaları kaydedin. Sanal makineye ayrılan bellekle Mac’teki toplam bellek baskısını ayrı değerlendirin. Harici ekranı çıkarıp takmayı da deneyin.

## Karar özeti
- ✅ **Kullan:** macOS 26 kullanan Apple silicon Mac'te Linux masaüstüne hızlı geçiş istiyorsan.
- ❌ **Kullanma:** Intel Mac, donanımla video çözme, tam USB desteği veya aynı anda birkaç makine gerekiyorsa.
