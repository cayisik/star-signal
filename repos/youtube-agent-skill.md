# youtube-agent-skill — Claude için bir YouTube kanalını yöneten 11 beceri ve 6 bağımlılıksız Python aracı

**Repo:** https://github.com/Jakeschincariol/youtube-agent-skill · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Claude'a (Claude Code veya `/plugin` pazarı üzerinden) kurulan 11 hazır komut dosyası; bir YouTube videosunun senaryosunu 21 hook formülünden beş aday üretip puanlayarak yazar, başlık ve kapak metnini tek uyum olarak denetler, transkriptten kurgu karar listesi ve bölümler çıkarır, YouTube Studio izlenme eğrisi dışa aktarımını okuyup seyircinin tam hangi saniyede bıraktığını söyler, uzun videodaki Shorts'ları bulur ve nişindeki rakipleri kanal boyutuna göre değil kendi medyanına göre kaç kat aştıklarıyla sıralar. Arkasındaki altı Python betiği yalnızca standart kütüphaneyle çalışır; API anahtarı, kayıt veya bağlantı istemez. Hiçbir şeyi kendisi yayınlamaz, sonunda "yükle ya da değiştir" diye sorar.

## Kullanım alanları
- Tek bir fikirden senaryo çıkarmak: `/yt-script` beş hook üretir, `hookscore.py` ile puanlar, gövdeyi sahne notlarıyla yazar
- Başlık + kapak metnini birlikte tasarlamak ve kırpılma/tekrar/belirsizlik için `/yt-package` ile denetlemek
- YouTube Studio izlenme eğrisi CSV'sini `/yt-retention`'a verip ilk 15 saniyedeki kaybı ve düşüş anlarını transkriptle eşleştirmek
- Ham transkripti `/yt-edit` ile dolgu kelimeler, ölü hava ve tekrarlar için zaman kodlu kurgu listesine çevirmek
- Uzun videodan Shorts adayları çıkarmak (`/yt-shorts`) ve her biri için yeni açılış cümlesi yazmak
- Niş araştırması: `/yt-viral` + `swipe.py` ile her videonun kendi kanal medyanına oranına göre sıralama; `/yt-comment`, `/yt-seo`, `/yt-chapters`, `/yt-plan`, `/yt-audit` diğer görevler

## Avantajlar
- Bağımlılıksız ve ücretsiz: 6 Python aracı sıfır paketle çalışır, OAuth/API anahtarı istemez, MIT lisanslı
- Kurulumu kolay: ya `~/.claude/skills/` altına kopyala ya `/plugin marketplace add Jakeschincariol/youtube-agent-skill` + `/plugin install youtube-agent`
- Dürüst sınırlar: README, `hookscore.py`'nin 74 gerçek hook üzerinde kalibre bir sezgisel olduğunu, hit ile miss'i ayırmada zayıf kaldığını, etiketlerin neredeyse önemsiz olduğunu ve hiçbir sayının uydurulmadığını açıkça yazıyor
- Yüzeysel değil, çalışır kod: `hooks.json` 21 formülü örnek, başarısızlık modu ve regex deseniyle; her SKILL.md çıktı biçimi ve "yayınlama" kapısıyla yazılmış
- Kişiye özel ses profili: `templates/voice.md` ile "asla kullanmadığın kelimeler" gibi kısıtlar tüm becerilere enjekte ediliyor

## Dezavantajlar
- Tek seferlik yayın gibi görünüyor: repo 16 Eylül 2026'da tek commit ile açılmış, o günden beri (21 Aralık 2026) ne commit ne de merge edilmiş PR var; 175 açık issue'nun neredeyse tamamı spam/test başlığı
- Sürüm ve bakım güvencesi yok: hiç release yok, 37 PR'ın 0'ı birleştirilmiş; hata bildirimi yapılsa düzeltileceğine dair işaret yok
- Yıldız sayısı yanıltıcı olabilir: 10.867 yıldıza karşı 175 spam issue ve 2.857 fork, organik topluluktan çok viral tanıtım (X/YouTube) dalgasına işaret ediyor; issue #206 "AI tarafından geliştirildi" diye eleştirmiş
- İddia ile ölçek farkı: `/yt-viral` gerçek YouTube verisini kendisi çekmiyor, kullanıcının topladığı JSON'u okuyor; retention aracı da Studio'dan elle indirilen CSV'ye bağımlı
- Claude'a bağlı: beceriler Claude Code/Claude eklentisi için yazılmış; başka ajanlarda yalnızca SKILL.md metin olarak yapıştırılabilir, altı aracın entegrasyonu kaybolur
- Puanlama sezgisel: hook skorunun düşük olması yeniden bakma nedeni, yüksek olması izlenme garantisi değil; veri olmadan içerik üretme riski Claude'a bırakılan bir disiplin

