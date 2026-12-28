# claude-drawing-skill — Görüntü üretim modeli kullanmadan, Claude'un numpy + Pillow ile kod yazarak 83 farklı tarzda illüstrasyon ürettiği Claude Code skill'i

**Repo:** https://github.com/cloveric/claude-drawing-skill · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Midjourney/DALL·E gibi görüntü üretim modellerine hiç bulaşmadan, Claude Code'a sahneyi Python koduyla "çizdiren" bir skill ve hazır bir boyama kütüphanesi. 83 tarz var: su mürekkebi (水墨), suluboya, yağlı boya, ukiyo-e tahta baskı, vitray, Roma mozaiği, Art Deco, gölge oyunu, piksel art, çocuk kitabı illüstrasyonu gibi. Her tarzın `lib/` altında kendi modülü, `examples/` altında çalışır bir örneği ve `--stages` seçeneğiyle adım adım çizim kareleri (animasyon için GIF üretilebilir) var. Claude önce kompozisyonu planlıyor, sahne betiğini yazıyor, sonra görseli görüp her tarza özel hata listesine göre 2–4 tur düzeltme yapıyor.

## Kullanım alanları
- Blog yazısı, kitap/reels kapağı ve sunumlar için spot illüstrasyon üretmek (her tarz için hazır örnek betik var).
- Videoya "çizim adım adım oluşuyor" hissi verecek draw-on GIF'ler üretmek (`--stages` çıktısı kare kare kaydediliyor; repoda 91 örnek GIF var).
- Aynı sahnenin tohum (seed) değiştirerek tutarlı varyantlarını üretmek: aynı tohum = aynı görsel, marka/karakter tutarlılığı için birebir.
- GPU'suz, çevrimdışı ve API anahtarı/kota derdi olmadan lokalde görsel üretmek (sadece CPU'da numpy + Pillow).
- Kendi tarzını eklemek: her tarz `lib/<stil>.py` modülü + örnek betik düzeninde; `core.py` ve `inkpaint.py` ortak araçları veriyor.
- Poster, editoryal illüstrasyon, çocuk kitabı sayfası gibi tarzı bozulmadan tekrar üretilebilen işler.

## Avantajlar
- Deterministik ve yönlendirilebilir: kompozisyon, boşluk ve vurgu rengi kodla sabitlenir, modele "şansına bırakılmaz"; tohum aynıysa çıktı aynıdır.
- Maliyet ve altyapı sıfır: numpy + Pillow dışında bağımlılık yok, GPU/API anahtarı/kota yok, her şey çevrimdışı çalışıyor.
- Her tarzın örneği hazır ve hızlı: örneklerin çoğu ~0.3–10 saniyede render oluyor (bazı aşamalı kayıtlarda ~35 saniyeye çıkıyor).
- Süreç şeffaf: `--stages` her aşamayı PNG olarak kaydediyor, hem hata ayıklama hem animasyon için kullanılabiliyor; `SKILL.md` ve `docs/PRINCIPLES.md` düzeltme kontrol listelerini açıkça veriyor.
- MIT lisansı, 613 yıldız ve 73 fork ile Eylül 2026'da açılmasına rağmen hızlı benimsenmiş; dokümantasyon (STYLES/USAGE/GALLERY/GIFS) iki dilli ve örnek görseller tam boy sunuluyor.

