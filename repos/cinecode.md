# cinecode — Claude Code / Cursor içinde çalışan, filmi kodla kare kare üreten ajan kiti

**Repo:** https://github.com/sarpstar/cinecode · **Dil:** Python (%82), HTML + JavaScript · **Lisans:** MIT

## Ne işe yarar?
Bir yapay zekâ kodlama ajanına (Claude Code veya Cursor) "kısa film yap" dediğinizde devreye giren bir beceri kiti. Ajan sizinle konuşup senaryoyu, planı ve görünümü belirler; sonra her kareyi kodla (Canvas 2D, three.js, WebGL) kurar, sesi Web Audio ya da ffmpeg ile tasarlar ve başsız Chrome'da kare kare yakalayıp size bitmiş bir MP4 verir. Görüntü üreten bir model yok: maliyet yalnızca ajanınızın token'ı ve bilgisayarınızın GPU'su.

## Kullanım alanları
- 30–60 saniyelik dikey sosyal medya açıklayıcıları (9:16, kinetik yazı, şema).
- Ürün ve lansman reklamları (9:16, 1:1, 16:9 sürümleri güvenli alanlarıyla).
- Müzik videosu: şarkının vuruş ızgarası ölçülür, kesmeler ölçülere, her söz satırına bir görsel.
- Belgesel tarzı anlatımlar: kendini çizen haritalar, sayaçlar, açık arşiv fotoğrafları (Wikimedia, NASA, müzeler).
- "Bunun gibi ama farklı": beğendiğiniz bir videonun biçimi ölçülür (kesme ritmi, palet, BPM) ve film o biçimle yeniden yapılır.
- Eğitim içeriği, konferans açılışı, jenerik gibi hareketli grafik işleri.

## Avantajlar
- **Gerçek ve tam bir üretim hattı:** 39 araç betiği (~13,6 bin satır). Python yalnızca standart kütüphane, Node 22 yerleşik modülleri, ffmpeg — `pip install` yok, kopyala-çalıştır. `--help` denemelerinde araçlar sorunsuz açıldı.
- **Ölçerek denetliyor, "güzel olmuş" demiyor:** `qc.py` açılış hareketini (kanca kuralı), sahne başına ses yüksekliğini, kontrastı, tekrarları ölçer; `make.py stills|draft|final` tek çağrıda render + master + kontrol yapar, finali −14 LUFS'a çeker.
- **Onay kapıları zorla:** Önce iki sahne kare olarak gösterilir, sonra düşük çözünürlüklü taslak, sonra final. "Göstermeden sorma" kuralını `guard.py` kancası mekanik olarak denetliyor.
- **Lisans hijyeni ciddi:** Her dış varlık `LICENSES.csv`'ye yazılır, filmin yanına video açıklaması için hazır bir künye dosyası bırakılır. Fontlar OFL/Apache/MIT/CC0; telifli referanslar yalnızca ilham, kareye girmiyor.
- **Ciddi bir bilgi tabanı:** 24 referans dokümanı (~2,5 bin satır: kamera sözlüğü, tipografi, ses tasarımı, kurgu, jüri kontrolü) + 60 hazır stil. Ajan yalnızca gereken bölümü okuyor.
- **Türkçe birinci sınıf:** README Türkçe varsayılan; Türkçe TTS seçenekleri (EMA Lightning, VoxCPM2, Ahenk), Türkçesi doğrulanmış fontlar, aksanlı harflere pay bırakan yazı yardımcıları.
- **Şeffaf:** Kodda telemetri/analitik izi yok; API anahtarı yalnızca isteğe bağlı dış ses için `~/.cinecode/keys.env`'de duruyor.

## Dezavantajlar
- **Çok yeni ve tek kişilik:** 3 Kasım 2026'da açıldı (5,9 günlük), 7 commit, tek yazar, tek sürüm etiketi bile yok. 7 açık issue/PR'nin hiçbirine henüz yanıt yazılmamış — hata düzeltme hızı hakkında kanıt yok.
- **Ajanınıza mahkûm:** Yalnızca Claude Code (kancalar için 2.1.295+) ve Cursor. Codex, Antigravity gibi adaptörler talep edilmiş, PR'lar açık bekliyor. Codex/Gemini CLI'da kit çalışır ama güvenlik kancaları devre dışı.
- **Her araç çağrısında çalışan kanca:** `PreToolUse: *` her komutta `node` ile `guard.py` çalıştırıyor — ajanınızın içinde klonladığınız repo kodu dönüyor. Bu hem gecikme hem güven yüzeyi; README'nin kendi deyimiyle guard "emniyet kemeri, kum torbası değil".
- **Donanım yükü:** Chrome + çalışan GPU + ffmpeg + Node 22 + Python 3. GPU yoksa render CPU'ya düşüyor ve bir film saatler alabiliyor; Film modunda film başına birkaç GB disk.
- **Windows'ta uçtan uca denenmemiş:** CI Windows ve Ubuntu'da koşuyor ama README bunu açıkça söylüyor; açık issue'ların ikisi doğrudan Windows hatası (capture.mjs'te `EBUSY`, init_film.py'de `PermissionError`).
- **Token ve oturum maliyeti:** 30–60 saniyelik bir film 100–250 ajan adımı; sohbet büyüdükçe her adım pahalılaşıyor ve ajan sohbeti bölmeyi öneriyor. Kalite büyük ölçüde hangi modele/ajana bağlı.
- **Görsel tavan:** Her şey kodla üretildiği için gerçekçi yüzler zayıf ("yakın planda yüzler en iyi stilize ya da siluet"), 3B sahneler bazen oyuncak/vektör görünümünde kalıyor.

