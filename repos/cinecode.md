# cinecode — kodlama ajanına "film çek" dedirten, her kareyi kodla üreten beceri kiti

**Repo:** https://github.com/sarpstar/cinecode · **Dil:** Python (%82) + HTML/JavaScript · **Lisans:** MIT

## Ne işe yarar?
Claude Code, Cursor ya da Codex gibi bir kodlama ajanına kurulan bir beceri (skill) kiti. "Kısa film yap" dediğinizde ajan sizinle konuşup planı, görünümü ve sesi belirliyor; sahneleri kodla (Canvas 2D, WebGL/three.js) kuruyor, başsız Chrome'da kare kare yakalayıp MP4 veriyor. Görüntü üreten bir model yok: maliyet yalnızca ajan token'ı ve makinenin GPU'su. Türkçe doğmuş, 25 günde 3 binden fazla yıldız almış bir proje.

## Kullanım alanları
- 15–60 saniyelik dikey açıklayıcı ve sosyal medya klipleri (Hızlı mod, tek `film.html`).
- Lansman ve reklam: marka rengi/fontu, alt üçte bir, üç oran (9:16, 1:1, 16:9) ve kapanış kartı.
- Müzik videosu: şarkının ölçü/vuruş ızgarası ölçülür, kesmeler ölçülere düşer.
- 5 dakikayı aşan YouTube/belgesel işleri: arşiv görseli, kendini çizen haritalar, dış ses, katmanlı ses.
- "Bunun gibi ama farklı": referans videonun biçimi (kesme ritmi, palet, BPM) ölçülüp film yeniden kurulur.
- Kendi çekiminizin kurgusu (Whisper ile kelime saatli döküm) ve kayıtlı formatla seri üretim.

## Avantajlar
- **Uçtan uca hat, gerçekten çalışıyor:** 39 betik (~13,6 bin satır), Python yalnızca standart kütüphane + Node 22 + ffmpeg. `pip install` yok, kopyala-çalıştır.
- **Ölçüyor, "güzel olmuş" demiyor:** `qc.py` ilk 2 saniyedeki hareketi, sahne başına ses yüksekliğini, kontrastı, tekrarları ölçüyor; `make.py` filmi −14 LUFS'a master ediyor.
- **Onay kapıları zorunlu:** plan → iki sahne karesi → taslak → en fazla 2 revizyon → final. Claude Code kancaları (`guard.py`) "göstermeden sorma" kuralını mekanik denetliyor.
- **Lisans hijyeni ciddi:** her dış dosya `LICENSES.csv`'ye yazılıyor, filmin yanına yapıştırmaya hazır `<film>-credits.txt` bırakılıyor; telifli referanslar yalnızca ilham, kareye girmiyor.
- **Ciddi bilgi tabanı:** 23 referans dokümanı (kamera sözlüğü, tipografi, ses, kurgu), 58 stil tarifi, 8 three.js görünüm, dört dilde README (Türkçe varsayılan).
- **Türkçe birinci sınıf:** Türkçe TTS seçenekleri (EMA Lightning, VoxCPM2, Ahenk), Türkçesi doğrulanmış fontlar, aksanlı harflere pay bırakan yazı yardımcıları.
- **Şeffaf:** telemetri yok; API anahtarı yalnızca isteğe bağlı dış ses için `~/.cinecode/keys.env`'de.

