# ai-iso-skill (iso-figure) — Claude'a tek HTML dosyasında "basılabilir" izometrik figürler çizdiren hafif bir skill

**Repo:** https://github.com/MrBongoC/ai-iso-skill · **Dil:** Yok — içerik Markdown, örnekler HTML/SVG · **Lisans:** MIT

## Ne işe yarar?
Claude Code ve Claude.ai için hazırlanmış bir skill (yetenek dosyası). Kurduktan sonra "Fig 4, bir masa synthesizer'ı" diye istiyorsun; Claude tek bir HTML dosyası üretiyor: "Fig N" levhası çerçevesinde, ince çizgili (hairline) izometrik bir teknik çizim. Farkı şu: nesnenin parçaları gerçekten çalışıyor — tuşa basınca ekrana yazı yazılıyor, hesap makinesi işlem yapıyor, synth nota çalıyor. Kütüphane, canvas veya 3D motoru yok; saf SVG.

## Kullanım alanları
- Blog, doküman ve landing page'ler için etkileşimli hero görseli
- Ürün/hizmet anlatan interaktif figür ve diyagramlar
- "Oynanabilir" masa objeleri: hesap makinesi, zamanlayıcı, ışık düğmesi
- Tek HTML dosyası + offline çalışma sayesinde kolay paylaşım (GitHub Pages, e-posta eki)
- Claude Code ekiplerinde plugin olarak ortak kullanım

## Avantajlar
- Sıfır bağımlılık: ~15 satır projeksiyon kodu + saf SVG; dosya diskten çift tıklamayla çalışıyor
- Kalite detayları güçlü: erişilebilirlik (role, tabindex, aria-label), klavye desteği, prefers-reduced-motion, dark/light tema, "tarayıcıda doğrula" adımı, marka logosu kullanma yasağı
- Felsefesi net: "sadece animasyon dekorasyondur" diyip basılınca çıktı üreten etkileşimi şart koşuyor — illüstrasyonları ayrıştıran asıl şey bu
- İki çalışan örnek (desk synth, pocket calculator) iddiayı kanıtlıyor
- Kurulum basit: 2 komutluk plugin (marketplace add + install) veya klasör kopyalama; Claude.ai için tek `.skill` dosyası
- MIT lisans: ticari dahil serbest kullanım

## Dezavantajlar
- Repo çok yeni ve tek seferlik: 4 commit, tamamı 4 Eki 2026'da; o günden beri tek satır değişiklik yok, tek yazarlı — bakım/katkı akışına dair sinyal yok
- Görsel dil katı: tek renkli hairline teknik çizim; renkli, atmosferik veya şık illüstrasyon isteyenlere hitap etmiyor
- Kapsam kısıtlı: basılacak parçası olmayan statik nesneler baştan reddediliyor (skill başka nesne seçiyor)
- Kalite modele bağlı: skill bir prompt talimatıdır; zayıf modelde çıktı bozulur, garanti yok
- Rekabet baskısı: aynı stilde çok daha popüler ve aktif alternatifler var (aşağıda); bu repo onların gerisinde kalabilir
- CONTRIBUTING, changelog, test yok; açık issue 0 olduğu için bakım refleksi de görülemiyor

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **389** · Fork: **25** · Açık issue/PR: **0** · Son push: 2026-10-04 · Son sürüm: **v1.0.0** (2026-10-04)
- Son commit: 4 Eki 2026 · Yıldız: 182 · Açık issue: 0 · Son sürüm: v1.0.0 (4 Eki 2026)
- Değerlendirme: **durgun (tek seferlik yayın)** — 11 günde 182 yıldız ivmesi iyi ama yayın gününden beri geliştirme yok

## Best practices
- **Senaryo:** Hero görsel / demo objesi → **Nasıl kullanılır:** Etkileşimi promptta netleştir: "iso figure of a kitchen timer with minute buttons and a display that counts down" gibi nesne + parça + çıktı kalıbını kullan.
- **Senaryo:** Marka uyarlaması → **Nasıl kullanılır:** Skill kendi logosunu yasaklar; kendi glyph'ini ve renklerini iste — çıktı zaten CSS custom property'lerle dark/light tema destekli üretiliyor.
- **Senaryo:** Claude.ai'de kullanım → **Nasıl kullanılır:** Latest release'ten `iso-figure.skill` dosyasını indirip skill ayarlarına yükle; Claude Code'da `/plugin marketplace add MrBongoC/ai-iso-skill` + `/plugin install iso-figure@ai-iso-skill` yeterli.
- **Senaryo:** Çıktı kontrolü → **Nasıl kullanılır:** Dosyayı tarayıcıda aç, klavye ve fareyle bas, sistemi reduced-motion'da dene; skill'in "headless tarayıcıda doğrula" adımını atlattırma.
- **Senaryo:** Claude dışı araç → **Nasıl kullanılır:** `skills/iso-figure/SKILL.md` saf Markdown olduğundan Cursor/Codex'e kural dosyası olarak kopyalanabilir (resmî destek yalnız Claude; diğerleri topluluk pratiği).

## Alternatifler
- **wheresryan22/anatomy** — aynı "Fig N hairline" stilin ağır ve aktif versiyonu; WebGL shader, 3D, dokümantasyon açıklayıcıları ve gerçek bakım istiyorsan (bu tarzın en popüleri; daha önce ayrıca analiz edildi: `repos/anatomy.md`)
- **mehh/isometric-objects (gist)** — aynı stilde ücretsiz tek dosyalık skill; Claude Code, Cursor ve Codex'te çalışır, seamless loop ve mp4 kayıt destekler
- **0xDarkMatter/claude-mods → isometric-ops** — oyun asseti, tilemap, pixel-art veya Blender pipeline'ı ihtiyacı varsa
- **Skill'siz doğrudan kullanım** — tek seferlik küçük bir illüstrasyon için Claude'a "SVG izometrik çiz" demek yeterli olabilir; kurulum gerekmez, tutarlılık daha düşük olur

## Karar özeti
- ✅ **Kullan:** Tek HTML dosyası olarak paylaşılabilen, etkileşimli ve sade bir teknik illüstrasyon istiyorsan; Claude Code kullanıyor ve 2 komutla kurulumu bitirmek istiyorsan.
- ❌ **Kullanma:** Renkli/atmosferik görsel, oyun asseti veya uzun vadeli aktif bakım arıyorsan; Claude dışı ortamlarda resmî destek ve garanti bekliyorsan — anatomy ya da isometric-objects daha doğru adres.
