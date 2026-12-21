# dsh-superagent-prototype — tek GitHub deposuna bakan, yalnızca yetkili kişi veya yazılı kural isteyince iş yapan proaktif kodlama ajanı prototipi

**Repo:** https://github.com/deepseek-ai/dsh-superagent-prototype · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
DeepSeek Harness (DSH) için bir eklenti paketi (bundle) olarak yayınlanmış deneysel bir ajan: tek bir GitHub deposunu dinler, isteğe bağlı Feishu bağlanır. Yetkili bir kişi iş istediğinde ya da yazılı bir kural izin verdiğinde bir iş kaydı (Ticket) açar, işi kendi ajan oturumu ve çalışma dizininde yürütür, sonucu (ör. pull request) istemin geldiği konuşmaya yazar. İnsanın dikkatini en aza indirmeyi amaçlar: yalnızca bir kişinin müdahalesi gerektiğinde veya kullanılabilir bir sonuç çıktığında konuşur; web paneli yalnızca bekleyen insan işlerini listeler. README açıkça "araştırma prototipi, resmi DeepSeek ürünü değil" diyor; kodun büyük kısmı kodlama ajanları tarafından yazılmış.

## Kullanım alanları
- Bir depoda issue/PR/sohbet üzerinden gelen istekleri yarı otonom karşılayıp PR açan "her zaman açık" bakım ajanı denemek
- "Dikkat bütçesi" yaklaşımını (observe → auto kademeli yetkilendirme, politika sürümleme) kendi ajan sistemine örnek almak
- Router (kalıcı oturum, iş dağıtır) + Worker (izole oturum, tam araç seti) mimarisini incelemek ve kendi orkestrasyonuna uyarlamak
- Feishu/Lark üzerinden ekip sohbetinden tetiklenen kod değişikliği akışı kurmak (isteğe bağlı lark-cli botu)
- DSH profilini ayrı tutup web panelinden onay politikalarını, kaynakları ve çalışma dizinlerini yönetmek

## Avantajlar
- Net felsefe ve iyi yazılmış dokümantasyon: 9 numaralı belge (felsefe, alan modeli, yetkilendirme, çalıştırma, panel, kurulum, mimari, yemek kitabı) sırayla okunacak şekilde
- Güvenli varsayılanlar: `observe` modu önce "ne yapardı" kaydını tutar; botlar açık istek sayılmaz; otomatik merge kapalı; her iş kaydı kabul edildiği politika sürümünü taşır
- Kurulumu ajanınla yapma modeli: `SETUP.md` adım adım soru sorarak kurar; sürüm ve profil ayrımı düşünülmüş
- MIT lisansı, TypeScript, tek komutla `pnpm check` (tip kontrolü + test + build)
- 25 bin yıldız ve 3 bin fork ile hızlı topluluk ilgisi; fikir ve mimari tartışması için olgun referans

## Dezavantajlar
- Bakım sinyali zayıf: tek squash commit (31 Ekim 2026), o günden beri commit yok, sürüm etiketi yok, issue sekmesi kapalı (0 açık issue = geri bildirim kanalı yok)
- Üretime hazır değil: README "bug olabilir, stil tutarsız" diyor; yazıdaki bazı tasarımlar prototipte yok
- Güvenlik sınırı yok: worker'lar operatörün OS kullanıcısı olarak onaysız komut çalıştırır; engelli komut listesi varsayılan, ayrı OS hesabı şart
- Ağır kurulum ve bağımlılık: Node 22.19+/24+, pnpm, tmux, Python 3.8+, gh ≥2.48, ayrı GitHub ajan hesabı, DSH profili ve sabitlenmiş `@deepseek-ai/dsh@0.2.1-rc.3` (başka sürümler `engines.dsh` ile uyumlu olmalı)
- Yalnızca github.com (GitHub Enterprise desteklenmez); Feishu isteğe bağlı ama `lark-cli` ve ayrı uygulama gerektirir
- Model sağlayıcısı DSH profiline bağlı; diğer arka uçlar doğrulanmamış, topluluk geri bildirimi (HN gönderisi 9 puan, yorum yok) yıldız sayısının çok altında

