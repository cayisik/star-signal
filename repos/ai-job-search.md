# ai-job-search — Claude Code üzerinde çalışan, tüm iş arama sürecini yöneten AI başvuru framework'ü

**Repo:** https://github.com/ai-job-search-dev/ai-job-search · **Dil:** Python (portal CLI'ları TypeScript/Bun, CV'ler LaTeX) · **Lisans:** MIT

> ↻ 2026-12-03: repo yeniden adlandırıldı — `MadsLorentzen/ai-job-search` → `ai-job-search-dev/ai-job-search`. Analiz 2026-11-02 tarihli; o gün 74.396 yıldız, son push 2026-11-30.

## Ne işe yarar?
Claude Code'u tam kapsamlı bir iş başvuru asistanına dönüştüren şablon repo. Profilini bir kez dolduruyorsun; sistem ilanları tarayıp uyum puanlıyor (`/scrape`, `/rank`), seçtiğin ilana özel CV ve ön yazıyı LaTeX ile üretiyor (`/apply`), mülakat hazırlığı yapıyor (`/interview`) ve başvuru sonuçlarını takip ediyor (`/outcome`). Proje sahibi bunu kendi iş aramasında kullanmış: 69 başvuru, 20 ilk mülakat, 1 imzalı kontrat.

**Kurulum notu.** [pyproject.toml](https://github.com/ai-job-search-dev/ai-job-search/blob/6af107c30b3b57598b7fd68990655924734b337f/pyproject.toml) içinde tanımlanan çalışma koşullarına bakın. Bildirilen sürüm koşulu — `Python >=3.10`.

**Depo yapısı.** [İncelenen sürümde](https://github.com/ai-job-search-dev/ai-job-search/tree/6af107c30b3b57598b7fd68990655924734b337f) GitHub tarafından listelenen 193 dosyanın 13 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `tests/` (77), `.claude/` (31) ve `cover_letters/` (21). `tests/` altında en sık görülen uzantıların dağılımı 77 `.py`. Test adlandırmasına uyan 77 kaynak dosyası arasında [tests/_bash.py](https://github.com/ai-job-search-dev/ai-job-search/blob/6af107c30b3b57598b7fd68990655924734b337f/tests/_bash.py) ve [tests/__init__.py](https://github.com/ai-job-search-dev/ai-job-search/blob/6af107c30b3b57598b7fd68990655924734b337f/tests/__init__.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 4 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/ai-job-search-dev/ai-job-search/blob/6af107c30b3b57598b7fd68990655924734b337f/.github/workflows/ci.yml) ve [.github/workflows/release.yml](https://github.com/ai-job-search-dev/ai-job-search/blob/6af107c30b3b57598b7fd68990655924734b337f/.github/workflows/release.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- İş arayan bireyler: ilan tarama, uyum skorlama, ilana özel CV + ön yazı üretimi
- Kariyer değiştirenler: `/upskill` ile beceri boşluğu analizi ve öğrenme planı
- Mülakat hazırlığı: ilana özel soru tahmini, STAR örnekleri, mock mülakat
- Başvuru takibi: CSV takip + HTML dashboard, Gmail ve Notion entegrasyonları
- Kendi iş panosu entegrasyonunu yazmak isteyenler: `/add-portal` ile yeni portal ekleme
- Ajan mimarisi meraklıları: Claude Code skill/komut yapısına gerçekçi bir örnek

## Avantajlar
- Yerel çalışıyor: veri makinenizden çıkmıyor, 3. parti başvuru SaaS'ı yok
- Drafter-reviewer akışı: ikinci bir ajan taslağı eleştiriyor; "asla bilgi uydurma" kuralı var
- PDF ve ATS doğrulaması: derlenen PDF gerçekten ölçülüyor (sayfa sayısı, taşma, ATS metin katmanı, anahtar kelime kapsamı)
- Çok aktif: inceleme sırasında aktifti; CI, güvenlik guard'ları, düzenli release ve katkı rehberi mevcut
- Genişletilebilir: portal skill'i, şablon ve değerlendirme kriterleri eklenebiliyor; her şey düz markdown, okunabilir ve düzenlenebilir
- Ücretsiz ve açık: MIT lisansı; iş akışının yaklaşık yarısı kod değil, sade İngilizce talimat

## Dezavantajlar
- Claude Code zorunlu (referans runtime) ve ücretsiz planı yok: Pro/Max abonelik veya API kredisi şart
- Kurulum ağır: Python 3.10+, Bun ve tam LaTeX dağıtımı (lualatex + xelatex) gerekiyor
- İş panosu skill'leri Danimarka pazarı için; başka ülke için `/add-portal` veya community fork gerekiyor
- Fork her zaman public oluyor; kişisel veriler için ayrı private repo + upstream kurulumu şart (SETUP.md §8)
- Kalite aktif modele bağlı: repoda model sabitleme yok; PDF derleme + görsel inceleme token maliyetini artırıyor
- Otomatik başvuru yok (bilinçli tasarım): gönderim her zaman elle yapılıyor

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **76.784** · Fork: **24.164** · Açık issue/PR: **14** · Son commit: **2026-12-21** · Son sürüm: **v2.4.0** (2026-12-21) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — son commit ve v2.4.0 sürümü 2026-12-21'de (2026-12-21) yayımlandı; 14 açık issue/PR ile düzenli bakım sürüyor.

## Best practices
- **Yeni başlayan → İlk kurulum:** Fork etme; SETUP.md §8'deki tarifle private repo + upstream remote kur (fork'lar sonradan private yapılamıyor) → `tools/install_portal_clis.py` çalıştır → `/setup` ile profili doldur.
- **Kalite odaklı profil:** `/setup` aşamasında unvan değil işin kendisini yaz: projeler, araçlar, ölçülebilir başarılar → çıktı kalitesini belirleyen tek en büyük faktör bu.
- **Kendi pazarına uyarlama:** Danimarka dışındaysan `/scrape` için `/add-portal` ile yerel panonu ekle; hızlı başlangıç için ülke bağımsız `linkedin-search` (-l bayrağı) ve `freehire-search` CLI'larını kullan.
- **Güncel kalma:** Raw `master` çekme; etiketli release'e güncelle → `check_upstream_updates.py` ile hangi kişisel dosyaların değiştiğini, `upstream_triage.py` ile atlanabilir commit'leri önizle.
- **Güvenlik:** Başka fork'tan portal skill'i kopyalamadan önce tüm kodu oku (bu CLI'lar ön onaylı çalışıyor); testleri ağsız koştur (`bun test`).

**Uygulama örneği.** Bir ilanı seçip her gereksinimi özgeçmişteki kanıtıyla eşleştirin. Önerilen yeni cümlede bulunmayan bir deneyim yılı veya ölçüm varsa metni geri alın. Aynı şirketin iki rolü için başvuru durumlarını ilan kimliğiyle ayırın ve son gönderimi kendiniz inceleyin.

İlgili kaynak — [SETUP.md](https://github.com/ai-job-search-dev/ai-job-search/blob/6af107c30b3b57598b7fd68990655924734b337f/SETUP.md).

## Alternatifler
- **Standart AI sohbet + manuel düzenleme** — birkaç başvuru yapacaksan bu kurulum gereksiz
- **Teal / Rezi gibi SaaS araçları** — kurulum istemeyen, tarayıcıdan çalışan; ama veriniz onlarda ve ücretli plan gerekebilir
- **ResumeLM benzeri CV ajanları** — sadece CV/ön yazı üretir; tarama, takip, mülakat boyutu yok
- **Kendi Claude Code skill'ini yazmak** — aynı fikrin tek kişilik, basit versiyonu; bakım tamamen size kalır
- **Codex/Antigravity içinde kullanmak** — portal skill'leri hazır çalışır; tam workflow upstream'de desteklenmiyor, fork gerekir

## Karar özeti
- ✅ **Kullan:** Ciddi ve düzenli bir iş arama sürecindeysen, Claude Code aboneliğin varsa ve her başvuruyu ilana özel hazırlamak istiyorsan; ayrıca ajan tabanlı iş akışı mimarisini öğrenmek isteyenler için.
- ❌ **Kullanma:** Tek tük başvuru yapacaksan, LaTeX/terminal kurulumuyla uğraşmak istemiyorsan veya Claude Code abonelik ücretini ödemek istemiyorsan.
