# atel — Ajan oturumlarını proje bazında SQLite’a kaydeden araç

**Repo:** https://github.com/grahamhelton/atel · **Dil:** Go · **Lisans:** MIT

## Ne işe yarar?
atel, kodlama ajanının ne yaptığını proje klasöründeki SQLite dosyasına kaydeder. Pi, omp ve Codex'in bildirdiği istem, araç çağrısı, sonuç ve model kullanımını saklar. Oturum kapandıktan sonra zaman çizelgesine bakabilir, başarısız komutu bulabilir veya tekrarlanan işi betiğe dönüştürebilirsin. Bulut hesabı gerekmez.

Bir oturum olaylara bölünür: başladı, istem geldi, model kullanıldı, araç başladı, araç bitti. atel araç başlangıcı ile bitişini eşleyip "ne istedi, ne aldı?" sorusunu tek kayıt yapar. Aynı komut önce hata verip sonra düzeldiyse iki eylemi yan yana koyabilirsin. Geliştiricinin asıl amacı, ajanın elle bulduğu adımları sonradan güvenilir bir betiğe dönüştürmek.

Kurulumun tamamlanması kaydın başladığını göstermez. Pi'de proje eklentisine, Codex'te kancalara güvenmen gerekir. `atel sessions` ve ardından zaman çizelgesinde gerçek bir araç olayı görmek, çalıştığını doğrulayan ilk kanıttır.

## Kullanım alanları
- Derlemeden hemen önce yapılan değişikliği bulmak.
- Ajanın kullandığı araç parametrelerini incelemek.
- Sürekli aynı hatayı yapan talimatı düzeltmek.
- Güvenlik deneyinin yerel kaydını tutmak.
- Güvenlik denemesinde hangi komutun hangi sırayla çalıştığını göstermek.
- AGENTS.md değişikliğinden sonra hatalı araç kullanımının azalıp azalmadığına bakmak.
- Uzun oturumda başarılı olan komut dizisini ekip betiğine taşımak.

## Avantajlar
- **Yerel dosya:** veri proje içinde `.atel` klasöründe.
- **Olaylar eşleşir:** araç girdisi ve sonucu birlikte okunabilir.
- **Git'e karışmaz:** kurulum klasörü `.gitignore` listesine ekliyor.
- **İnceleme kapsamı sabitlenebilir;** lisans MIT.
- **Sıradan SQLite dosyası:** özel ekrana bağlı kalmadan veriyi başka SQL aracıyla sorgulayabiliyorsun.
- **İnceleme kendini saymıyor:** `atel scope create`, belirli oturumları ve bitiş anını sabitliyor. Raporu yazan ikinci ajan kendi işlemini analize karıştırmıyor.
- **Ajan kendi geçmişini okuyabiliyor:** kurulan küçük beceri, son oturumlarda zorlandığı araçları bulması için nereden başlayacağını anlatıyor.
- **Codex için ikinci yol var:** kanca yerine `codex exec --json` akışını `atel run` ile kaydedebiliyorsun.

## Dezavantajlar
- **Sırları olduğu gibi kaydedebilir:** istem, kaynak ve parola maskelenmiyor.
- **Eski kayıt silinmiyor:** disk ve gizlilik için takvimi sen belirlemelisin.
- **Tam bilgisayar kaydı değildir:** ajan bildirmediği eylemi atel de göremez.
- **Windows doğrudan desteklenmiyor** (#8); Go 1.25.8+ gerekir.
- **Birden çok omp oturumu iyi ayrılmayabilir** (#7); bakım 15 Aralık'ta durmuş.
- **Makineye özel yol taşıyabilir:** üretilen eklenti ve kanca dosyaları yerel klasör adlarını içeriyor. Git'e eklemeden önce okumalısın.
- **Kendi beyanını kaydeder:** ajan "test geçti" dediğinde atel cümleyi saklar; gerçek komut sonucu bulunmuyorsa bunu doğrulamaz.
- **Grafik arayüz yok:** yönetici veya geliştirici olmayan kişi terminal çizelgesini anlamakta zorlanabilir.
- **Kayıt boyutu zamanla artar:** uzun araç çıktıları ve kaynak parçaları aynı dosyada biriktiği için disk ile arama süresini izlemek gerekir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **254** · Fork: **29** · Açık issue/PR: **6** · Son commit: [2026-12-15](https://github.com/grahamhelton/atel/commit/ea29a4fff812169c3843ebdc605c0f29469c4d1e) · Son sürüm: yok · Son push: 2026-12-15 · Arşiv: hayır · [GitHub](https://github.com/grahamhelton/atel)
- Değerlendirme (2026-12-30): **durgun** — 12 Aralık 2026'da açıldı, sürüm yok. Belgeler ve kayıtlar incelendi, ajan kaydı alınmadı.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Sahte proje ve sırla dene, `atel timeline` içinde gerçek araç olayını gör.
- **Senaryo:** Hata inceleme → **Nasıl kullanılır:** Başarısız komuttan önceki üç aracı bul; aynı işi küçük betikle tekrarla.
- **Senaryo:** Saklama → **Nasıl kullanılır:** `.atel` klasörünü bulut yedeğinden çıkar, veritabanını haftalık sil veya şifreli arşivle.
- **Senaryo:** Kayıt kanıtı → **Nasıl kullanılır:** Ajana yalnız `date` komutunu çalıştır de. `atel actions` içinde argüman ve sonucu birlikte gördükten sonra gerçek işe geç.
- **Senaryo:** Sır denemesi → **Nasıl kullanılır:** Uydurma bir anahtar yazdırıp SQLite içinde ara. Aynen bulacağını gördüğünde klasör iznini ve yedek politikasını buna göre seç.
- **Senaryo:** Haftalık inceleme → **Nasıl kullanılır:** Son beş oturumda ikiden fazla tekrarlanan hatayı bul. Tek çözüm seç: talimatı netleştir, aracı düzelt veya küçük betik yaz.
- **Senaryo:** Kapsam dondurmak → **Nasıl kullanılır:** Sorun raporundan önce scope oluştur ve adını yaz. Yeni oturum eklenince aynı sonucun değişmesini engellersin.
- **Senaryo:** Paylaşım → **Nasıl kullanılır:** Bütün veritabanını gönderme. İlgili birkaç olayı dışa al, dosya yollarını ve müşteri verisini temizleyip ikinci kişiye okut.
- **Senaryo:** Temizlik → **Nasıl kullanılır:** Projeyi bitirince scope ve rapor dosyasını sakla, ham `.atel` kaydını belirlenen günde sil. Çöp ve yedekteki kopyayı da unutma.

İki projede aynı adlı dosyayı düzenleyin. Oturumu ararken sonuçların doğru çalışma dizinine bağlandığını doğrulayın.

## Alternatifler

- **[claude-mem](https://star-signal.winternai.workers.dev/repos/claude-mem/)** — ajan oturumlarını kaydedip AI ile sıkıştıran ve sonraki oturumlara ilgili bağlamı enjekte eden hafıza sistemi.
- **[agentmemory](https://star-signal.winternai.workers.dev/repos/agentmemory/)** — AI kodlama ajanlarına oturumlar arası kalıcı hafıza kuran yerel bellek sunucusu.

## Karar özeti
- ✅ **Kullan:** Pi, omp veya Codex oturumlarını yerelde inceleyip gizli veri saklamayı kendin yöneteceksen.
- ❌ **Kullanma:** Otomatik maskeleme, tam denetim kaydı veya Windows desteği gerekiyorsa.