## Dezavantajlar
- **Tek kişilik ve katkı birikiyor:** 25 günde 13 açık PR var, birleşen PR sayısı **sıfır**; 2 PR yorumsuz kapatılmış. Son commit 12 Kasım, dış PR'lar 13–28 Kasım. "Hata ne kadar hızlı düzelir?" sorusunun cevabı henüz yok.
- **Bilinen, açık bug'lar:** `master_audio.py` ffmpeg 7.x'te `apad` yüzünden sonsuz bekliyor (#12, üç ayrı PR bekliyor); `capture.mjs --video` "done"dan sonra kapanmıyor (#20, dört PR); `sounds.py` Kenney indirmesi kırık (#6).
- **Windows'ta baştan sona denenmemiş:** CI Windows+Ubuntu'da koşuyor ama README açıkça söylüyor; açık issue'ların ikisi doğrudan Windows hatası (`EBUSY`, `PermissionError`).
- **Kancalar ajanınıza bağlı:** güvenlik kancaları yalnızca Claude Code'da (2.1.295+). Cursor/Codex/Antigravity'de kitin araçları çalışıyor, bekçi devre dışı — README bunu "önerilen ortam Claude Code" diye geçiyor.
- **Token ve oturum maliyeti:** 30–60 saniyelik film 100–250 ajan adımı; her adım tüm sohbeti yeniden okuyor, sohbet büyüdükçe adım pahalanıyor ve ajan sohbeti bölmeyi öneriyor.
- **Görsel tavan:** her şey kodla üretildiği için yakın planda yüzler en iyi stilize ya da siluet; 3B sahneler bazen vektör/oyuncak görünümünde kalıyor. Donanım da şart: GPU'suz render CPU'ya düşüyor, Film modu film başına birkaç GB disk istiyor.
- **Sürüm yönetimi yok:** release/tag yok, kurulum hep `main`'in ucundan. "cinecode'u güncelle" dediğinizde ne aldığınızın garantisi yok.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **3.571** · Fork: **582** · Açık issue/PR: **22** · Son commit: **2026-12-08** · Son sürüm: **yok** · Son push: 2026-12-08 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit 2026-12-08, 12 Kasım'dan sonraki ilk hareket; yıldız 3.338'den 3.571'e yükseldi, release etiketi hâlâ yok.

## Best practices
- **İlk deneme:** boş bir klasörde Hızlı mod + 30 sn + 9:16 isteyin. "İki sahne" kapısında erken onay verin — adımların çoğu revizyonda harcanıyor, ilk turda az not en büyük tasarruf.
- **Hata tuzağı (bugünkü main):** ffmpeg 7.x kuruluysa `master_audio.py` donabilir; açık PR #17/#18/#13'teki `apad` sınırını (`-t <süre>` / `atrim`) elle uygulayın ya da ffmpeg 6 kullanın. `capture.mjs --video` kapanmıyorsa PR #22'deki `process.exit` yamasını alın.
- **Müşteri/reklam işi:** Film moduna girmeden Hızlı mod + "reklam & ürün" seçin; marka rengini ve fontunu ilk mesajda verin, üç oranı birlikte isteyin. Özgüllük testi filmin başka markaya uymasını engelliyor.
- **5 dakikayı aşan iş:** tek sohbete sıkıştırmayın; `STATE.md` ile bölüm bölüm ilerleyin, her bölümü yeni sohbette bitirin ("STATE.md'den devam et"). `tools/usage.py` ile token dökümünü izleyin.
- **Referansla çalışma:** video linklerini `refs/links.txt`'e "film adı + dakika" olarak, kendi görsellerinizi `refs/` içine bırakın. Telifli malzeme yalnızca hava/ton olarak okunuyor — "birebir aynısı" beklemeyin.
- **Kurulum disiplini:** tek bir yere kurun (Claude Code için `~/.claude/skills/cinecode`), ajan iki kopya görmesin. `keys.env`'i asla repoya koymayın; kancaları kabul etmeden önce `scripts/hook.cjs` ve `scripts/guard.py`'ye bir göz atın.

## Alternatifler

- **[cinetic](https://star-signal.winternai.workers.dev/repos/cinetic/)** — Kısa bir proje tarifinden yola çıkarak filmle birlikte sonradan değiştirebileceğiniz kaynak kodu da üretir.
- **[openfilm](https://star-signal.winternai.workers.dev/repos/openfilm/)** — kodlama ajanını video ajanına çeviren, filmi HTML sayfaları ve düzenlenebilir film.html olarak yazan açık kaynak araç.
- **[motionmaxxing](https://star-signal.winternai.workers.dev/repos/motionmaxxing/)** — Bir kodlama ajanıyla hareketli grafik hazırlarken sahne düzeni ve animasyon zamanlaması konusunda tasarım rehberliği arıyorsanız.
- **[explainer-video](https://star-signal.winternai.workers.dev/repos/explainer-video/)** — Kodla seslendirmeli açıklayıcı video hazırlayan ajan becerisi.
- **[explainroo](https://star-signal.winternai.workers.dev/repos/explainroo/)** — yerel araçlarla anlatımlı video ve ürün demosu üreten kodlama ajanı iş akışı.
- **[hyperframes](https://star-signal.winternai.workers.dev/repos/hyperframes/)** — HTML/CSS ile yazılan sayfaları deterministik MP4 videoya çeviren açık kaynak, ajan-öncelikli video render framework'ü.

## Karar özeti
- ✅ **Kullan:** Claude Code günlük aracınızsa; kodla üretilen grafik/animasyon ağırlıklı içerik (açıklayıcı, reklam, müzik videosu, jenerik) yapıyorsanız; süreçte onay kapıları ve ölçülebilir kalite kontrolü istiyorsanız; Türkçe içerik ve Türkçe ses önemliyse.
- ❌ **Kullanma:** Gerçekçi yüz ve fotoğrafik görüntü şartsa; Windows'ta ilk günden sorunsuz hat gerekiyorsa; bakım garantisi (birleşen PR, sürüm etiketi, hata yanıtı) olmadan üretim bağımlılığı kuramıyorsanız; GPU'suz makinede uzun film çekecekseniz; ajan token bütçesi kısıtlıysa.