## Repo sağlığı
- **Canlı (2026-12-21):** Son commit: 31 Ekim 2026 · Yıldız: **25.652** · Fork: 3.272 · Açık issue: 0 (issue sekmesi kapalı) · Son sürüm: yok (sürüm etiketi/release yok, package.json 0.1.0 private) · Son push: 3 Kasım 2026 · Oluşturma: 31 Ekim 2026
- Değerlendirme: **durgun** — tek commit'lik araştırma prototipi olarak yayınlanmış, ~7 haftadır yeni commit/sürüm yok; yıldız ve fork ilgisi yüksek ama aktif bakım veya sorun takibi görünmüyor.

## Best practices
- **Dikkat bütçesi ve yetkiyi ayırmak:** `000-philosophy.md` + `002-authorization.md`'yi (≈10 dk) oku, kendi triage botunda önce `observe` benzeri "kaydet ama uygulama" modu ekle → sonra izin listesini daralt.
- **İlk deneme:** throwaway (tek kullanımlık) bir depo ve yalnızca o depoya erişen ayrı bir GitHub ajan hesabı (`gh-agent` sarmalayıcısı) kur; gerçek kimlik bilgilerine erişemeyen ayrı bir OS kullanıcısıyla çalıştır.
- **Kurulumu ajana yaptırma:** Kendi kodlama ajanına "Read SETUP.md in this repository and set up dsh-superagent with me" dedirt; profil adını (`superagent`) kişisel DSH profilinle karıştırma, `stateDir`'i yedekle.
- **Kademeli açma:** Önce `observe` modunda bir hafta çalıştır, panelden "would accept" kayıtlarını incele, sonra `auto`ya geç; otomatik merge'ü küçük PR'lar ve baş commit'i kapsayan onay şartıyla sınırlı tut.
- **Güncelleme öncesi:** Sürüm etiketi olmadığı için commit hash'ini sabitle; `stateDir` yedeği al; profil oluşturma komutunu yükseltmede çalıştırma (mevcut `cordis.patch.yml`'yi siler).

## Alternatifler
- **Claude Code / Codex + GitHub Actions** — tek depoda proaktif ajan yerine olay tetiklemeli, olgun ve denetlenebilir otomasyon istiyorsan
- **OpenHands / SWE-agent** — açık issue'yu doğrudan PR'a çeviren, topluluk desteği ve sürüm geçmişi olan ajanlar arıyorsan
- **GitHub Copilot coding agent** — yönetilen, kendi altyapı derdi olmayan ve izin modeli hazır çözüm yeterliyse
- **Kendi router+worker orkestrasyonun (LangGraph, OpenAI Agents SDK vb.)** — yalnızca fikri (observe modu, politika sürümleme, tek router) alıp kendi yığınında uygulamak istiyorsan
- **Düz DSH / DSH harness** — sadece tek seferlik kodlama oturumları yetiyorsa, superagent katmanına gerek yoksa

## Karar özeti
- ✅ **Kullan:** Super-agent tasarımını (router/worker, dikkat bütçesi, observe→auto yetkilendirme) öğrenmek veya kendi ajanına örnek almak istiyorsan; riski düşük bir deneme deposunda, ayrı OS hesabı ve ayrı GitHub ajan hesabıyla deney yapmaya hazırsan.
- ❌ **Kullanma:** Üretimde kesintisiz çalışacak, düzenli bakım/sürüm ve sorun takibi beklenen bir ajan arıyorsan; kurulumu basit istiyorsan; worker'lara onaysız kabuk erişimi veremeyeceğin hassas bir depoda çalıştıracaksan; GitHub Enterprise veya DeepSeek Harness dışı bir model sağlayıcısı şartsa.
