# Claude-BugHunter — Claude Code'a hazır bilgi paketi: 88 güvenlik becerisi, 17 komut ve 681 açıklanmış rapor deseniyle yetkili bug bounty / dış red-team avcısı

**Repo:** https://github.com/elementalsouls/Claude-BugHunter · **Dil:** Python · **Lisans:** MIT (kod) + CC BY 4.0 (beceri/doküman içeriği)

## Ne işe yarar?
Claude Code (ve açık `SKILL.md` biçimini okuyan OpenCode, Codex CLI, Hermes Agent, AntiGravity) için hazır "ajan becerileri" paketi. 88 beceri, 17 slash komut ve 681 HackerOne raporundan damıtılmış desenle modeli web uygulaması avı, kurumsal dış yüzey (M365/Entra, Okta, VPN, vCenter, SharePoint) ve raporlama disiplinine sokuyor; konu anlatılınca ilgili beceri kendiliğinden yükleniyor. Tarayıcı değil: keşif, doğrulama kapısı (7 soru), kapsam zorlaması ve kanıt hijyeni sağlayan bir yöntem katmanı; ayrıca `cbh` CLI, `hunt` iskelet kurucu, HackerOne MCP ve Burp MCP entegrasyonu var.

## Kullanım alanları
- Web uygulama / API / GraphQL / OAuth / JWT / SSRF / IDOR gibi sınıflarda yapılandırılmış bug bounty avı
- Yetkili dış red-team işlerinde kurumsal kimlik ve çevre birimi zincirleri (M365, Okta, SSL-VPN, vCenter, SharePoint)
- Kendi uygulamanda OWASP odaklı güvenlik incelemesi + kanıt temizliğiyle rapor üretimi
- HackerOne/Bugcrowd/Intigriti program kapsamını `cbh scope import` ile `scope.md`'ye çekip kapsam dışına çıkmadan çalışma
- `hunt` / `cbh` ile görüşme klasörü, bulgu kaydı ve triyaj akışını standartlaştırma
- Codex/OpenCode gibi diğer ajanlarda aynı güvenlik bilgisini kullanma (`install.sh --all`)