## Dezavantajlar
- Hayal gücü kodlanmış 83 tarzla sınırlı: fotogerçekçi sahne, karmaşık gerçekçi insan yüzü gibi işler için görüntü üretim modelinin yerini tutmaz; yeni tarz = yeni modül yazmak demek.
- Bakım riski tek kişide: 45 commit'in tamamı tek geliştiriciden (commitlerde Claude Opus 5.5 ortak yazar), test ve CI yok, hiç release yayımlanmamış; son commit 2026-11-08.
- `requirements.txt` Pillow tabanını `>=10.0` tutuyor; açık issue #3, 10.0.0 sürümünde 86 güvenlik uyarısı olduğunu ve `>=13.0.0` düzeltmesini aktarıyor (taze kurulum üst sınırsız olduğu için güncel sürümü alır, ama dosya hâlâ eski sürüme izin veriyor).
- Repo ağır: ~170 MB (bunun çoğu JPG örnekler ve ~104 MB'lık GIF'ler); tam klon yerine sığ (shallow) klon düşünülmeli.
- Fontlar pakete dahil değil: başlıklı işlerde sistem CJK fontu otomatik bulunuyor ama Türkçe başlık için `INKPAINT_FONT` ile uygun fontun elle gösterilmesi gerekiyor; Latin el yazısı fontları da sistemde aranıyor.
- Claude Code'a göre tasarlanmış (`~/.claude/skills/` kurulumu ve tetikleyici cümleler); başka ajan harness'ında kurulum yolu ve tetikleme uyarlanmalı.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **723** · Fork: **90** · Açık issue/PR: **3** · Son commit: **2026-11-08** · Son sürüm: **yok** · Son push: 2026-11-08 · Arşiv: hayır
- Değerlendirme (2026-12-22): **bakımda** — son commit 2026-11-08, release yok; Eylül–Kasım arasındaki hızlı büyümenin ardından ~1,5 aydır sessiz.

## Best practices
- **Senaryo:** Reels/video için "adım adım çizilen" bir illüstrasyon → **Nasıl kullanılır:** `python3 examples/moon_river.py out.png --stages stages/` ile her aşamanın karesini alıp kareleri GIF'e çevirin (bkz. `docs/GIFS.md`).
- **Senaryo:** Aynı karakter/sahnenin tutarlı varyantları → **Nasıl kullanılır:** Sahne betiğinde tohumu sabitleyip yalnızca renk/kompozisyon parametrelerini değiştirin; aynı tohum aynı görseli verir, varyantlar birbirini bozmaz.
- **Senaryo:** Türkçe başlıklı bir kapak görseli → **Nasıl kullanılır:** Sistem fontunu `INKPAINT_FONT=/yol/font.ttf` ile açıkça gösterin; CJK fontu otomatik bulunsa bile Türkçe karakter desteği olan fontu kendiniz seçin.
- **Senaryo:** Claude Code'a kurulum → **Nasıl kullanılır:** Repoyu `~/.claude/skills/claude-drawing` konumuna klonlayıp `pip install -r requirements.txt` çalıştırın; repo ağır olduğu için `git clone --depth 1` yeterli.
- **Senaryo:** Yeni bir sahneye tarz uyarlamak → **Nasıl kullanılır:** `SKILL.md`'deki akışı izleyin: kompozisyonu planla, betiği yaz, render et, görsele bakıp o tarzın hata (failure-mode) listesini 2–4 tur uygula.

## Alternatifler
- **Görüntü üretim modelleri (Midjourney, DALL·E, FLUX vb.)** — Fotogerçekçilik veya kodda olmayan serbest bir hayal gücü gerekiyorsa bunları seçin; dezavantajı GPU/API maliyeti ve her üretimde farklı çıktı vermesi.
- **p5.js / Processing** — Vektör çıktı ve tam etkileşimli kod kontrolü isterseniz; hazır 83 tarz kütüphanesi yok, her şeyi sıfırdan kodlamanız gerekir.
- **ai-iso-skill / anatomy (bu arşivde)** — İşiniz tek tip çizimse (izometrik figür ya da makine diyagramı) daha odaklı skill'ler daha az yük getirir; genel illüstrasyon seti gerekiyorsa bu repo.
- **Kendi Pillow betikleriniz** — Tek bir basit şekil/grafik yeterliyse 83 modüllük kütüphane fazla gelir; ama tarz çeşitliliği ve aşama kaydı isterseniz bu repo hazır sistemi verir.

## Karar özeti
- ✅ **Kullan:** Kodla üretilmiş, tarzı belli ve tekrarlanabilir illüstrasyonlar (kapak, spot çizim, draw-on GIF) istiyorsanız, çevrimdışı/CPU çalışmak ve aynı tohumu aynı görseli vermesini istiyorsanız.
- ❌ **Kullanma:** Fotogerçekçi ya da tamamen serbest kompozisyonlu görseller gerekiyorsa; tek geliştiricili, testsiz ve releasesiz bir repoya üretim hattınızı bağlamak istemiyorsanız (önce Pillow tabanını güncelleyin).
