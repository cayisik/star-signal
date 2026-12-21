# replica-skill — Bir uygulamayı inceleyip özelliklerini sıfırdan yeniden kuran 11 Claude skill'i

**Repo:** https://github.com/Jakeschincariol/replica-skill · **Dil:** Python (yardımcı araçlar) · **Lisans:** MIT

## Ne işe yarar?
Claude Code için yazılmış 11 parçalı bir "uygulama klonlama" hattı: `/replica-recon` hedef uygulamanın ekranlarını, akışlarını ve veri modelini çıkarıyor; `/replica-architect` stack ve şemayı planlıyor; `/replica-design` tasarım sistemini yeniden kuruyor; `/replica-build` ekran ekran inşa ediyor; `/replica-backend` auth/ödeme ekliyor; `/replica-test` Playwright testleri yazıyor; `/replica-diff` parite skoru veriyor; `/replica-entrepreneur` gerçek kullanıcı yorumlarını okuyup fark yaratacak düzeltmeleri çıkarıyor; `/replica-brand` yeniden markalıyor; `/replica-launch` ve `/replica-deploy` yayına alıyor. Fikir basit: özellikleri ve akışları öğren, kodu/sanatı/markayı kopyalama, kendi ürünün olarak yeniden yaz ve sat. Skill'ler bir `replica/` klasöründe zincirleme dosya üretiyor; her biri tek başına da çalışıyor.

## Kullanım alanları
- Var olan bir akıştan öğrenerek hızlı MVP/prototip çıkarmak (ör. randevu planlama, davet/anket araçları).
- Ürün keşfi: hedef uygulamanın ekran envanteri, veri modeli ve özellik matrisini çıkarmak.
- Rakip analizi: kullanıcı şikâyetlerini yorumlardan toplayıp konumlandırma açısı üretmek.
- Tasarım sistemi çıkarımı: ekran görüntüsünden renk/tipografi/boşluk token'ları üretmek.
- Teknik borç temizliği: kendi klonunda orijinalin adı/domaini/rengi kaldı mı diye taramak (`sweep.py`).
- Ajan iş akışı örneği: Claude Code plugin yapısı, çok adımlı skill zinciri ve stdlib Python araçları öğrenmek.

## Avantajlar
- **Uçtan uca ve ücretsiz:** recon'dan deploy'a 11 adım, MIT lisanslı, API anahtarı/signup yok; plugin olarak veya klasör kopyalayarak kuruluyor.
- **Araçlar gerçekten çalışıyor:** 6 stdlib Python aracı (imgdiff, parity, reviews, contrast, sweep, listing), toplam ~2.250 satır; 57 test yerelde geçiyor (Python 3, <1 sn), ağ erişimi yok.
- **Net çıktı sözleşmesi:** her adım `replica/` altında dosya üretiyor (`recon.md`, `features.csv`, `tokens.json`), sonraki adım onu okuyor; parite skoru ve eksik listesi somut.
- **Marka/telif farkındalığı:** rebranding zorunlu, `sweep.py` deploy'u orijinalin adı/domaini/rengini bulursa blokluyor; deploy öncesi preflight var.
- **Dürüst sınırlar:** "perfect clone yok", karmaşık uygulama haftalar/aylar sürer, recon önce gerçekçi boyut tahmini veriyor; yorum alıntıları link zorunlu, uydurma yasak.
- **İyi paketleme ve güçlü topluluk ilgisi:** marketplace/plugin manifesti, 39 dosya, tek sayfalık net README, örnek çıktılar; 12,7 bin yıldız, 2,3 bin fork.

