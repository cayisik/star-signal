# dsh-guizang-design — DeepSeek Harness'a 歸藏'ün tasarım ve içerik üretim skill'lerini paketleyen eklenti

**Repo:** https://github.com/op7418/dsh-guizang-design · **Dil:** HTML + JavaScript · **Lisans:** AGPL-3.0

## Ne işe yarar?
Çinli içerik üreticisi 歸藏'ün beş skill'ini tek bir DSH eklentisinde topluyor: web PPT, sosyal kart, web sayfa düzeni, "AI kokusunu giderme" ve senin yazma alışkanlıklarını öğrenen üslup dosyası. Dördü de aynı tasarım sistemini kullanıyor: aynı içerik PPT, kart ve web sayfası olarak çıktığında tema, font ve ızgara birbirini tutuyor. Kenar çubuğuna "歸藏设计" sayfası ekliyor: eser kütüphanesi, hazır üretim iş akışları, resmi örnekler ve "aynısını yap" düğmesi.

## Kullanım alanları
- **Sunum:** tek HTML dosyası olarak yatay geçişli, dergi veya İsviçre tarzı web sunumu; WebGL arka plan, konuşmacı notu, veri afişi
- **Sosyal kart:** 小红书 3:4 görsel setleri, WeChat 21:9 kapak ve 1:1 paylaşım kartı; PNG olarak ölçüsü doğrulanmış çıktı
- **Uzun içerik düzeni:** makale veya notu tek sayfalık özenli web sayfasına çevirme; PDF ve uzun görsel dışa aktarma
- **Metin temizliği:** Çince metindeki kalıplaşmış ifadeleri, tekrarları ve boş cümleleri atma; olguları ve yazarın tonunu koruma
- **Marka işi:** verilen marka rengini OKLCH ile kısıtlı bir temaya oturtma, kontrast kurallarına (WCAG + APCA) göre yazı/çizgi renklerini hesaplama
- **Çoklu çıktı:** aynı makaleden web sayfası + kart seti + kapak üretip üçünde tek tema kullanma

## Avantajlar
- **Tasarım kalitesi gerçek:** jenerik "AI slop" yerine tanımlı bir sistem var — 6 dergi ve 4 İsviçre teması, sabit font sürümleri, ızgara ve tipografi kuralları
- **Dört çıktı tek sistemde:** PPT, kart ve web aynı token'ları paylaştığı için kurumsal işlerde tutarlılık elle uğraşmadan geliyor
- **Marka rengi bilimsel işleniyor:** ham rengi doğrudan basmıyor; OKLCH ile parlaklık/doygunluk aralığına çekip kontrastı hesaplıyor
- **Çevrimdışı çalışıyor:** fontlar alt küme olarak gömülüyor; üretilen sayfa ve kartlar ağ olmadan da doğru görünüyor
- **Taşınabilir:** dört üretim skill'inin bağımsız repoları var; Claude Code, Codex gibi başka ajanlarda tek başına da kullanılabiliyor
- Yerel veri (`$DSH_HOME/guizang-design/`), arayüz DSH dilini izliyor (Çince/İngilizce); bu dört eklenti arasında en yüksek yıldıza sahip (638)

