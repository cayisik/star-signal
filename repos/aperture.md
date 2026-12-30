# aperture — Yapay zekâ ajanlarının cihazlardaki işlemlerini izleyen güvenlik platformu

**Repo:** https://github.com/therandomsecurityguy/aperture · **Dil:** Go · **Lisans:** BSD-3-Clause

## Ne işe yarar?
Aperture, şirketteki yapay zekâ ajanlarının hangi araçları çağırdığını ve hangi verilere dokunduğunu izleyen güvenlik sistemidir. Bilgisayarlara küçük bir algılayıcı kurulur, kayıtlar kendi sunucunda toplanır. Önce yalnız izler; kurallar olgunlaşınca bazı işlemleri engelleyebilir.

Algılayıcı, Mac, Linux veya Windows bilgisayarda çalışan küçük bir programdır. Hangi ajanın kurulu olduğunu, hangi MCP aracına ve kimlik bilgisine ulaşabildiğini ve gerçekten hangi eylemi yaptığını ayrı sorular olarak ele alır. Merkez sunucu bu kayıtları kullanıcı ve makineyle birleştirir, sonra güvenlik ekibine kanıtlı bulgular gösterir.

Korumanın ilk aşaması tahmindir: kural "bu işi engellerdim" kararını yazar ama iş devam eder. Yanlış uyarılar azaldıktan sonra belirli sınıflarda izin, bekletme veya engelleme açılabilir. Doğrudan bütün ajanları durdurmak yerine küçük kapsamla başlamak bu yüzden projenin tasarımına uygundur.

## Kullanım alanları
- Kullanılan ajan ve MCP sunucularını listelemek.
- Riskli komutları güvenlik ekibine bildirmek.
- Engelleme kurallarını önce izleme modunda sınamak.
- Ajan hareketlerini olay incelemesinde kullanmak.
- Yeni kurulan MCP aracının hangi ekiplerde yayıldığını görmek.
- Eski çalışanın hâlâ açık kalan ajan yetkisini gözden geçirmek.
- İki kuralın geçmiş kayıt üzerinde neyi engelleyeceğini karşılaştırmak.

## Avantajlar
- **Kademeli geçiş:** önce izleme, sonra engelleme yaklaşımı iş kesintisini azaltıyor.
- **Kendi sunucunda çalışır:** kayıtlar senin Postgres veritabanında tutulabiliyor.
- **Sohbet metni varsayılan değil:** tam döküm toplama ayrıca açılıyor.
- **Hızlı deneme:** Docker ile yerel kurulum hazır.
- **Gizli değer cihazda kapatılıyor:** ham anahtarın sunucuya gitmemesi hedefleniyor ve bunun otomatik testleri bulunuyor.
- **Tekrarlanan kayıt çoğalmıyor:** aynı olay yeniden gelirse sabit kimlik üzerinden birleşiyor; ağ kopması güvenlik panelini binlerce kopyayla doldurmuyor.
- **İnsan sorumluluğu korunuyor:** bulgular kişi hakkında otomatik hüküm değil, inceleme ipucu sayılıyor. Erişim kararı ve inceleme de ayrıca kayda geçiyor.
- **Kapsam geniş:** Claude Code, Codex, Cursor, Copilot, Gemini CLI, Goose ve OpenHands gibi birçok kaynak listeleniyor.