## Dezavantajlar
- **Bakım durdu, resmî arşiv yok:** tek commit (3 Ekim 2026), 79 gündür güncelleme yok, sürüm yok; 43 açık issue ve 18 açık PR birikmiş, hiçbiri birleştirilmemiş. GitHub API'ye göre repo arşivli değil (`archived: false`), yani "arşivlendi" işareti doğru değil — sadece terk edilmiş görünüyor. Geliştirici aynı dönemde `seed-skill`, `closer-skill`, `console-skill`, `hunter-skill` gibi başka skill repoları açmış — seri yayın stratejisi, bu repoda destek yok.
- **Plugin kurulumu hâlâ bozuk:** `/plugin install` başarılı görünüp "Path escapes plugin directory" ile yüklenmiyor (issue #18, 30 Ekim, hâlâ açık); düzeltme PR'ları birleşmemiş. Belgelendirilen kurulum yolu bugün çalışmıyor; klasör kopyalama gerekiyor.
- **Hukuki risk yüksek:** "clone any app" ticari klon demek; telif (arayüz/metin/görsel), trade dress, marka, patent ve platform sözleşmeleri riski kullanıcıda. README "avukata danış" diyor ama araçlar bunu teknik olarak garanti etmiyor; "clean-room" iddiası AI ile üretilen kodda tartışmalı.
- **ToS ve scraping gri alanı:** yorumlar ve App Store/G2/Capterra sayfaları "insan hızında okuma" ile toplanıyor; resmî API/RSS dışında toplu okuma sitelerin şartlarını ihlal edebilir. Hesap sözleşmesi rekabet amaçlı kullanımı yasaklıyorsa skill yalnızca kamuya açık kaynaklara düşüyor — ki bu çoğu zaman yetersiz.
- **Yorum kalitesi/uyum:** issue listesinde spam ve alakasız kayıtlar var; bir kullanıcı Grok 4.7'nin skill'i reddettiğini bildirdi (#40, 14 Kasım, açık) — model/araç uyumluluğu garanti değil.
- **Derinlik sınırlı:** 11 SKILL.md toplam ~1.130 satır (ortalama ~100 satır). Recon ekran görüntüsü ve kullanıcının kendi hesabıyla sınırlı; backend/güvenlik/ölçek adımları bir üretim uygulaması kurmaya yetmez.
- **Klon kalitesi modele bağlı:** "her uygulamayı klonlar" pazarlama iddiası; spreadsheet/müzik kataloğu gibi şeyler açıkça kapsam dışı. Parite skoru ve imgdiff yardımcı sinyal, kabul testi değil.
- **App Store/Play riski ve ekosistem teşviki:** "copycat" reddi (App Store 4.1) ve marka şikâyeti olasılığı; `listing.py` bunu kısmen kontrol ediyor, garanti etmiyor. opusjake.ai ve diğer skill'lere trafik çeken bir vitrin; ücretsiz kalacağının garantisi yok.

## Repo sağlığı
- **Canlı (2026-12-21):** Yıldız: **12.688** · Fork: **2.311** · Açık issue: **43** (PR dahil 61) · Açık PR: **18** (birleşmiş: 0) · Son commit: **3 Ekim 2026** · Son sürüm: **yok** · Arşivli: **hayır** (`archived: false`) · Depo boyutu: 66 KB
- Değerlendirme: durgun — arşivlenmemiş (API'de `archived: false`) ama 79 gündür tek commit'te donmuş, hiçbir PR birleşmemiş; yıldız ve fork ilgisi yüksek, bakım yok.

## Best practices
- **Senaryo:** Kurmak → **Nasıl kullanılır:** Bugün `/plugin install` güvenilir değil; `git clone` sonrası `cp -r replica-* ~/.claude/skills/` ile kopyala. Claude Code dışındaysan tek bir `SKILL.md`yi sohbete yapıştır (Python araçları olmadan çalışır).
- **Senaryo:** Hukuki ön kontrol → **Nasıl kullanılır:** Klonlamadan önce hedefin ToS'unu, telif/marka durumunu ve patent riskini kontrol et; "kendi ürünün" olarak yeniden markala, orijinalin ekran görüntülerini repoya koyma, `sweep.py` temiz çıkmadan deploy etme.
- **Senaryo:** Kapsamı daraltmak → **Nasıl kullanılır:** "Tüm X" yerine ödeme yapılan çekirdek akışı seç (ör. randevu alma); recon'da ekran sayısını ve akışları yazılı hâle getir, `features.csv`de must/should/could ayır.
- **Senaryo:** Yorum analizi → **Nasıl kullanılır:** Resmî API/RSS (Apple customer reviews RSS, HN Algolia, Reddit API) veya elle toplanan CSV kullan; her satıra URL ekle; `reviews.py` linki olmayan satırı zaten atıyor, 3'ten az yorumlu temaları "thin" işaretliyor.
- **Senaryo:** Yayına hazırlık → **Nasıl kullanılır:** `/replica-diff` must-have'ler tamamlanmadan deploy etme; `/replica-deploy` preflight'ı (test, parite, sweep, listing) geçmeden yayına alma; App Store/Play "copycat" kurallarını ayrıca kontrol et.
- **Senaryo:** Bakım → **Nasıl kullanılır:** Repo güncellenmediği için fork'la; #18 ve #10 düzeltmelerini kendin uygula veya açık PR'ları incele; sürüm pinle.

## Alternatifler
- **Sıfırdan kendi ürününü yapmak** (Claude Code + normal spec) — hukuki risk yok, daha yavaş ama temiz.
- **v0 / Lovable / Bolt** — UI prototipini hızlı çıkarmak; klon değil, kendi tasarımın.
- **ShipFast / create-t3-app** — auth, ödeme, landing gibi SaaS iskeleti; klonlama yok.
- **Açık kaynak klonlar (Cal.com, Documenso, Plausible)** — lisanslarına uygun şekilde kullan; hazır ve olgun.
- **AppFollow / G2 / Sensor Tower** — yorum ve pazar analizi; `replica-entrepreneur`ın manuel hali.
- **Marka/patent vekili** — ticari klonda zorunlu adım; araçların yerini tutmaz.

## Karar özeti
- ✅ **Kullan:** Claude Code ile hızlı MVP/prototip çıkarıyorsan; bir uygulamanın akışlarını öğrenip kendi niş ürününü kurmak istiyorsan; recon/parite/yeniden markalama disiplini hoşuna gidiyorsa; hukuki riski bilinçli üstleniyorsan; skill mimarisini örnek alacaksan.
- ❌ **Kullanma:** Birebir kopya veya "hızlıca sat" planı yapıyorsan (telif/marka/ToS riski); kurumsal uyum gerekiyorsa; plugin kurulumunun sorunsuz olmasını bekliyorsan; bakım ve destek arıyorsan (79 gündür güncelleme yok); üretim kalitesinde backend/güvenlik bekliyorsan; review sitelerini kazımak istiyorsan.
