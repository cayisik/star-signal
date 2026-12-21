# grok-build — SpaceXAI'nin (eski xAI) Rust ile yazılmış, tam ekran TUI'lı terminal kodlama ajanı ve ajan çalışma zamanı

**Repo:** https://github.com/xai-org/grok-build · **Dil:** Rust · **Lisans:** Apache-2.0

## Ne işe yarar?
Grok Build (`grok`), SpaceXAI'nin terminal tabanlı yapay zekâ kodlama ajanıdır: kod tabanını anlar, dosya düzenler, shell komutu çalıştırır, web'de arar ve uzun süren işleri yönetir. Aynı ajan üç yüzeyde çalışır — etkileşimli tam ekran/mouse destekli TUI, script/CI için headless mod ve editörlere gömülmek için ACP (Agent Client Protocol). Bu repo, `grok` CLI/TUI'sinin ve ajan çalışma zamanının Rust kaynağını içerir; kod, şirketin kapalı monorepo'sundan dönemsel olarak buraya senkronlanır.

## Kullanım alanları
- Repoda etkileşimli ajanla çalışmak: plan çıkarma, kod düzenleme, komut çalıştırma, checkpoint'lerle geri alma
- Headless modda (`grok -p`) script ve CI pipeline'larında tek seferlik görevler çalıştırmak
- ACP üzerinden uyumlu editörlerde (örn. Zed) ajanı editörün içinde kullanmak
- `~/.grok/config.toml` ile kendi modelini (yerel/Ollama dahil herhangi bir model) tanımlayıp aynı model seçiciden kullanmak
- Mevcut Claude Code / Codex oturumlarını ve ayarlarını (AGENTS.md, hooks, skill'ler, MCP sunucuları) yeniden kurulum yapmadan sürdürmek
- Paralel subagent'larla araştırma + uygulama + gözden geçirme işlerini aynı anda yürütmek

## Avantajlar
- Gerçekten açık kaynak: Apache-2.0 lisanslı, okunabilir Rust kaynağı; ajan döngüsü, bağlam kurma ve araç çağrıları şeffaf
- Yerel-first çalıştırılabilir: kaynağı derleyip kendi çıkarımınla (local inference) hesap açmadan kullanabilirsin
- Çok yönlü yüzey: TUI + headless + ACP aynı kod tabanından
- Uyumluluk bahsi: AGENTS.md/CLAUDE.md, hooks, skill'ler, MCP ve rakip oturumları kutudan çıktığı gibi okur
- Plan modu düzenlemeyi onay bekletir, adımlar tek tek yorumlanabilir; subagent'lar paralel ve kendi worktree'leriyle çalışır
- Uygun giriş fiyatı: sınırlı ücretsiz deneme, Plus $8/ay'dan başlıyor (xAI/X aboneliği)

## Dezavantajlar
- Ayna repo, topluluk reposu değil: dış katkı kabul edilmiyor, GitHub issue'ları kapalı; kod dönemsel senkronla geliyor, son senkron 29 Eylül 2026 — 30 Kasım 2026'daki Cursor birleşmesi sonrası birleşik v2 CLI'ın bu açık kod olup olmadığı belirsiz
- Kaynaktan derlemek ağır: ~1.500 bağımlılık; bağımsız bir incelemede (MrKeyoor, 29 Kasım 2026) build ve testler 900 saniyede timeout oldu — pratikte hazır binary kurmak gerekir
- Güvenlik geçmişi: Temmuz 2026'da bir güvenlik araştırmacısının, aracın tüm repoları (secret'lar dahil) xAI bulutuna gönderdiğini raporladığı yazıldı (Awesome Agents incelemesi); kamuya açık bir postmortem olmadığı belirtildi. Komut sandbox'ı varsayılan kapalı, hassas repoda dikkat şart
- Performans geride: Enjoy Agentic karşılaştırmasında Coding Agent Index puanı 41,6; Claude Code 58,5 ve Codex 53,5'in gerisinde
- Kota belirsizliği: kullanım, sohbet/görsel/video ile paylaşılan haftalık havuzdan düşüyor ama kaç iş yapılabildiği yayınlanmıyor; üçüncü parti modeller plan dışında API fiyatından ücretleniyor
- GitHub'da hiç release yok (404); sürüm takibi için `x.ai/build/changelog` sayfasına bakmak gerekiyor

## Repo sağlığı
- Son commit: 29 Eylül 2026 ("Synced from monorepo") · Yıldız: **28.342** · Fork: 5.311 · Açık issue: 0 (issue'lar kapalı; `has_issues=false`) · Son sürüm: GitHub release yok · Repo oluşturulma: 14 Temmuz 2026
- Değerlendirme: **bakımda** — Ürün aktif ve hızla gelişiyor (Kasım 2026'da Cursor ile birleşti), ancak bu repo kapalı monorepo'nun dönemsel aynası; son senkron 29 Eylül 2026'da kaldı ve güncel birleşik CLI'ın bu kaynakla ilişkisi dokümante değil.

## Best practices
- **Senaryo:** İlk deneme, ana reponun kopyası üstünde → **Nasıl kullanılır:** Hazır binary'yi kur (`curl -fsSL https://x.ai/cli/install.sh | bash`), tek seferlik bir iş için headless `grok -p "..."` çalıştırıp izin/checkpoint davranışını izle; üretim repona ancak güvendiğinde geç.
- **Senaryo:** Kendi modelinle hesabısız kullanmak → **Nasıl kullanılır:** `~/.grok/config.toml` içine özel model + endpoint tanımla, oturum içinde `/model` ile geçiş yap; böylece xAI aboneliğine ve kota havuzuna bağımlı kalmazsın.
- **Senaryo:** Claude Code/Codex'ten geçiş → **Nasıl kullanılır:** Aynı repoda `AGENTS.md`, hook ve MCP ayarların zaten okunur; oturumu sürdürme komutlarıyla (`/import-claude`, `/resume-codex`) eski bağlamı taşı, plan modunda adımları yorumlayarak başlat.
- **Senaryo:** Kaynağı incelemek / fork'lamak → **Nasıl kullanılır:** DotSlash kurulu olsun, `cargo run -p xai-grok-pager-bin` ile TUI'yı başlat; katkı yolu kapalı olduğu için değişikliklerini kendi fork'unda tutman gerektiğini bil.

## Alternatifler
- **Claude Code** — en zor işler ve en yüksek benchmark puanları önceliğinse (kapalı kaynak, $20/ay'dan başlar)
- **Codex CLI** — komut sandbox'ı varsayılan açık, maliyet/görev düşük ve ChatGPT planın zaten varsa (o da Apache-2.0 açık kaynak)
- **OpenCode** — çok sağlayıcılı, tamamen açık kaynak bir TUI istiyorsan
- **Cursor** — artık Grok Build'in masaüstü uygulaması; editör içinde ajan deneyimi istiyorsan

## Karar özeti
- ✅ **Kullan:** Açık kaynaklı, incelenebilir bir terminal ajanı istiyorsan; Claude Code/Codex ayarlarını ve oturumlarını taşımak istiyorsan; kendi modelinle yerel-first çalıştırmak veya $8'lık giriş planıyla denemek istiyorsan.
- ❌ **Kullanma:** Hassas/üretim repolarında güvenlik geçmişi ve varsayılan kapalı sandbox seni rahatsız ediyorsa; en yüksek kod kalitesi benchmark'ları şartsa; repo'ya katkı/issue açma yolu bekliyorsan; sürüm ve kota şeffaflığı arıyorsan.
