# icm-architect — Herhangi bir süreci, fikri veya problemi klasör yapısı ajan mimarisi olan bir ICM çalışma alanına dönüştüren ajan becerisi

**Repo:** https://github.com/RinDig/icm-architect · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
ICM (Interpretable Context Methodology) yaklaşımını uygulayan bir Agent Skills (`SKILL.md`) becerisi: kod tabanlı çoklu-ajan orkestrasyonu yerine numaralı klasörleri (sıralama), klasör hiyerarşisini (bağlam kapsamı) ve düz markdown dosyalarını (durum) kullanır. İki modu var — **Build** (anlatılan işin yapısını çıkarıp en küçük çalışma alanını iskeletler) ve **Restructure** (mevcut klasör/repoyu/kasayı dosya dosya sınıflandırıp onaylı bir taşıma haritasıyla dönüştürür). Çıktı, giriş dosyası `AGENTS.md` olan, satıcı bağımsız düz klasörler ve markdown'dan oluşur; her adım bir `CONTEXT.md` sözleşmesi ve `pass`/`fail` yazan bir kontrolle biter, sonuç "walk test" ile doğrulanır.

## Kullanım alanları
- Tekrarlayan ajan iş akışlarını (yazı, araştırma, rapor, video senaryosu) Pipeline veya Umbrella formuna dönüştürmek.
- Dağınık bir Obsidian kasasını, not/transkript/belge arşivini Record library veya Knowledge bundle'a çevirmek.
- Mevcut bir repoyu ajanların anlayacağı bir haritaya kavuşturmak (System map / Context map).
- Transkript ve araştırmayı kaynak alıntıları kaynağa karşı doğrulanmış bilgi paketine dönüştürmek.
- Kod tabanına "bu değişiklik neye dokunur" sorusunu sormalı bir ajan başlangıcı kurmak.
- Codex, Gemini CLI, Claude Code, Hermes, Cursor, Copilot gibi `SKILL.md` okuyan istemcilerde kullanmak.

## Avantajlar
- **Gerçekten satıcı bağımsız:** Çalışma alanında çalıştırılabilir kod yok; sadece klasör ve markdown. Herhangi bir model/ajan klasörü okuyabilir.
- **İnsan için okunabilir:** Numara sırayı, klasör kapsamı, dosyalar durumu taşır; bir kişi herhangi bir klasörü açıp sistemin nerede olduğunu görebilir.
- **Ölçülü yoğunluk:** `SKILL.md` 122 satır; referanslar yalnızca gerektiğinde okunuyor; 10 değişmez kural ve 5 form tanımlı.
- **Disiplin getirir:** Her adım kontrolle biter; `_tools/` altına kopyalanan standart-kütüphane Python betikleri bağlantıları, alıntıları ve indeksleri denetler.
- **MIT ve hafif:** ~90 KB repo; sıfır çalışma zamanı bağımlılığı, kolay fork/özelleştirme.
- **Net metodoloji:** arXiv:2603.16021 (Van Clief & McDermott) makalesi ve topluluk (Clief Notes) var.

## Dezavantajlar
- **Tek bakımcı, durgun:** Repo 18 Temmuz 2026'da açılmış; tek katkıcı `RinDig`, 13 commit. Son commit/push 24 Ekim 2026; iki aydır yeni commit yok, 30 açık PR birikmiş.
- **Issue'lar karşılıksız kalıyor:** 13 açık issue'nun tamamı açık; `links.py` symlink üzerinden kök dışı Markdown okuması (iki güvenlik notu) ve hatalı argümanlarda sessiz `exit 0` gibi somut hatalar Aralık 2026'da bildirilmiş, düzeltme yok.
- **Sürüm yok:** Hiç release/tag yok; sürüm takibi yalnızca commit geçmişine bakmayı gerektirir.
- **Yeni bir metodoloji:** ICM ve onun 10 değişmezi öğrenme eğrisi gerektirir; disiplinsiz uygulanırsa gereksiz klasör kalabalığına dönüşebilir.
- **Beceri kalitesi modele bağlı:** "Walk test" ve kontroller ne kadar iyi uygulanacağı beceriyi çalıştıran ajanın/modelin kapasitesine bağlı.
- **Yalnızca dosya tabanlı işler:** API çağrısı, gerçek zamanlı veri veya insan onaylı uzun süreçler için doğrudan çalıştırılabilir çözüm değil, şablon.

