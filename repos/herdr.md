# herdr — kodlama ajanlarının içinde yaşadığı terminal çalışma ortamı

**Repo:** https://github.com/herdrdev/herdr · **Dil:** Rust · **Lisans:** Apache-2.0

## Ne işe yarar?
herdr, terminalde çalışan kodlama ajanlarını (Claude Code, Codex, Cursor, OpenCode, Grok vb.) workspace → tab → pane hiyerarşisinde barındıran bir terminal multiplexer'ı. Ajanları sarmalamıyor ya da değiştirmiyor; onların terminallerini sahipleniyor ve her pane'i `working` / `blocked` / `idle` / `done` olarak işaretliyor — böylece hangi ajanın onay beklediğini aramak zorunda kalmıyorsun. Tek Rust binary'si arka planda bir sunucu olarak çalıştığı için client'ı kapatınca veya SSH kopunca iş durmuyor, yeniden bağlanınca düzen geri geliyor.

## Kullanım alanları
- Aynı proje üzerinde 3-6 Claude Code/Codex oturumunu yan yana pane'lerde çalıştırmak
- Hangi ajanın takıldığını/onay beklediğini tek bakışta görmek (durum rozetleri + bildirimler)
- SSH ile bağlı uzak makineleri ve yerel işi tek pencerede birleştirmek
- Ajanların birbirini yönlendirmesi: bir ajan CLI/socket API üzerinden başka pane açıp diğer ajana prompt gönderebiliyor
- tmux'tan geçiş: tmux prefix tuşlarını koruyarak klavye ezberini bozmadan taşınmak
- Plugin'lerle pane ve iş akışlarını genişletmek (market: herdr.dev/plugins)

## Avantajlar
- **Ajan durumu birinci sınıf:** pane'ler `working`/`blocked`/`idle` olarak işaretleniyor; `herdr agent list` ve `herdr agent wait --until blocked` ile otomasyon "takılan ajanı" yakalayabiliyor
- **Detach mantığı doğru kurgulanmış:** iş arka plan sunucusunda kalıyor, SSH kopsa da devam ediyor; makine restart'ında düzen geri yükleniyor (süreçler ölmüş olsa da)
- **Gerçekten hızlı ve hafif:** Electron yok, tek Rust binary; ~12 MB Rust kodu, terminal-içinde-terminal saçmalığı yok (VT tarafı libghostty üzerine kurulu)
- **Çok aktif bakım:** 91 katkıcı, 27 açık PR, tek günde art arda hotfix çıkabilen bir tempo; issue'lara yanıt hızlı
- **Klavye ve fare birlikte:** tmux tarzı prefix tuşları *ve* tıkla-sürükle-böl; geçiş maliyeti düşük
- **Ajan-native API:** CLI + socket API ile ajanlar herdr'ı programatik olarak sürebiliyor (pane aç, prompt ver, durum bekle)

## Dezavantajlar
- **Çok genç:** Repo Mart 2026'da açıldı, sürüm hâlâ 0.9.x (pre-1.0). Arayüz ve CLI'da kırıcı değişiklik riski yüksek
- **Tek ticari şirket yönetiminde:** Y Combinator destekli bir girişim. Kod Apache-2.0 ve fork'lanabilir, ama yol haritası topluluk değil şirket kararıyla çiziliyor — bazı kullanıcılar tam bu yüzden Zellij'de kalmayı tercih ediyor
- **Açık issue yükü yüksek:** 576 açık issue; hızlı geliştirme aynı zamanda "bugün çalışan yarın bozulabilir" demek
- **tmux ergonomisi henüz geride:** Scrollback, seçme-kopyalama ve metin manipülasyonu konusunda tmux alışkanlıkları birebir karşılanmıyor; ilk haftalarda sürtünme oluyor
- **Windows desteği daha yeni:** Kurumsal endpoint koruması, ConPTY ve yetki (elevated server) konularında hâlâ beta düzeyinde düzeltmeler geliyor
- **Katkı eşiği yüksek:** Kod tabanı devasa ve Rust; hata bulup PR göndermek isteyen biri için öğrenme eğrisi dik

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **54.012** · Fork: **4.366** · Açık issue/PR: **541** · Son push: 2026-12-01 · Son sürüm: **v0.9.5** (2026-10-14)
- Son commit: **19 Kasım 2026** · Yıldız: **53.645** · Açık issue: **576** · Son sürüm: **v0.9.5 (14 Ekim 2026)**
- Değerlendirme: **aktif** — 8 ayda 53 bin yıldız, ~2,49 milyon release indirmesi, 99 tag, 27 açık PR; issue/PR trafiği canlı

