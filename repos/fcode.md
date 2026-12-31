# fcode — Terminal ve masaüstünde aynı kodlama oturumunu sürdüren Rust aracı

**Repo:** https://github.com/ftooling/fcode · **Dil:** Rust · **Lisans:** AGPL-3.0-or-later

## Ne işe yarar?
fcode, terminal, masaüstü uygulaması ve kod düzenleyicisinden kullanılabilen yerel bir kodlama ajanıdır. Aynı oturumu farklı arayüzlerde sürdürür ve geçmişi bilgisayarında saklar. Kendi API anahtarını veya Ollama gibi yerel model sunucusunu bağlayabilirsin. Değişikliği geri alma, ayrı Git kopyasında deneme ve komutları yalıtma özellikleri vardır.

fcode bir arka plan hizmetiyle çalışır. Terminalde açtığın oturum bu hizmette durur; masaüstü uygulaması aynı kaydı alıp devam ettirir. Kod okurken her satırın kısa bir özetini tutar. Sen veya başka ajan o satırı sonradan değiştirdiyse, eski bilgiyle yapılan düzenleme reddedilir. Bu, yalnız dosya adına bakan bir düzenlemeden daha dikkatli bir yoldur.

`/swarm` komutu önce plan çıkarır, eleştirmen ajanına inceletir ve ardından işleri böler. Bunun ucuz veya her işte daha doğru olduğu varsayılmamalı. Tek dosyalık düzeltmede normal komut, birbirinden bağımsız modüllerde ise birkaç ajan daha anlamlı olabilir.

## Kullanım alanları
- Terminalde başlayan işi masaüstünde incelemek.
- Yerel modelle kod sorusu sormak.
- Riskli değişikliği ayrı çalışma ağacında denemek.
- Büyük işi birkaç ajana paylaştırmak.
- Yerel LM Studio modelinin gerçek depodaki sınırını görmek.
- Masaüstünde sohbeti sürdürürken işi eski terminal oturumundan kaybetmemek.
- Komut dosyasından tek seferlik kod inceleme çıktısı almak.

## Avantajlar
- **Sınır yoksa durur:** işletim sistemi yalıtımı başlayamazsa komut çalışmıyor.
- **Eski dosyayı ezmemeye çalışır:** okunan satırlar değişmişse düzenleme reddediliyor.
- **Geri alma ve deneme:** `/undo` ile `--worktree=try` var.
- **Çok platform:** Windows, macOS ve Linux; model seçimi geniş.
- **Okunan satır korunuyor:** satır özeti sayesinde dosya aynı isimde kalsa bile içeriğinin değiştiği fark ediliyor. İki ajanın aynı yeri düzenlemesi daha erken durur.
- **Hafif beklemede kalıyor:** proje kendi ölçümünde boş hizmet için yaklaşık 15 MiB bellek yazıyor; terminal kapanmışken bütün masaüstü uygulamasını tutması gerekmiyor.
- **Editöre bağlanabiliyor:** ACP desteği, bağımsız terminal ile tek bir kod düzenleyicisine bağlı kalma arasında başka yol sunuyor.
- **Bağlantı eksiği gösteriliyor:** `/connect` listesindeki henüz çalışmayan sağlayıcılar işaretleniyor; yalnız sayı büyük görünsün diye hepsi eşit anlatılmıyor.
- **Hızlı kontrol komutu var:** `fcode doctor`, dosya yeri, sağlayıcı anahtarı ve araçları ilk işten önce denetliyor.