## Repo sağlığı
- **Veri tarihi 2026-12-23:** Yıldız: **14.788** · Fork: **1.231** · Açık issue/PR: **43** (13 issue + 30 PR) · Son commit: **2026-10-24** · Son sürüm: **yok** (release/tag yok) · Son push: 2026-10-24 · Arşiv: hayır
- Değerlendirme (2026-12-23): **durgun** — 14,8 bin yıldıza ve Aralık 2026'da hâlâ gelen issue/PR'lere rağmen 24 Ekim 2026'dan beri commit yok, 30 PR yanıtsız bekliyor; tek bakımcı yükü sürdüremiyor.

## Best practices
- **Senaryo:** Tekrarlayan içerik üretimi (haftalık bülten, video senaryosu, ders notu) → **Nasıl kullanılır:** Beceriyi `~/.agents/skills/icm-architect/` altına kopyalayın (klasör adı `icm-architect` kalmalı), ajana "ICM this: haftalık bültenim şöyle işliyor…" diye anlatın; Build modu Pipeline formunu seçsin; değişmez kural 5 gereği ses/şablon gibi sabitleri `factory/`, her koşuda yeni çıkanları `product/` altında ayrı tutun.
- **Senaryo:** Dağınık bir kasa/klasör → **Nasıl kullanılır:** Önce git veya yedek alın; Restructure modunda dosyaların (catalog/contract/factory/product/dead) sınıflandırıldığı taşıma haritasını onaylamadan uygulatmayın. Bilinen bir kısıt: Restructure yol/kimlik korumasını isteyen PR (#54) henüz birleşmedi.
- **Senaryo:** Araştırma/transkriptten güvenilir paket → **Nasıl kullanılır:** Knowledge bundle formunu seçin; `scripts/quotes.py` ile her alıntıyı kaynağa karşı doğrulatın; her aşamanın `## Check` bölümüne kişi mi betik mi model kontrolü yapacağını açıkça yazın.
- **Senaryo:** Repo haritası çıkarma → **Nasıl kullanılır:** System map formunu `AGENTS.md` girişiyle kurun; `scripts/links.py` ve `scripts/index.py` ile bağlantıları/indeksleri denetleyin. Bu betikleri çalıştırırken bilinen hatalara dikkat: kök yolu yalnızca kendi proje klasörünüz olsun (symlink dışarı okuma bildirildi) ve çıktıyı elle doğrulayın (argüman hatasında sessiz `0 files`).
- **Senaryo:** Kurumsal standart → **Nasıl kullanılır:** Repoyu `main`'e sabitleyip kendi fork'unuzda bakımı üstlenin; değişiklikleri release etiketiyle izleyin (upstream'de tag yok), `AGENTS.md` girişini 60 satırın altında tutun.
- **Senaryo:** İstemci kurulumu → **Nasıl kullanılır:** Codex/Gemini için `~/.agents/skills/`, Claude Code için `~/.claude/skills/`, Hermes için `skills.external_dirs` kullanın; Claude uygulamasında klasörün kendisini zip kökü yapıp Customize → Skills'e yükleyin.

## Alternatifler
- **Elle yazılmış `AGENTS.md` + klasör düzeni** — süreç zaten basitse ve tek seferlikse beceri eklemeye gerek yok.
- **LangGraph / CrewAI / AutoGen** — adımlar arasında gerçek kod tabanlı orkestrasyon, paralel çalıştırma ve programatik durum yönetimi gerekiyorsa.
- **Superpowers / Aegis gibi beceri setleri** — hazır geliştirme iş akışları ister, sıfırdan workspace tasarımı istemiyorsanız.
- **Obsidian + Dataview/şablonlar** — ihtiyaç yalnızca kişisel not kaosunu düzene sokmaksa, ICM'in ajan odaklı disiplinine gerek yok.
- **Kendi fork'unuz** — hızla güncellenen betik hataları ve PR kuyruğu nedeniyle upstream'e bağımlı kalmak istemiyorsanız.

## Karar özeti
- ✅ **Kullan:** Tekrarlayan ajan işlerini klasör+markdown tabanlı, satıcı bağımsız ve insan tarafından okunabilir bir yapıya taşımak istiyorsan; farklı ajanlar/modellerle aynı çalışma alanını paylaşacaksan; araştırma/transkriptlerden kontrollü bilgi paketi üretiyorsan; MIT hafif bir başlangıç arıyorsan.
- ❌ **Kullanma:** Aktif geliştirme, hızlı hata düzeltmesi veya kurumsal SLA bekliyorsan (tek bakımcı, 2 aydır commit yok, 30 PR bekliyor); kod bazlı paralel orkestrasyon gerekiyorsa; `links.py`/`viz.py` bilinen symlink ve sessiz hata sorunları sizin için kritikse (fork'lamadan güvenme); süreç zaten tek seferlik ve basitse.
