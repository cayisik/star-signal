# ai-job-search — Claude Code üzerinde çalışan, tüm iş arama sürecini yöneten AI başvuru framework'ü

**Repo:** https://github.com/ai-job-search-dev/ai-job-search · **Dil:** Python (portal CLI'ları TypeScript/Bun, CV'ler LaTeX) · **Lisans:** MIT

> ↻ 2026-12-03: repo yeniden adlandırıldı — `MadsLorentzen/ai-job-search` → `ai-job-search-dev/ai-job-search`. Analiz 2026-11-02 tarihli; o gün 74.396 yıldız, son push 2026-11-30.

## Ne işe yarar?
Claude Code'u tam kapsamlı bir iş başvuru asistanına dönüştüren şablon repo. Profilini bir kez dolduruyorsun; sistem ilanları tarayıp uyum puanlıyor (`/scrape`, `/rank`), seçtiğin ilana özel CV ve ön yazıyı LaTeX ile üretiyor (`/apply`), mülakat hazırlığı yapıyor (`/interview`) ve başvuru sonuçlarını takip ediyor (`/outcome`). Proje sahibi bunu kendi iş aramasında kullanmış: 69 başvuru, 20 ilk mülakat, 1 imzalı kontrat.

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
- Çok aktif: bugün bile commit var; CI, güvenlik guard'ları, düzenli release ve katkı rehberi mevcut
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
- **Canlı (2026-12-03):** Yıldız: **74.398** · Fork: **23.694** · Açık issue/PR: **17** · Son push: 2026-12-02 · Son sürüm: **v2.2.0** (2026-11-30)
- Son commit: 18 Ekim 2026 (bugün) · Yıldız: ~52.3k · Açık issue: 6 (açık PR: 29) · Son sürüm: v1.7.2 (29 Eylül 2026)
- Değerlendirme: **çok aktif** — Mart 2026'da açıldı, 361 commit, düzenli sürümlü release'ler, CI ve katkı kuralları işliyor

## Best practices
- **Yeni başlayan → İlk kurulum:** Fork etme; SETUP.md §8'deki tarifle private repo + upstream remote kur (fork'lar sonradan private yapılamıyor) → `tools/install_portal_clis.py` çalıştır → `/setup` ile profili doldur.
- **Kalite odaklı profil:** `/setup` aşamasında unvan değil işin kendisini yaz: projeler, araçlar, ölçülebilir başarılar → çıktı kalitesini belirleyen tek en büyük faktör bu.
- **Kendi pazarına uyarlama:** Danimarka dışındaysan `/scrape` için `/add-portal` ile yerel panonu ekle; hızlı başlangıç için ülke bağımsız `linkedin-search` (-l bayrağı) ve `freehire-search` CLI'larını kullan.
- **Güncel kalma:** Raw `master` çekme; etiketli release'e güncelle → `check_upstream_updates.py` ile hangi kişisel dosyaların değiştiğini, `upstream_triage.py` ile atlanabilir commit'leri önizle.
- **Güvenlik:** Başka fork'tan portal skill'i kopyalamadan önce tüm kodu oku (bu CLI'lar ön onaylı çalışıyor); testleri ağsız koştur (`bun test`).

## Alternatifler
- **Standart AI sohbet + manuel düzenleme** — birkaç başvuru yapacaksan bu kurulum gereksiz
- **Teal / Rezi gibi SaaS araçları** — kurulum istemeyen, tarayıcıdan çalışan; ama veriniz onlarda ve ücretli plan gerekebilir
- **ResumeLM benzeri CV ajanları** — sadece CV/ön yazı üretir; tarama, takip, mülakat boyutu yok
- **Kendi Claude Code skill'ini yazmak** — aynı fikrin tek kişilik, basit versiyonu; bakım tamamen size kalır
- **Codex/Antigravity içinde kullanmak** — portal skill'leri hazır çalışır; tam workflow upstream'de desteklenmiyor, fork gerekir

## Karar özeti
- ✅ **Kullan:** Ciddi ve düzenli bir iş arama sürecindeysen, Claude Code aboneliğin varsa ve her başvuruyu ilana özel hazırlamak istiyorsan; ayrıca ajan tabanlı iş akışı mimarisini öğrenmek isteyenler için.
- ❌ **Kullanma:** Tek tük başvuru yapacaksan, LaTeX/terminal kurulumuyla uğraşmak istemiyorsan veya Claude Code abonelik ücretini ödemek istemiyorsan.