## Avantajlar
- Olgun ve şaşırtıcı derecede kapsamlı: 59 web avı + 10 kurumsal platform + 7 raporlama + 5 keşif + 7 metodoloji becerisi; 681 açıklanmış rapor deseni (633'ü tek tek atıflı)
- Kurulum basit: `/plugin marketplace add elementalsouls/Claude-BugHunter` veya `pipx install claude-bughunter`; `cbh` Python ≥3.9, sıfır zorunlu bağımlılık
- Güvenlik ve disiplin ciddiye alınmış: kapsam kapısı fail-closed, 7 soruluk doğrulama kapısı, kanıt redaksiyonu, `leak-guard`/`skill-lint`/`runtime-tests`/`eval-harness` CI iş akışları; v2.1.1 dört GHSA düzeltmesini taşıyor
- Çoklu ajan uyumu: Claude Code dışında OpenCode, Codex CLI, Hermes Agent, AntiGravity hedeflerine tek komutla kurulum
- Topluluk ivmesi güçlü: 7,5 ayda 40,5 bin yıldız, 3,5 bin fork; 367 PR ve 88 issue açılmış, yazar aktif
- Lisans net ve kullanıcı dostu: kod MIT, içerik CC BY 4.0; üst kaynak becerileri yeniden dağıtmıyor, kaynaktan kuruyor

## Dezavantajlar
- "Tarayıcı değil": her komut ve isteği model çalıştırır; bağlam şişer, token maliyeti ve yanlış pozitif riski kullanıcıda kalır. 88 beceri + 17 komut + `cbh` + MCP'ler yeni kullanıcı için bunaltıcı, gereksiz bağlam tüketimi riski var
- Model korumaları sürtünme yaratır: Anthropic istismar/güvenlik araştırması isteklerini varsayılan olarak engelleyebilir; Opus 5'te bazı siber istekler Opus 4.8'e düşebilir. Yetkili iş için Cyber Verification Program kaydı öneriliyor (README'de açıkça uyarılmış)
- Kapsam dar: iç Active Directory saldırıları, C2, kalıcılık/yanal hareket, AV/EDR atlatma, iOS/donanım/RF/ICS ve ikili/kernel istismarı bilinçli olarak dışarıda
- `/hunt` ve 17 slash komut yalnızca Claude Code'da çalışır; diğer ajanlara yalnızca bilgi katmanı taşınıyor
- Hızlı büyüme bakım borcu üretiyor: açık 10 issue + 16 PR; `triage-validation` içindeki çelişkili kurallar (ör. #468, #469), 87/88 beceri sayısı tutarsızlığı gibi sorunlar ve v2.1.0 etiketinin GHSA düzeltmelerini içermemesi (#442) yakın zamanda yaşanmış
- İçerik kalitesi ve güncelliği büyük ölçüde yazarın CVE yenileme temposuna bağlı; resmi/güvenilir bir denetim kuruluşunun test raporu yok (doğrulamalar lab ve proje içi eval)

## Repo sağlığı
- **Veri tarihi 2026-12-23:** Yıldız: **40.463** · Fork: **3.517** · Açık issue/PR: **26** (10 issue + 16 PR; toplam 88 issue, 367 PR) · Son commit: **2026-12-23** · Son sürüm: **v2.1.1** (2026-12-15) · Son push: 2026-12-23 · Arşiv: hayır
- Değerlendirme (2026-12-23): **aktif** — son commit/push 2026-12-23; günde birden çok anlamlı değişiklik (20 Aralık'ta `hunt-crypto`), sürüm ve GHSA yanıtı hızlı; açık PR akışı canlı. Ancak 40 bin yıldıza göre küçük bir çekirdek ekiple yürüyor izlenimi veriyor, issue kuyruğunda gerçek hata bildirimleri birikiyor.

## Best practices
- **Senaryo:** Yeni başlayan veya tekrarlanabilir iş akışı isteyen bug bounty avcısı → **Nasıl kullanılır:** Önce eklenti olarak kur (`/plugin marketplace add elementalsouls/Claude-BugHunter`), `cbh scope import` ile hedefin kapsamını `scope.md`'ye çek; "acme.com'u test edeceğim, kapsam dışına çıkma" diyerek `/hunt` başlat.
- **Senaryo:** Kurumsal dış red-team işi → **Nasıl kullanılır:** `redteam-mindset`, `m365-entra-attack`, `enterprise-vpn-attack`, `cloud-iam-deep` becerilerine güven; `mid-engagement-ir-detection` ile SOC müdahalesini izle, çıktıyı `redteam-report-template` ile teslim et. İç AD aşamasını Impacket/BloodHound gibi ayrı araçlarla yürüt.
- **Senaryo:** Gürültüyü azaltmak ve yanlış pozitifleri kesmek → **Nasıl kullanılır:** Bulguyu submitten önce `triage-validation` 7 soruluk kapısına ve `bugcrowd-reporting` VRT derecelendirmesine zorla; kanıtı `evidence-hygiene` kurallarıyla redakte et. README'deki #468/#469 gibi çelişkili kural maddelerine güvenmeden önce sürüm notlarını oku.
- **Senaryo:** Claude dışı ajan kullanmak → **Nasıl kullanılır:** `bash scripts/install.sh --all --burp-mcp` ile becerileri Codex/OpenCode/Hermes/AntiGravity dizinlerine kopyala; slash komut beklemek yerine görevi doğal dille tarif et. Burp MCP'yi yalnızca yetkili laboratuvarda aç.
- **Senaryo:** Özel hijyen ve tekrarlanabilirlik → **Nasıl kullanılır:** `cbh`'yi `pipx` ile ayrı kur; yeni becerileri `skills/` altında `SKILL.md` standardına göre yaz ve repodaki `eval/` ile `engine/test_*.py` paketlerini çalıştırarak katkı ver.
- **Senaryo:** Kurumsal politika uyumu → **Nasıl kullanılır:** Çalışma öncesi yetki belgesini (engagement letter / program kapsamı) hazır tut, Anthropic Cyber Verification Program'a başvur ve `SECURITY.md`'deki yasakları ekiple paylaş.

## Alternatifler
- **PentestGPT** — akıl yürüten, oturum hafızalı uzun sınav/pentest otomasyonu isteyip 88 becerilik hazır kütüphaneye ihtiyaç duymuyorsan
- **HackingBuddyGPT** — kendi ortamında daha araştırma odaklı, otomatik yetki yükseltme deneyleri yapmak istiyorsan (Claude Code'a bağlı kalmadan)
- **nuclei / Burp Suite Pro (tarayıcılar)** — deterministik imza tabanlı tarama ve tekrarlanabilir CI taraması yeterliyse; model çıktısına bağımlı olmak istemiyorsan
- **Sade Claude Code + kendi `SKILL.md`'lerin** — 1-2 uzmanlık alanında kendi yöntemini kurmak, 40 bin yıldızlı paketin ağırlığını ve token yükünü taşımamak istiyorsan
- **Resmî Anthropic siber güvenlik araçları / CVP kılavuzları** — kurumsal uyum ve denetlenebilirlik öncelikliyse; topluluk paketi yerine resmi kaynak tercih ediyorsan

## Karar özeti
- ✅ **Kullan:** Yetkili bug bounty veya dış red-team işi yapıyorsan; Claude Code (veya Codex/OpenCode) kullanıyor, 88 becerilik hazır yöntem ve raporlama disiplinini sıfırdan kurmak istemiyorsan; token maliyetini ve kapsam sorumluluğunu üstlenebiliyorsan; MIT/CC BY lisansı senin için uygunsa.
- ❌ **Kullanma:** İç Active Directory, C2, kalıcılık veya AV/EDR atlatma gerektiren iç red-team işi yapıyorsan; yalnızca tarama/otomasyon aracı arıyorsan; Anthropic model korumalarıyla uğraşmak istemiyorsan; sıkı denetlenmiş, SLA'lı ve resmi bir güvenlik ürünü bekliyorsan; 88 becerinin bakımını ve hızlı değişen bilgi tabanını takip edemeyeceksen.
