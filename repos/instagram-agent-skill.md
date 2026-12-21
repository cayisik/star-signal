# instagram-agent-skill — Instagram hesabını yazan 13 Claude skill'i: 26 formüllük Reels hook skoru, süreli beat sheet, caption linter, swipe araştırması ve humanizer

**Repo:** https://github.com/Jakeschincariol/instagram-agent-skill · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Claude Code'a kurulan 13 skill (`/ig-reel`, `/ig-viral`, `/ig-caption` … `/ig-audit`) bir Instagram hesabının yazım işlerini yürütür: fikirden Reels senaryosu, nişte gerçekten işleyenlerin araştırması, caption, carousel, story, profil skoru, haftalık plan, yorum/DM taslakları ve yayın sonrası analiz. Hiçbiri Instagram'a girmez, hiçbir şey yayınlamaz; her skill kopyala-yapıştır bloğu üretir, basmak senin işin (onay kapısı tasarımın ta kendisi). Beş yerel Python aracı tamamen çevrimdışı çalışır: hook skorlayıcı, beat zamanlayıcı, caption linterı, humanizer çifti ve swipe sıralayıcı. API anahtarı, kayıt ve Instagram parolası gerekmez.

## Kullanım alanları
- Reels: bir fikir → 26 hook formülünden 3 aday, skorlanmış kazanan, konuşulan + ekrandaki metin, süreye vurulmuş beat sheet (çekimden önce).
- Niş araştırması: hesabın kendi medyanının kaç katını geçtiğine göre sıralanan swipe dosyası; ham izlenme değil outlier (ortalamadan sapma) kanıtı.
- Caption: akışta "… more" öncesi görünen 125 karakterin kutu önizlemesi, 5 hashtag sınırı (18 Aralık 2025'te Meta 30'dan 5'e indirdi) ve arama-terimi kontrolü.
- Profil (12 maddelik, 100 puanlık rubrik), haftalık plan, carousel/story ve tek uzun içerikten bir haftalık üretim (`/ig-repurpose`).
- Başkalarının gönderilerine yorum, kendi gönderinin altında reply triyajı, keyword DM ve iş birliği pitch'i taslakları.
- Kendi geçmiş gönderilerinin post-mortem'i: reach başına gönderme (send) gibi metriklerle neyi bırakacağına karar verme.
- Herhangi bir taslağı yayın öncesi machine fingerprint'ten (em dash, görünmez karakter, kalıp sözler) arındırma.

## Avantajlar
- **Gerçekten çalışıyor, gerçekten çevrimdışı:** 6 Python dosyası (1.466 satır) yalnız standart kütüphane kullanır, ağ çağrısı yok. README örnekleri birebir yeniden üretildi (hook 85.6 STRONG, 9.6 WEAK + "dealbreaker" gerekçesi).
- **Dürüst ölçüm, nadir görülen türden:** yazar 74 gerçek kısa-video hook'uyla test edip olumsuz sonucu README'ye yazmış: skorlayıcı kötü hook'u eliyor (AUC 0.83) ama aynı üreticinin hit/miss'ini ayıramıyor (AUC 0.56; 0.50 yazı turası). Formül sınıflandırıcı %8'den %49'a çıkmış, kalanında "bilmiyorum" diyor.
- **ToS'a saygılı tasarım:** `/ig-viral` kazıma (scraping) değil, kendi tarayıcında insan hızında okuma; hiçbiri Instagram'a sizin adınıza giriş yapmaz. Resmî Content Publishing API'nin neden skill ile verilemeyeceği açıkça anlatılır.
- **voice.md disiplini:** her skill `~/.claude/instagram/voice.md`'yi okur; sayı uydurmaz — kanıt yoksa taslak `{{your number}}` ile geri gelir. Sesli söylenecek metin için doğru kanca.
- **Somut, ucuz kontroller:** 125 karakterlik görünür pencere kutusu, 3 saniyeyi geçen hook ve 4 saniyeyi geçen beat bayrakları, loop'taki kelime tekrarı — soyut tavsiye değil, çalıştırılabilir lint.
- **Humanizer kapsamı dürüst:** görünmez Unicode karakterleri ve 154 kalıp sözü otomatik temizler; cümle şekli gerektirenleri (üçlü yapılar, "not just X, it's Y") regex'le bozmayıp işaretler. Yerel sezgisel panelin GPTZero vb. olmadığı yazılı.

## Dezavantajlar
- **Bakım yok:** repo 13 Eylül 2026'da aynı gün 2 commit ile açılmış, o günden beri (21 Aralık 2026 itibarıyla) push yok; release/tag yok (plugin.json'daki v1.0.0 yalnız manifest). Tek katkıcı (otobüs faktörü 1), 13.937 yıldıza karşın 68 açık issue + 28 açık PR, kapatılan issue yalnız 4. Tracker'ın çoğu gürültü ("Karan Bhai", "Telangana Create YouTube"…) ama gerçek düzeltmeler de yanıtsız bekliyor.
- **Ana dalda doğrulanmış hatalar:** humanizer, ücretli ortaklık (@handle) içeren satırda handle'ı slop sözlüğüne kurban eder — denendi: `@iconic.example` → `@known.example`. Kapanış klişesi silinince sarkan bağlaç kalır: "Stop scrolling and follow for more!" → "And!". Slop sözlüğündeki hashtag ipucu hâlâ "LinkedIn stopped rewarding the wall" diyor (kardeş repodan kopya). `swipe.py` rakam dışı her şeyi sildiği için Instagram'ın "1.2M / 48.3K" gösterimini 12 / 483 okur — outlier sıralaması sessizce bozulur.
- **Kurulum yol hatası:** dört skill'in talimatları çıplak `python3 hookscore.py …` yazar; Claude Code skill klasöründe değil çalışma dizininde çalıştığı için global/plugin kurulumunda bu komutlar bulunamaz (açık PR #92 ve issue #46). Tam yolla çalıştırmak gerekir; Claude sohbetine tek SKILL.md yapıştırmak da beş aracı kaybettirir (README söyler).
- **Hook skoru kazanan seçmez:** yazarın kendi verisiyle AUC 0.56. Değeri zayıf hook'u ucuza öldürmekte; iki iyi aday arasında seçim yine senin retention (izleyici tutma) grafiğinle olur. Ölçümün kendisi Instagram'dan değil YouTube Shorts'tan (74 hook) ve ölçüm betiği repoda yok — yeniden üretilemez.
- **Test yok, doküman çabuk eskir:** ana dalda test dosyası yok (testler yalnız birikmiş açık PR'larda). Yazarın itirafıyla hashtag sınırı repo yazılırken 30→5 değişti; 125 karakter penceresi gibi platform sayıları da Instagram değiştirirse bayatlar.
- **İngilizce merkezli:** 26 hook formülü, 154 sözlüklü slop listesi ve skorlayıcı İngilizce konuşma varsayar; Türkçe üreticide `slop.json` ve `hooks.json` elle uyarlanmadan skorlar anlamsızlaşır.

## Repo sağlığı
- Canlı (2026-12-21): Son commit: **13 Eylül 2026** (`d03c56b`, toplam 2 commit) · Yıldız: **13.937** · Fork: **2.217** · Açık issue/PR: **96** (68 issue + 28 PR; kapatılan issue 4) · Son sürüm: **yok** (GitHub release/tag yok; plugin v1.0.0)
- Değerlendirme: **durgun / tek seferlik yayın** — GitHub API'de `archived: false` görünüyor (arşiv bayrağı kapalı) ama 13 Eylül'den beri tek push/commit yok, issue/PR yanıtı yok; fiilen arşivlik. 28 dosya (13 SKILL.md, 6 Python aracı, hooks/rubric/slop JSON'ları, voice şablonu, manifest), ana dalda test yok

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Önce `templates/voice.md`'yi `~/.claude/instagram/voice.md` olarak kopyalayıp doldur (veya kendi 3 Reels'ini gönderip "voice.md'mi yaz" de); kanıt/sayı bölümünü boş bırakma, yoksa her taslak `{{your number}}` döner.
- **Senaryo:** Çekim öncesi hook seçimi → **Nasıl kullanılır:** Tam yolla çalıştır: `python3 skills/ig-reel/hookscore.py hooks.txt`. En yüksek skor 50'nin altındaysa çekme, yeni hook yaz; ama 80'lik iki adaydan birini skorla seçme — kazananı retention kararın verir (AUC 0.56 uyarısı).
- **Senaryo:** Senaryoyu süreye vurmak → **Nasıl kullanılır:** `python3 skills/ig-reel/beats.py script.txt --target 30`; 3 saniyeyi geçen hook'u kısalt, 4 saniye üstü beat'i böl/görselle, son satırda hook'taki bir kelimeyi tekrarla (loop). Kısa çekmek genelde doğru (araç da öyle söyler).
- **Senaryo:** Caption yayınlamadan → **Nasıl kullanılır:** `python3 skills/ig-caption/caption.py caption.txt --keywords "…"` çıktısındaki WHAT THE FEED SHOWS kutusuna bak; ilk satır 125 karakterde ortadan kesiliyorsa ilk cümleyi kısalt, hashtag'i 5'te tut, tek CTA bırak.
- **Senaryo:** Niş araştırması → **Nasıl kullanılır:** Kendi boyunun ~10 katı içinde 10 hesap × 12 Reels'i insan hızında elle topla, TSV'ye düz tamsayı yaz (1.2M yazma, bug: 12 okunur); `swipe.py`'yi çalıştırıp yalnız 3x üstü outlier'ların formülünü kopyala, videosunu değil. Ayda bir tekrarla.
- **Senaryo:** Humanizer sonrası → **Nasıl kullanılır:** `python3 skills/ig-human/humanize.py draft.txt --report` çıktısını mutlaka oku: sarkan "And!" ve handle/disclosure değişimi gibi kenar hataları geçebilir; `detect.py before.txt after.txt` ile farkı gör ama skoru garanti sanma — dış testte temizlenmiş taslak hâlâ FLAGGED kaldı.

## Alternatifler
- **sergebulaev/instagram-skills** (~1.058★, MIT, aktif) — Claude Code + Codex istiyorsan veya Publora ile (üçüncü parti servis üzerinden) yayınlama opsiyonunu; Jake'in seti yazmakla sınırlı.
- **postzen-dev/instagram-agent-skill** (~119★) — aynı setin PostZen bağlı hâli; gerçek yayın/yorum/DM/analytics istiyorsan, karşılığında servis hesabı + Business/Creator hesabı gerekir.
- **Jakeschincariol/linkedin-agent-skill** (aynı yazar) — platform LinkedIn ise; 21 formüllü hook + aynı humanizer deseni.
- **Meta Content Publishing API (resmî)** — otomatik yayın gerçekten şartsa doğru yol bu; Meta geliştirici uygulaması, bağlı Page ve uygulama onayı ister, hiçbir skill bunu sizin için veremez.
- **Buffer / Later / Metricool gibi zamanlayıcılar** — işin yalnız planlama/zamanlama ise yazım skill'ine gerek yok; içerik üretimini ayrıca yaparsın.

## Karar özeti
- ✅ **Kullan:** Claude Code'un var (ücretli plan), Reels/caption üreten tek kişilik bir hesabın var ve istediğin şey zayıf hook'u çekimden önce öldürmek, beat/caption lint'i ve swipe araştırması ise. voice.md'yi doldurup her çıktıyı kendin okuyarak basıyorsan değerli.
- ❌ **Kullanma:** Otomatik yayın/yorum/DM botu, "viral hook garantisi", skorla kazanan seçme, aktif bakım/release veya Türkçe hazır formül beklentin varsa. 13.9k yıldız hype'ı; ana dal 3 aydan uzun süredir durgun ve PR'lardaki düzeltmeler (yol, disclosure, sayı ayrıştırma) henüz birleşmemiş.