## Dezavantajlar
- **AGPL-3.0:** kodu değiştirip dağıtırsan veya ağ üzerinden servis olarak sunarsan kaynağı açmak zorundasın. Şirket içi kullanım politikaları AGPL'i çoğu zaman "riskli" sayar; MIT lisanslı alternatiflere göre ciddi bir kısıt
- **Yerel HTTP uçlarında kimlik doğrulama yok (açık issue #1):** `POST /api/works/remove` kayıtlı eserleri siliyor, `POST /api/voice/collect` konuşma korpusunu okuyup diske yazıyor ve bu uçları makinedeki herhangi bir web sayfası veya süreç çağırabiliyor. Düzeltme önerilmiş, henüz birleştirilmemiş
- **Tek bakımcı, 9 günlük proje:** 16 commit, tek yazar, sürüm 0.1.4. İki açık öneri de cevapsız; uzun vadeli bakım garantisi yok
- **Kurulum yükü ağır:** Node 22.19+, pnpm, kart çıktısı için Playwright Chromium (~yüz MB indirme), PDF/uzun görsel için yerel Chrome veya `CHROME_PATH`
- **Masaüstünde komut satırı yok:** `dsh plugin --profile desktop` çalışmıyor; kurulum ve **her güncelleme** arayüzden kaldır + yeniden kur şeklinde
- **Çince merkezli:** tipografi, 小红书/公众号 ölçüleri ve metin temizleme kuralları Çince için tasarlanmış. Türkçe/İngilizce içerikte "AI kokusunu giderme" ve dergi temalarının dengesi aynı kalitede değil
- **Skill anlık görüntüleri sabit commit'te:** bağımsız repolardaki gelişmeler eklentiye gecikmeli yansıyor; `skills/` dizinini elle düzenlemek desteklenmiyor

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **1.195** · Fork: **67** · Açık issue/PR: **8** · Son push: 2026-11-30 · Son sürüm: yok
- Son commit: **5 Kasım 2026** · Yıldız: **638** · Açık issue: **2** · Son sürüm: **npm 0.1.4** (GitHub release yok)
- Değerlendirme: **Aktif ama kırılgan.** Yıldız ve forklama hızı yüksek, son commit üç gün önce; öte yandan tek kişi, sıfır release, açık güvenlik önerisi ve 0.1.x sürüm. "Üretimde kullanılır" demek için erken.

## Best practices
- **İlk kurulum:** Eklentiyi arayüzden kur, "hemen etkinleştir"e bas (kapatırsan eklenti kurulu ama kapalı kalır). Ardından `npx playwright install chromium` çalıştır ve PDF gerekiyorsa `CHROME_PATH`'i ayarla; ilk gerçek işten önce küçük bir deneme kartı üret.
- **Tek tema, üç çıktı:** "Bir makale, üç çıkış" iş akışını kullan; web sayfasını önce üret, kartları aynı temadan türet. Böylece üç ayrı konuşmada tema kaçırma derdi olmaz.
- **Marka işi:** Marka rengini sisteme ver ve `gallery/gz-swiss.css` dosyasını elle düzenleme — üretilen dosya. Değişiklik gerekiyorsa tema token'ları üzerinden git.
- **Güvenlik:** #1 kapanana kadar eklentiyi güvenilmeyen makinelerde veya başkalarının erişebildiği bir DSH örneğinde çalıştırma; DSH'yi yalnızca `127.0.0.1` üzerinde tut, ters proxy ile dışarı açma.
- **Üslup dosyası:** "DSH konuşmalarımdan öğren" yalnızca 30+ karakterlik, senin yazdığın mesajları topluyor. Konuşma geçmişin azsa önce "yazdığım makalelerle tamamla" yolunu kullan ve üretilen her özelliği kanıtıyla birlikte gözden geçir.

## Alternatifler
- **Bağımsız skill repoları** (`guizang-ppt-skill`, `guizang-social-card-skill`, `guizang-pages-skill`, `Humanizer-zh`) — sadece bir çıktı türü lazımsa, eklentinin yükünü ve AGPL kapsamını almadan aynı kaliteyi kullanırsın.
- **`anthropic-frontend-design` skill'i** — web arayüzü/landing page estetiği için; PPT ve kart üretimi yok, ama lisans ve bağımlılık yükü daha hafif.
- **Marp / reveal.js** — sunumu kod olarak, kendi tema ve CI hattında üretmek istiyorsan; tasarım sistemi hazır gelmez.
- **Canva / Figma** — tasarımı insan gözüyle son kez elden geçirmek ve ekip onayı gerektiğinde; otomasyon ve ajan entegrasyonu yok.
- **dsh-media-desk** — asıl ihtiyaç video/sosyal medya üretim hattıysa; guizang tasarım çıktısına odaklanır.

## Karar özeti
- ✅ **Kullan:** Çince (veya Çince estetiğine yakın) içerik üretiyorsan, PPT/kart/web çıktılarında tutarlı ve "AI kokmayan" bir görsel dil istiyorsan, AGPL kısıtı senin için sorun değilse.
- ❌ **Kullanma:** Ticari/dağıtılan bir üründe AGPL riski istemiyorsan; yerel HTTP uçlarının kimlik doğrulaması olmadan açık kalması senin için kabul edilemezse; Node/Playwright/Chrome kurulum yükünü taşımak istemiyorsan; ya da Türkçe/İngilizce içerikte Çince kurallarına bağlı kalmak istemiyorsan.
