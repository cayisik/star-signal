# git-mq — Paralel Git çalışmalarını test ederek ana dala sırayla alır

**Repo:** https://github.com/stefanpenner/git-mq · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
git-mq, değişiklikleri ana dala sırayla ve test ederek alan yerel birleştirme kuyruğudur. Bir geliştirici veya ajan işi `git mq submit` ile gönderir. Kuyruk değişikliği güncel ana dalla dener; test geçerse birleştirir. GitHub'daki birleştirme kuyruğunun benzerini kendi bilgisayarında çalıştırır.

Ana daldan ayrılan iki ajan ayrı ayrı testi geçebilir, ama değişiklikleri birleşince proje bozulabilir. Kuyruk her işi en yeni ana dal üzerinde sırayla deneyerek bu boşluğu kapatır. Yeşil olan ana dala alınır; bozuk olan karantinaya ayrılır. Birden fazla iş aynı toplu denemede başarısız olursa hangisinin neden olduğunu yarıya bölerek arayabilir.

Kaynak iş ayrı çalışma ağacında durur. `git mq submit --wait` bitene kadar bekler ve sonucu sayı olarak döndürür; bu, kod ajanının "bitti" demeden önce gerçekten birleşip birleşmediğini öğrenmesini sağlar. Sonra `git mq sync` diğer çalışma ağaçlarını güncel ana dala taşır.

Proje kuyruk yönetiminin yaklaşık 40 milisaniye ek yük getirdiğini söylüyor. Bu sayı testin süresi değildir; test beş dakika sürüyorsa kuyruk da en az o kadar bekler. Kazanç daha çok hatalı işi ana dala almamak ve ajanların aynı kontrolü elle tekrar etmemesiyle gelir. Birden fazla makinede çalışma ise henüz öneri olarak konuşuluyor.

## Kullanım alanları
- Birkaç ajanın değişikliğini sırayla birleştirmek.
- Ana dala doğrudan göndermeyi engellemek.
- Testleri birleşmiş sonuç üzerinde çalıştırmak.
- Yerel Git deposunda kuyruk denemek.
- Gece çalışan ajanların sabah kararlı bir ana dal bırakmasını sağlamak.
- Aynı dosyaya dokunan iki işi göndermeden önce fark etmek.
- Başarısız işin kısa hata özetini ajana geri vermek.

## Avantajlar
- **Ana dalı korur:** test, değişiklik güncel dalla birleşmişken yapılıyor.
- **Hızlı deneme:** `git mq init` ve `hook install` ile başlanıyor.
- **Bekleme seçeneği var:** `submit --wait` sonucu ajana geri veriyor.
- **Kuyruk görülebilir:** `git mq ui` işleri ekranda gösteriyor.
- **Hazır klasör havuzu olabilir:** ajanların her görevde kopyayı sıfırdan kurmasını azaltmak için yeniden kullanılan çalışma ağaçları düşünülmüş.
- **Etki alanı sorulabiliyor:** `git mq impact`, değişikliğin hangi hedefleri sınaması gerektiğini ve iki dalın çakışıp çakışmadığını gösteriyor.
- **İşlem kaydı izlenebiliyor:** panoda beklemede, denemede, birleşti ve karantina ayrı duruyor; salt okunur ekran seçeneği de bulunuyor.
- **Hatalı durumlar biçimsel olarak sınanmış:** kuyruk, kiralama ve bölme kuralları Lean ile TLA+ modelleriyle inceleniyor. Bu, bütün programın kusursuz olduğu sözü değildir.