## Repo sağlığı
- Son commit: **3 Kasım 2026** · Yıldız: **1.644** · Fork: 296 · Açık issue: **5** + 2 PR · Son sürüm: **yok**
- Açılış: 3 Kasım 2026 → günde ~279 yıldız (olağanüstü hızlı bir lansman), 168 dosya, ~13 MB (11 MB'ı tanıtım GIF'i).
- Testler: her push'ta Windows + Ubuntu'da GitHub Actions; macOS testleri değişiklikten önce elle.
- **Değerlendirme: aktif ama çok yeni.** Kod olgun, topluluk yeni; issue yanıt almadığı için "bakımda mı, sürdürülecek mi" sorusunun cevabı henüz yok.

## Best practices
- **İlk deneme:** Boş bir klasör açın, Hızlı mod + 30 sn + 9:16 isteyin. "İki sahneyi göster" adımında erken onay verin; 100–250 adımın çoğu revizyonda harcanıyor, ilk turda az revizyon en büyük tasarruf.
- **Reklam işi:** Film moduna girmeden Hızlı mod + "reklam & ürün" amacı seçin; marka rengini ve fontunu baştan net verin, üç oranı birlikte isteyin. Özgüllük testi filmin başka markaya uymasını engelliyor.
- **5 dakikayı aşan iş:** Film modunu kullanın ama tek sohbete sıkıştırmayın; `STATE.md` ile bölüm bölüm ilerleyin, her bölümü ayrı sohbette bitirin. Uzun filmde maliyet sohbet uzunluğundan geliyor.
- **Referansla çalışma:** Video linklerini `refs/links.txt`'e "film adı + dakika" olarak yazın, kendi çekimlerinizi `refs/` içine bırakın. Telifli malzeme yalnızca hava/ton olarak okunuyor, kareye girmiyor — bu yüzden "birebir aynısı" beklemeyin.
- **Maliyet ve güvenlik:** `tools/usage.py` ile sohbet başına token dökümünü izleyin, 160K'da yeni sohbet açın. Kiti ilk kez denerken kancaları kabul etmeden önce `scripts/hook.cjs` ve `scripts/guard.py`'ye bir göz atın; `keys.env`'i asla repoya koymayın.

## Alternatifler
- **Remotion** — ekibiniz React biliyorsa ve video üretimini kendi kod tabanınıza gömmek istiyorsanız; ajan yönlendirmesi ve hazır film akışı yok.
- **Manim / Motion Canvas** — matematik ve teknik animasyonda programatik kontrol cinecode'dan daha kesin; ama anlatı, ses ve onay akışını kendiniz kurarsınız.
- **HyperFrames (HTML → video)** — bu makinede kurulu, HTML sahnesini doğrudan videoya çeviriyor; ajan güdümlü, çok adımlı film üretimi istiyorsanız cinecode ile aynı rayda bir alternatif.
- **Runway / Kling / Sora** — gerçekçi insan, yüz ve fotoğrafik görüntü gerekiyorsa; cinecode bunu bilerek kodla yapmıyor.
- **Blender (Python API)** — gerçek 3B, ışık ve gölge gerektiğinde en esnek yol; öğrenme eğrisi ve render süresi çok daha ağır.
- **After Effects + şablon** — müşteriye gün bazında teslim sözü verdiğiniz, çıktının öngörülebilir olması gereken işlerde hâlâ en güvenli hat.

## Karar özeti
- ✅ **Kullan:** Claude Code/Cursor zaten günlük aracınızsa; kodla üretilen grafik/animasyon ağırlıklı içerik (açıklayıcı, reklam, müzik videosu, jenerik) yapıyorsanız; süreçte onay ve ölçülebilir kalite kontrolü istiyorsanız; Türkçe içerik ve Türkçe ses önemliyse.
- ❌ **Kullanma:** Gerçekçi insan yüzü ve fotoğrafik görüntü şart olan işlerde; Windows'ta ilk günden sorunsuz bir hat gerekiyorsa; tek kişilik, 6 günlük bir projeye üretim bağımlılığı kurmak istemiyorsanız; GPU'suz bir makinede uzun film çekecekseniz; ajan token maliyetini karşılayamayacağınız bir bütçeyle çalışıyorsanız.