## Repo sağlığı
- **Canlı (2026-12-21):** Yıldız: **10.867** · Fork: **2.857** · Açık issue/PR: **175** (çoğu spam) · Son commit: 2026-09-16 · Son sürüm: yok (release 404) · Oluşturulma: 2026-09-16 · Arşivlenmiş: hayır
- Değerlendirme: **durgun** — 10,8K yıldıza rağmen kurulumdan bir gün sonra bile güncelleme yok, tek commit, sıfır release ve sıfır merge edilmiş PR.

## Best practices
- **İlk kurulum:** Claude Code'daysan `/plugin marketplace add Jakeschincariol/youtube-agent-skill` + `/plugin install youtube-agent` de; global kopyalama `~/.claude/skills/yt-*` ise `templates/voice.md`'i doldurup `~/.claude/youtube/voice.md` yap. On dakikalık bu adım tüm çıktıların kalitesini belirler.
- **Senaryo akışı:** `hookscore.py --hook "..."` ile tek adayı dene, sonra `/yt-script` ile beş aday üret ve yalnızca en yüksek iki puanlıya odaklan; skoru izlenme tahmini gibi değil, yeniden yazma dürtüsü olarak kullan.
- **Retention teşhisi:** Studio'dan CSV indir → `python3 retention.py retention.csv --duration 600 --transcript transcript.srt`; önce "HOOK LEAK", sonra "CLIFFS", en son "SLIDE"a bak. İlk 15 saniye sağlıklıysa eksiği kurguda değil başlık/kapakta ara (`/yt-package`).
- **Devralmadan önce çatal:** Repo kurulumdan beri güncellenmediğinden kendi fork'unda düzeltmeyi yap; üst proje PR'ları birleştirmiyor, bu yüzden dosyalarını kendi kopyandan kullan.
- **Güven/sınırlar:** Üretilen script ve sayıları yayınlamadan önce elle doğrula; kurulumdan sonra `python3 skills/yt-script/hookscore.py --hook "..."` ve `python3 skills/yt-edit/deadair.py` gibi araçları iki gerçek çağrıyla çalıştığını test et.

## Alternatifler
- **Pratik olarak kendi çatalınız** — yukarıdaki 6 aracı ve SKILL.md'leri klonlayıp `~/.claude/skills/` altında tutmak; üst reponun bakımına güvenmek gerekmiyorsa
- **Kısa video/hook yazımı için doğrudan Claude/ChatGPT prompt'ları** — bağımlılık ve dosya yönetimi istemiyorsan, aynı 21 formülü kendi `CLAUDE.md` dosyana taşıman yeter
- **YouTube Studio'nun kendi analitikleri + `/yt-retention`'ın CSV'si** — izlenme eğrisi dışında Studio yeterliyse araç zaten sadece okuma yapıyor; ek gösterge toplamaya gerek yok
- **n8n / Make + YouTube Data API** — gerçekten otomatik yayınlama ve zamanlama istiyorsan; bu repo bilinçli olarak yayınlamaz
- **Diğer Claude beceri paketleri (ör. superpowers, agent-skills)** — yalnızca YouTube içeriği değil kod/yazılım iş akışı da arıyorsan

## Karar özeti
- ✅ **Kullan:** YouTube kanalı büyüten bir içerik üreticisiysen ve Claude Code ile senaryo/başlık/retention/kurgu hazırlığını hızlandırmak istiyorsan; MIT lisanslı, ücretsiz ve bağımlılıksız bir araç seti arıyorsan; ekstra özellikler için kendi çatalında bakım yapmaya razıysan.
- ❌ **Kullanma:** Bakımı düzenli, sürümü olan ve hata düzeltilen bir proje bekliyorsan; YouTube'a otomatik yükleme/zamanlama isteyen bir çözüm arıyorsan; Claude dışı bir ajanla altı Python aracının entegrasyonunu tam istiyorsan; 10,8K yıldızı topluluk onayı sanıp risk almadan üretime koymayı düşünüyorsan.