## Dezavantajlar
- **WSL ve SSH oturumlarında yalıtım yok:** README bunu henüz desteklemediğini söylüyor.
- **Tüm dosya yazımında boşluk:** okunduktan sonra değişen dosyanın ezilmesini engelleme isteği hâlâ açık (#139).
- **Uzun iş yeniden başlamayı bütünüyle sürdüremez:** makine kapanması ve sağlayıcı sınırı desteği isteniyor (#148).
- **Paralel ajan pahalı olabilir** ve aynı işi tekrarlayabilir.
- **İmzalama tamamlanmamış;** Windows dosyasını SHA-256 ile doğrula. AGPL koşullarını ürüne katmadan önce incele.
- **7/7 test sınırlı kanıttır:** yedi kısa görevden tam başarı, büyük projede güvenilir çalışma oranı değildir.
- **Uzun oturumun önceki kararı kaybolabilir:** başka arayüzde sürdürmek, bütün komut çıktısının modele hâlâ gittiğini göstermez. Özeti ayrıca oku.
- **Sürüm hızlı değişiyor:** kısa sürede 1.0'dan 1.1 hazırlığına gelmiş. Ekipte farklı istemcilerin aynı oturumu bozup bozmadığını sınamalısın.
- **Boş kancalar hâlâ istek:** oturum ve klasör olaylarına özel eklenti kancası henüz tamamlanmamış; iş akışını varmış gibi tasarlama.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **362** · Fork: **12** · Açık issue/PR: **36** · Son commit: [2026-12-30](https://github.com/ftooling/fcode/commit/b16c47026ee0a52d87adc940c4e5ae440fe901b3) · Son sürüm: [v1.0.10](https://github.com/ftooling/fcode/releases/tag/v1.0.10) (2026-12-28) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/ftooling/fcode)
- Değerlendirme (2026-12-30): **çok aktif** — 17 Aralık 2026'da açıldı, 1.0.10 yayımlandı ve 1.1 hazırlanıyor. Belgeler ve kayıtlar incelendi, araç kurulmadı.

## Best practices
- **Senaryo:** İlk iş → **Nasıl kullanılır:** `fcode doctor`, sonra `fcode run --worktree=try` ile küçük bir hata düzelt ve farkı oku.
- **Senaryo:** Uzak makine → **Nasıl kullanılır:** SSH veya WSL'de ayrı kullanıcı ya da kapsayıcı kullan; fcode'un kendi sınırına güvenme.
- **Senaryo:** Paralel iş → **Nasıl kullanılır:** Dosyaları çakışmayan iki görev ver, model maliyetini tek ajanla karşılaştır.
- **Senaryo:** Hazırlık → **Nasıl kullanılır:** Önce `doctor` çalıştır ve sandbox satırını oku. "Yok" veya "başlayamadı" görürsen önemli depoda komut çalıştırmaya geçme.
- **Senaryo:** Tek değişiklik → **Nasıl kullanılır:** Yeni bir worktree içinde bir test düzeltmesi iste. Çıkan farkı kendin uygula ve `/undo` ile eski hâlin geri geldiğini ayrı kontrol et.
- **Senaryo:** İki arayüz → **Nasıl kullanılır:** Terminal ile masaüstünden aynı soruyu devam ettir. Mesajların sırası, seçilen model ve değiştirilen dosya aynıysa kritik işe geç.
- **Senaryo:** Birkaç ajan → **Nasıl kullanılır:** Birine yalnız arayüz, diğerine yalnız test dosyasını ver. Ortak yapılandırma dosyasını kimin değiştireceğini baştan belirle.
- **Senaryo:** Yerel model → **Nasıl kullanılır:** Aynı on görevde başarı ve bitme süresini büyük modelle karşılaştır. Hızlı ama yarım kalan yanıtı "ücretsiz çözüm" diye sayma.
- **Senaryo:** Windows indirme → **Nasıl kullanılır:** Uygulamanın yanındaki `SHA256SUMS.txt` özetini resmî sayfadan al. İmza henüz üretimde açılmadıysa yalnız simgenin fcode görünmesine güvenme.

## Alternatifler

- **[jcode](https://star-signal.winternai.workers.dev/repos/jcode/)** — Rust ile yazılmış, kaynak verimliliğine odaklı terminal AI coding agent harness'ı.
- **[lumo-code](https://star-signal.winternai.workers.dev/repos/lumo-code/)** — Terminalde veri maskeleme ve değişiklik inceleme sunan kod ajanı.
- **[a0lite](https://star-signal.winternai.workers.dev/repos/a0lite/)** — Python standart kütüphanesiyle çalışan terminal ajanı.

## Karar özeti
- ✅ **Kullan:** Aynı kodlama oturumunu birkaç arayüzde, kendi modelinle sürdürmek istiyorsan.
- ❌ **Kullanma:** SSH'ta zorunlu yalıtım, kusursuz uzun oturum veya serbest lisanslı gömülebilir çekirdek gerekiyorsa.
