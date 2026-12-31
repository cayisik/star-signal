# grok-build — SpaceXAI'nin (eski xAI) Rust ile yazılmış, tam ekran TUI'lı terminal kodlama ajanı ve ajan çalışma zamanı

**Repo:** https://github.com/xai-org/grok-build · **Dil:** Rust · **Lisans:** Apache-2.0

## Ne işe yarar?
Grok Build (`grok`), SpaceXAI'nin terminal tabanlı yapay zekâ kodlama ajanıdır: kod tabanını anlar, dosya düzenler, shell komutu çalıştırır, web'de arar ve uzun süren işleri yönetir. Aynı ajan üç yüzeyde çalışır — etkileşimli tam ekran/mouse destekli TUI, script/CI için headless mod ve editörlere gömülmek için ACP (Agent Client Protocol). Bu repo, `grok` CLI/TUI'sinin ve ajan çalışma zamanının Rust kaynağını içerir; kod, şirketin kapalı monorepo'sundan dönemsel olarak buraya senkronlanır.

**Kurulum notu.** [Cargo.toml](https://github.com/xai-org/grok-build/blob/2bdd1d6a6369de0e8c68132ea4539e9abd9e14a8/Cargo.toml) içinde tanımlanan çalışma koşullarına bakın. Bağımlılık bildiriminde `agent-client-protocol`, `alacritty_terminal`, `ansi-to-tui`, `ansi-width` ve `anstyle` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/xai-org/grok-build/tree/2bdd1d6a6369de0e8c68132ea4539e9abd9e14a8) GitHub tarafından listelenen 4487 dosyanın 12 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `crates/` (4384), `third_party/` (77) ve `prod/` (12). `crates/` altında en sık görülen uzantıların dağılımı 3612 `.rs`, 258 `.json` ve 247 `.md`. Test adlandırmasına uyan 1103 kaynak dosyası arasında [crates/common/xai-test-utils/src/env.rs](https://github.com/xai-org/grok-build/blob/2bdd1d6a6369de0e8c68132ea4539e9abd9e14a8/crates/common/xai-test-utils/src/env.rs) ve [crates/common/xai-test-utils/src/git.rs](https://github.com/xai-org/grok-build/blob/2bdd1d6a6369de0e8c68132ea4539e9abd9e14a8/crates/common/xai-test-utils/src/git.rs) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor.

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
- **Veri tarihi 2026-12-22:** Yıldız: **28.363** · Fork: **5.312** · Açık issue/PR: **0** · Son commit: **2026-09-29** · Son sürüm: **yok** · Son push: 2026-09-29 · Arşiv: hayır
- Değerlendirme (2026-12-22): **bakımda** — Son commit ve son push 2026-09-29; 90 günlük durgunluk eşiğine 6 gün kala aynalama durmuş, GitHub release yok.

## Best practices
- **Senaryo:** İlk deneme, ana reponun kopyası üstünde → **Nasıl kullanılır:** Hazır binary'yi kur (`curl -fsSL https://x.ai/cli/install.sh | bash`), tek seferlik bir iş için headless `grok -p "..."` çalıştırıp izin/checkpoint davranışını izle; üretim repona ancak güvendiğinde geç.
- **Senaryo:** Kendi modelinle hesabısız kullanmak → **Nasıl kullanılır:** `~/.grok/config.toml` içine özel model + endpoint tanımla, oturum içinde `/model` ile geçiş yap; böylece xAI aboneliğine ve kota havuzuna bağımlı kalmazsın.
- **Senaryo:** Claude Code/Codex'ten geçiş → **Nasıl kullanılır:** Aynı repoda `AGENTS.md`, hook ve MCP ayarların zaten okunur; oturumu sürdürme komutlarıyla (`/import-claude`, `/resume-codex`) eski bağlamı taşı, plan modunda adımları yorumlayarak başlat.
- **Senaryo:** Kaynağı incelemek / fork'lamak → **Nasıl kullanılır:** DotSlash kurulu olsun, `cargo run -p xai-grok-pager-bin` ile TUI'yı başlat; katkı yolu kapalı olduğu için değişikliklerini kendi fork'unda tutman gerektiğini bil.

**Uygulama örneği.** Bir oturumu küçük bir dosya değişikliğinden sonra kapatın. Yeniden açıldığında ajanın hatırladığı planla diskteki gerçek farkı karşılaştırın. Yarım kalmış komutları tekrar çalıştırmadan önce son başarılı işlemi belirleyin.

İlgili kaynak — [SOURCE_REV](https://github.com/xai-org/grok-build/blob/2bdd1d6a6369de0e8c68132ea4539e9abd9e14a8/SOURCE_REV).

## Alternatifler

- **[jcode](https://star-signal.winternai.workers.dev/repos/jcode/)** — Rust ile yazılmış, kaynak verimliliğine odaklı terminal AI coding agent harness'ı.
- **[lumo-code](https://star-signal.winternai.workers.dev/repos/lumo-code/)** — Terminalde veri maskeleme ve değişiklik inceleme sunan kod ajanı.
- **[SakanaCode](https://star-signal.winternai.workers.dev/repos/SakanaCode/)** — Terminalde çalışan ve Rust uygulamalarına gömülebilen kodlama ajanı.

## Karar özeti
- ✅ **Kullan:** Açık kaynaklı, incelenebilir bir terminal ajanı istiyorsan; Claude Code/Codex ayarlarını ve oturumlarını taşımak istiyorsan; kendi modelinle yerel-first çalıştırmak veya $8'lık giriş planıyla denemek istiyorsan.
- ❌ **Kullanma:** Hassas/üretim repolarında güvenlik geçmişi ve varsayılan kapalı sandbox seni rahatsız ediyorsa; en yüksek kod kalitesi benchmark'ları şartsa; repo'ya katkı/issue açma yolu bekliyorsan; sürüm ve kota şeffaflığı arıyorsan.