## Best practices
- **Senaryo:** Paralel ajan çalıştırıp hangisinin onay beklediğini kaçırmamak → **Nasıl kullanılır:** `herdr agent list` ile durumları çek; script'te `herdr agent wait <ajan> --until blocked --timeout 300000` ile bloklanana kadar bekle, zaman aşımında bildirim at.
- **Senaryo:** Mevcut pane'i bozmadan yeni ajan başlatmak → **Nasıl kullanılır:** Önce `herdr pane layout --pane "$HERDR_PANE_ID"` ile genişliğe bak; geniş pane'i sağa, dar/uzun pane'i alta böl: `herdr pane split --current --direction right --cwd "$PWD" --no-focus`. `agent start` yeni layout **yaratmaz**, var olan boş shell pane'ini ister.
- **Senaryo:** Yerel ve uzak makinedeki ajanları karıştırmadan yönetmek → **Nasıl kullanılır:** Uzak makine için her komutta `--machine <etiket|id>` prefix'ini tekrarla (`herdr --machine dev agent list`). Uzak taraftaki ID'leri orada keşfet; yerel `w1:p1` ve `--current` uzakta geçersiz.
- **Senaryo:** tmux alışkanlığını koruyarak geçiş yapmak → **Nasıl kullanılır:** Eski `.tmux.conf`'daki prefix ve kısayolları ajana verip herdr config'ine eşlemesini iste; prefix'i (`ctrl+b`) koru, sadece `herdr` ile yeniden bağlan.
- **Senaryo:** Otomasyon yazarken yanlış pane'i kontrol etmemek → **Nasıl kullanılır:** Komut göndermeden önce `test "${HERDR_ENV:-}" = 1` ile herdr pane'i içinde olduğunu doğrula; ID'leri tahmin etme, `workspace create` / `tab create` / `pane split` yanıtlarındaki `.result` alanlarından oku.

## Alternatifler
- **tmux** — Olgunluk, kararlılık ve her sunucuda hazır bulunma şartın varsa; ajan durumu tanıma ve bildirimlerden feragat edersin.
- **Zellij** — Topluluk yönetimli, ticari baskısı olmayan ve daha oturmuş bir multiplexer istiyorsan; ajan-native API yok.
- **cmux (manaflow-ai)** — macOS'ta Ghostty tabanlı *GUI* terminal, yerleşik tarayıcı ve dikey sekmeler istiyorsan; herdr terminal içinde TUI olarak kalır.
- **Ghostty / WezTerm** — Multiplexer'a hiç ihtiyacın yoksa, sadece hızlı ve yapılandırılabilir terminal arıyorsan.
- **Doğrudan ajan CLI'ları** — Tek ajanla, tek projede çalışıyorsan; orkestrasyon katmanı gereksiz yük olur.

## Karar özeti
- ✅ **Kullan:** Terminalde 2+ kodlama ajanını paralel çalıştırıyorsan, "hangi ajan takıldı" sorusu gününü yiyorsa, SSH ile uzak makinelere ajan koşturuyorsan ve pre-1.0 hızlı değişimi kaldırabiliyorsan.
- ❌ **Kullanma:** Kararlı, değişmeyen ve topluluk yönetiminde bir altyapı şartın varsa; Windows'ta kurumsal endpoint koruması altındasın; veya ajanlarını zaten bir GUI/IDE içinden yönetiyorsan.