## Dezavantajlar
- **Belge sürümü uyuşmuyor:** yayın v0.36.0 iken README durum bölümü v0.11.x diyor; kurduğun sürümün belgesini kontrol et.
- **Hassas kayıt toplar:** dosya yolu, komut ve kullanıcı bilgisi özel olabilir; erişim ve silme süresi belirle.
- **Algılayıcı olmayan yer görünmez:** kişisel cihaz veya desteklenmeyen ajan boşluk bırakır.
- **Yanlış kural işi durdurabilir:** engellemeye geçmeden önce günlükleri incele.
- **İşletme yükü var:** sunucu, veritabanı, güncelleme ve yedekleme senin işin.
- **56 yüzey aynı ayrıntıyı vermez:** bir uygulamadan bütün araç çağrısı, diğerinden yalnız kullanım bilgisi gelebilir. "Destekleniyor" etiketini kaynak kaynak okumalısın.
- **Gizlilik ile güvenlik çatışabilir:** az veri toplamak saldırıyı incelemeyi zorlaştırır, çok veri çalışan mahremiyetini zedeler. Dengeyi yalnız araç ayarı çözmez.
- **Yeni şifreleme denetim ister:** kuantuma dayanıklı seçenekler kullanması, uygulamanın bağımsız güvenlik incelemesinden geçtiği anlamına gelmez.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **191** · Fork: **15** · Açık issue/PR: **1** · Son commit: [2026-12-28](https://github.com/therandomsecurityguy/aperture/commit/cb3f670189622c7ed7283e2e1d7906d1fdeea957) · Son sürüm: [v0.36.0](https://github.com/therandomsecurityguy/aperture/releases/tag/v0.36.0) (2026-12-28) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/therandomsecurityguy/aperture)
- Değerlendirme (2026-12-30): **etkin** — v0.36.0 yayımlanmış; açıkta yalnız bir birleştirme isteği var. Belgeler incelendi, algılayıcı kurulmadı.

## Best practices
- **Senaryo:** Pilot → **Nasıl kullanılır:** Docker kurulumunu beş gönüllü geliştiriciyle ve yalnız izleme modunda başlat.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Metin dökümünü kapalı tut; hangi alanların toplandığını çalışanlara yaz.
- **Senaryo:** Kural geçişi → **Nasıl kullanılır:** Bir kuralı iki hafta izle, yanlış uyarıları ayıkla, sonra engellemeye al.
- **Senaryo:** İlk demo → **Nasıl kullanılır:** Betiği okuyup Docker kopyasını yerelde başlat. Örnek olayın ajan, makine ve araç alanlarının doğru birleştiğini kontrol et.
- **Senaryo:** Çalışan bilgisi → **Nasıl kullanılır:** Toplanan alan, süre, erişen kişi ve itiraz yolunu bir sayfada yaz. Algılayıcıyı gizlice kurup sonradan açıklama yapma.
- **Senaryo:** Kapsama tablosu → **Nasıl kullanılır:** Ekibin kullandığı beş ajanda aynı zararsız komutu çalıştır. Hangisinin yalnız uygulama adı verdiğini ve hangisinin tam eylem gösterdiğini listele.
- **Senaryo:** Kural denemesi → **Nasıl kullanılır:** Eski bir ay üzerinde yalnız raporlama yap. Yirmi bulguyu elle inceleyip yanlış uyarı oranını yazmadan engellemeyi açma.
- **Senaryo:** Olay yanıtı → **Nasıl kullanılır:** Ajanı durdurma düğmesini ayda bir test et. Hangi yöneticinin basacağı ve yarım kalan işin nasıl temizleneceği belli olsun.
- **Senaryo:** Sunucu bakımı → **Nasıl kullanılır:** Postgres yedeğini başka makinede geri aç ve silme süresinin çalıştığını gör. Güvenlik kaydını tutan sunucuya geliştiricilerden daha az kişi erişsin.

## Alternatifler
- **Langfuse** — Güvenlikten çok model çağrısı, hata ve maliyet izlemek istiyorsan.
- **OpenTelemetry** — Var olan izleme sistemine kendi ajan kayıtlarını ekleyeceksen.
- **Ajanın yerleşik izinleri** — Tek kişi veya küçük ekipte merkezi panel gerekmiyorsa.
- **osquery** — Ajan eylemi değil, bilgisayar ve uygulama envanterini sorgulamak yeterliyse.
- **Falco** — Linux sunucu ve konteyner davranışını kurallarla izlemek asıl ihtiyacınsa.

## Karar özeti
- ✅ **Kullan:** Birden fazla geliştiricinin ajan kullanımını kendi sunucunda ve kademeli kurallarla izleyeceksen.
- ❌ **Kullanma:** Bakım yapacak ekip yoksa veya çalışan cihazlarından kayıt toplama izni alınmadıysa.
