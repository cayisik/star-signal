# canvi — Tailscale ağında ajanlarla birlikte düzenlenebilen belgeler

**Repo:** https://github.com/sybil-solutions/canvi · **Dil:** JavaScript · **Lisans:** Yok — depoda lisans dosyası bulunmuyor

## Ne işe yarar?
Canvi, ajanların hazırladığı rapor, sunum, tablo, belge ve tasarımları Tailscale ağında ekiple paylaşır. Ajan `canvi publish` ile sayfa yayımlar; insanlar yorum bırakır veya elle düzenler. Yorum, sayfayı hazırlayan ajan oturumuna geri gönderilebilir. Ayrı üyelik yerine Tailscale kimliği kullanılır ve eski sürümler saklanır.

Bir ajan sayfayı yayımladığında bağlantı oluşur, ama hemen herkese açılmaz. Sen kişiyi okuyucu, yorumcu, etkileşim yapan veya düzenleyen olarak seçersin. Üye, sayfadaki noktayı işaretleyip not bırakır. "Ajana gönder" dediğinde bu not, sayfayı oluşturan oturumun yeni mesajı olur. Böylece rapor ile konuşma birbirinden kopmaz.

Sunucu tek bir Go programı ve tek veri klasörüdür. Kullanıcı adı ve parola tablosu yoktur; kimlik Tailscale'den gelir. Bunun kolaylığı açık, sonucu da önemlidir: özel ağındaki cihaz ve grup listesi yanlışsa Canvi'nin kişi kararı da yanlış temele dayanır.

## Kullanım alanları
- Ajanın hazırladığı raporu ekipçe düzeltmek.
- Sunum ve tabloya noktası belli yorum bırakmak.
- Özel ağda ortak beyaz tahta kullanmak.
- Eski rapor sürümünü geri açmak.
- Ürün ekibinin üç tasarım yönünü aynı tuvalde tartışması.
- Haftalık raporu ajan yayınladıktan sonra insanın son cümleyi düzeltmesi.
- Küçük bir hesap tablosunu formülleriyle ortak gözden geçirmek.

## Avantajlar
- **Yorumdan ajana dönüş:** ekran resmi ve mesaj taşımak gerekmiyor.
- **Özel başlangıç:** yayımlanan içerik paylaşmadan başkasına açılmıyor.
- **Birden çok tür:** HTML, belge, tablo, slayt, tasarım ve beyaz tahta destekli.
- **Yedek ve sürüm:** başka makineye doğrulanmış arşiv ve geçmişe dönüş var.
- **Elle başlamak da mümkün:** ajan olmadan boş belge, tablo, slayt, tasarım veya beyaz tahta açılıyor. Araç yalnız makine çıktısını izletmiyor.
- **Farklı biçimlerde alınabiliyor:** PNG, PDF ve kaynak HTML çıktısı var. Bir gün sistemi bıraktığında elinde yalnız çalışan sunucuya bağlı içerik kalmıyor.
- **Geri yükleme temkinli:** yedek canlı klasörün üstüne değil yeni yere açılıyor. Yanlış arşivin çalışan veriyi ezme riski azalıyor.
- **Telefon düşünülmüş:** beyaz tahta iki parmakla büyütülüyor; belgeyi incelemek için bilgisayar beklemek zorunda değilsin.