## Dezavantajlar
- **Testler varsayılan olarak yalıtılmaz:** gönderilen kod bilgisayarında senin yetkilerinle çalışır.
- **GitHub bağlantısı tamamlanmamış:** ekip deposunda hazır çözüm sayma.
- **Yerel engel aşılabilir:** hook sunucudaki dal koruması yerine geçmez.
- **Tek makineye bağlı:** bilgisayar kapanırsa kuyruk da ilerlemez.
- **İlk sürüm:** v0.1.0'da veri ve komutlar değişebilir.
- **Test kötü ise kuyruk da kötüdür:** yanlış sonuç kontrol edilmezse iki sorunlu değişiklik düzenli biçimde birleşir.
- **Yerel süreç sürekli gözetim ister:** disk dolması, uyuyan bilgisayar veya kilitlenen test, bütün ajanları tek noktada durdurabilir.
- **Yönetici ağaç kuralı alışmayı gerektirir:** proje, ana klasörü yalnız kuyruk için tutup işi ayrı çalışma ağacında yapmayı öneriyor.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **163** · Fork: **7** · Açık issue/PR: **1** · Son commit: [2026-12-29](https://github.com/stefanpenner/git-mq/commit/f0096a68a2bc5f470a73af02ed179961ff7fcf5b) · Son sürüm: [v0.1.0](https://github.com/stefanpenner/git-mq/releases/tag/v0.1.0) (2026-12-29) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/stefanpenner/git-mq)
- Değerlendirme (2026-12-30): **etkin** — v0.1.0 yayımlanmış, son değişiklik 29 Aralık 2026'da. Belgeler incelendi, depo üzerinde kuyruk çalıştırılmadı.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Yedekli küçük bir depoda biri başarılı, biri test bozan iki değişiklik gönder.
- **Senaryo:** Ajan akışı → **Nasıl kullanılır:** Ajanı ana dala göndermek yerine `submit --wait` kullanacak şekilde yönlendir.
- **Senaryo:** Yabancı kod → **Nasıl kullanılır:** Firecracker gibi ayrı ortam kurmadan testi çalıştırma.
- **Senaryo:** İlk kural → **Nasıl kullanılır:** Yapılandırmaya hızlı lint ile en önemli testi koy. Yalnız `echo ok` gibi komutla kuyruğun değeri ölçülemez.
- **Senaryo:** Çakışma denemesi → **Nasıl kullanılır:** Aynı işlevi değiştiren iki küçük dal hazırla. Biri geçtikten sonra diğerinin yeni ana dal üzerinde tekrar sınandığını kontrol et.
- **Senaryo:** Karantina → **Nasıl kullanılır:** Ajana yalnız hata sonucunu değil, bozulan commit'i ve yeniden çalıştırma komutunu ver. Karantinadaki değişikliği kendiliğinden ana dala alma.
- **Senaryo:** Bilgisayar kapanması → **Nasıl kullanılır:** İki iş beklerken süreci durdur ve yeniden aç. Kuyruğun kaybolmadığını ve aynı işin iki kez birleşmediğini gör.
- **Senaryo:** Uzak depo → **Nasıl kullanılır:** Yerel hook'a ek olarak GitHub'da doğrudan push'u kapat. Farklı bilgisayardan gönderilen işin kuyruğu aşamadığını dene.
- **Senaryo:** Yalıtım → **Nasıl kullanılır:** Dış katkı sınanacaksa ağsız ve kısa ömürlü yürütücü kullan. Ev klasörünü, SSH anahtarını ve bulut ayarını iş ortamına bağlama.
- **Senaryo:** Ajan bağlantısı → **Nasıl kullanılır:** `git mq mcp` ile kuyruğu ajana aç, ama ilk denemede yalnız test deposu kullan. Ajanın iş göndermesi ile ana dal kuralını değiştirmesi aynı yetki olmamalı.
- **Senaryo:** Pano → **Nasıl kullanılır:** Başkalarına göstereceksen `GIT_MQ_UI_READ_ONLY=1` ayarını kullan. İzlemek isteyen kişinin yanlışlıkla işi iptal etmesini önlersin.
- **Senaryo:** Hafta sonu özeti → **Nasıl kullanılır:** `git mq stats` sonucundan bekleme, hata ve karantina sayısını al. Çok sayıda karantina varsa yeni ajan eklemeden önce en sık bozulan testi düzelt.

## Alternatifler
- **GitHub Merge Queue** — Ekip GitHub kullanıyor ve planı destekliyorsa.
- **Mergify** — Bulutta kural ve kuyruk yönetimi istiyorsan.
- **bors-ng** — Kendi sunucunda sınanmış birleştirme yaklaşımını inceleyeceksen.
- **GitLab Merge Trains** — Ekip GitLab kullanıyor ve birleşme düzenini sunucuya bırakacaksa.
- **Trunk Merge** — Birkaç PR'ı yönetilen bir hizmette sıraya koyman yeterliyse.

## Karar özeti
- ✅ **Kullan:** Kendi makinende birkaç güvenilir ajanın değişikliğini testten geçirerek birleştiriyorsan.
- ❌ **Kullanma:** Dışarıdan gelen kodu yalıtımsız çalıştıracak veya hazır GitHub ekibi kuyruğu bekleyeceksen.
