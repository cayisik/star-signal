# cmux — AI kodlama ajanları için Ghostty tabanlı macOS terminali

**Repo:** https://github.com/manaflow-ai/cmux · **Dil:** Swift · **Lisans:** Masaüstü uygulaması GPL-3.0-or-later; `web/` ve belirtilen sunucu servisleri BSL 1.1

## Ne işe yarar?
cmux, Ghostty’nin terminal render motorunu kullanan yerel macOS terminal uygulamasıdır. Dikey sekmeler, bölünmüş paneller, ajan bildirimleri ve gömülü tarayıcıyı tek çalışma alanında birleştirir; CLI ve socket API ile panelleri/çalışma alanlarını otomatikleştirebilir. Claude Code, Codex ve terminalde çalışan diğer ajanları yönetmeye yarar; ajanları kendi başına çalıştıran bir model veya orkestrasyon servisi değildir.

## Kullanım alanları
- Birden çok Claude Code/Codex/OpenCode oturumunu yan yana yönetmek
- Ajan tamamlandı/bekliyor bildirimlerini panellerde görmek
- Terminal yanında yerleşik tarayıcıda web uygulamasını test etmek
- CLI/socket API ile workspace, split ve komutları betiklemek
- SSH üzerinden uzak makine ve tmux oturumlarına bağlanmak

## Avantajlar
- Swift/AppKit yerel macOS uygulaması; Ghostty yapılandırması, tema ve fontlarını kullanabiliyor
- Dikey sekmelerde git branch, PR, çalışma dizini ve bildirim bilgileri gösteriliyor
- Terminal bildirim protokolü ve ajan hook’ları farklı kodlama ajanlarıyla çalışabiliyor
- CLI, socket ve gömülü tarayıcı otomasyonu ileri düzey iş akışlarına açık
- Oturum düzeni, çalışma dizini ve tarayıcı geçmişi geri yüklenebiliyor; yerel tmux entegrasyonu canlı süreçleri sürdürmeye yardımcı oluyor

## Dezavantajlar
- **macOS odaklı/yalnızca macOS:** Windows ve Linux masaüstü alternatifi değil; iOS uygulaması README’de beta olarak belirtiliyor
- Geniş ve hızlı değişen özellik seti; GitHub’da **3.741 açık issue** var. Bu sayı doğrudan aynı sayıda hata demek değildir, ancak issue kuyruğu ve sürüm olgunluğu için dikkate değer
- Socket/CLI API’si komut gönderme, terminal içeriği okuma ve tarayıcı etkileşimi sağlayabiliyor; erişimi verilen ajanları ve otomasyonları güvenilir kabul etmek gerekir
- Uygulama ile sunucu bileşenlerinin lisansları farklı: uygulama GPL-3.0-or-later, belirtilen `web/`/sunucu kodları BSL 1.1; BSL kapsamındaki üretim kullanımı/self-hosting lisans şartlarına tabi
- Sadece terminal isteyen kullanıcılar için tmux/WezTerm/Ghostty’ye kıyasla daha fazla arayüz ve ayar getiriyor

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **29.072** · Fork: **2.722** · Açık issue/PR: **13.511** · Son push: 2026-12-03 · Son sürüm: **v0.65.2.2** (2026-10-27)
- Son commit: **27 Ekim 2026** · Yıldız: **28.551** · Açık issue: **3.741** · Son sürüm: **v0.65.2.2 (27 Ekim 2026)**
- Değerlendirme: **Çok aktif, hızlı gelişiyor.** Aynı gün commit ve sürüm yayımlanmış. Büyük issue kuyruğu ve sık değişim, güncelleme öncesi sürüm notlarına bakmayı ve iş akışını doğrulamayı gerektiriyor.

## Best practices
- **Paralel ajanlar:** Her görev için ayrı workspace aç; sekme adları ve git branch bilgileriyle işleri ayır.
- **Bildirim kurulumu:** `cmux hooks setup` ile ajan hook’larını kur; bildirimlerin doğru panele geldiğini basit bir görevle test et.
- **Tarayıcı otomasyonu:** Gömülü tarayıcıya oturum/cookie aktarırken güvenlik kapsamını gözden geçir; API’yi yalnızca güvendiğin ajan ve otomasyonlara aç.
- **Oturum devamı:** Layout geri yüklemesini canlı proses devamı sanma; uzun ömürlü süreç gerekiyorsa local tmux/SSH tmux akışını kullan.
- **Ürün kullanımı:** Dağıtım veya değiştirilmiş sürüm planında GPL ve BSL kapsamlarını ayrı ayrı incele.

## Alternatifler
- **Ghostty** — dikey agent bildirimleri ve gömülü otomasyon olmadan hızlı, sade terminal için.
- **WezTerm** — macOS yanında Linux/Windows desteği ve yapılandırılabilir terminal için.
- **tmux** — SSH/uzak Linux makinelerinde terminal oturumlarını sürdürmek için.
- **iTerm2** — macOS’ta olgun, geleneksel terminal ve split iş akışları için.

## Karar özeti
- ✅ **Kullan:** macOS’ta birden fazla AI kodlama ajanını ayrı panellerde çalıştırıyor ve bildirim/CLI otomasyonu istiyorsan.
- ❌ **Kullanma:** Windows/Linux desteği, sade terminal deneyimi veya BSL kapsamındaki sunucu bileşenlerini serbestçe üretimde self-host etme şartın varsa.