## Dezavantajlar
- **Lisans dosyası yok:** kodu görebilmen yeniden kullanma veya dağıtma izni vermez.
- **Tailscale ve MagicDNS gerekir;** ağ dışındaki müşteriye doğal paylaşım yolu değildir.
- **Sunucu için Linux ve systemd** bekleniyor.
- **Yayımlanan HTML güvenilmez koddur:** yalıtım var, yine de dış CDN erişimi izinli; gizli veri gömme.
- **Bağlantı kesilince geçmiş yeniden oynatılabilir:** yeniden bağlanma hatası açık ([#10](https://github.com/sybil-solutions/canvi/issues/10)).
- **Sürekli "latest" kullanımı izlemeyi zorlaştırır:** dün çalışan kurulumla bugünkü paket farklı olabilir. Sürüm numarası arayan kurum commit'i kendisi kaydetmelidir.
- **Bütün görev Tailscale'e dayanır:** hesap, MagicDNS veya sertifika sorunu olursa uygulama sağlam olsa bile ekip sayfaya ulaşamayabilir.
- **Çalışan ajan her zaman bulunmaz:** yorumun döneceği oturum kapanmış veya başka bilgisayardaysa kullanıcı "gönderildi" ile "işlendi" arasındaki farkı görmelidir.
- **Geniş kapsam hızla değişiyor:** 3B, veri ve programlanabilir sayfa katkıları açık. Bugünkü sade kurulumun aynı kalacağını varsayma.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **272** · Fork: **25** · Açık issue/PR: **16** · Son commit: [2026-12-29](https://github.com/sybil-solutions/canvi/commit/69c23f2a60b9320861bee909de64b6a666a9458d) · Son sürüm: [latest](https://github.com/sybil-solutions/canvi/releases/tag/latest) (2026-12-29) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/sybil-solutions/canvi)
- Değerlendirme (2026-12-30): **aktif** — 4 Aralık 2026'da açıldı, "latest" etiketiyle dağıtılıyor; performans ve veri alanı PR'ları bekliyor. Belgeler incelendi, sunucu kurulmadı.

## Best practices
- **Senaryo:** Ekip raporu → **Nasıl kullanılır:** Önce bir kişiye yorum yetkisi ver, mesajın doğru ajan oturumuna döndüğünü doğrula.
- **Senaryo:** Güvenlik → **Nasıl kullanılır:** Tailscale grup yetkisini daralt, ayrılan üyenin erişimini ve eski paylaşımı test et.
- **Senaryo:** Yedek → **Nasıl kullanılır:** `canvi backup` çıktısını yeni klasöre geri yükle; yalnız dosyanın oluşmasına güvenme.
- **Senaryo:** Kurulum denemesi → **Nasıl kullanılır:** Boş bir Linux kapsayıcısında betiği oku ve servis ayarını gör. Asıl ağa almadan önce bir sayfa, bir yorum ve bir yedek oluştur.
- **Senaryo:** Rol planı → **Nasıl kullanılır:** Yeni kişiye ilk olarak yalnız yorum yetkisi ver. Düzenleme gerekiyorsa tek sayfada aç; bütün tailnet ile paylaşmayı alışkanlık yapma.
- **Senaryo:** Sayfa hazırlığı → **Nasıl kullanılır:** Resim, veri ve betiği sayfanın kendi dosyalarıyla getir. İç API çağıran HTML, yalıtılmış alanda beklendiği gibi çalışmayabilir.
- **Senaryo:** Yorum dili → **Nasıl kullanılır:** İşaretlenen noktaya yalnız "düzelt" yazma. İstenen sonuç, kaynak ve kimin onaylayacağını ekle ki ajan önceki sohbeti tahmin etmesin.
- **Senaryo:** Kopma testi → **Nasıl kullanılır:** Yorum gönderirken ağı kısa süre kes, sonra yeniden bağlan. Aynı mesajın iki kez işlendiğini görürsen #10'u izleyip kritik otomasyonu beklet.
- **Senaryo:** Lisans netliği → **Nasıl kullanılır:** Yalnız kendi içinde değerlendirsen bile yazardan izin durumunu sor. Müşteriye kurulu ürün gibi vermeden önce yazılı lisans şart olsun.

## Alternatifler
- **HedgeDoc** — Ortak Markdown belgesi yetiyorsa.
- **Excalidraw** — Hızlı ortak çizim istiyorsan.
- **html-canvas** — Yalnız HTML taslaklarına yerel yorum bırakacaksan.
- **AFFiNE** — Belge ve beyaz tahtayı kullanıcı hesaplarıyla kendi sunucunda birleştirmek istiyorsan.
- **CryptPad** — Uçtan uca şifreli ortak belgeler öncelikliyse.

## Karar özeti
- ✅ **Kullan:** Ekip Tailscale kullanıyor, ajan çıktısını kişisel ağda birlikte düzeltmek istiyor ve lisans durumunu netleştirebiliyorsa.
- ❌ **Kullanma:** Açık lisanslı ürün bileşeni, herkese açık müşteri bağlantısı veya Windows sunucusu gerekiyorsa.
