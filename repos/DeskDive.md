# DeskDive — Yapay zekâ ajanlarına ekran, fare ve klavye erişimi sağlayan Rust aracı

**Repo:** https://github.com/lymvista/DeskDive · **Dil:** Rust · **Lisans:** MIT OR Apache-2.0

## Ne işe yarar?
DeskDive ekran görüntülerini seçtiğiniz modele iletir ve masaüstü eylemlerini uygular. Kullanıcı ekrandaki panelden işlemi durdurabilir ve riskli adımları yerel olarak onaylayabilir.

## Kullanım alanları
- Masaüstü uygulamasında form doldurmak.
- Bir çizim aracında taslak hazırlamak.
- Arayüz akışını test hesabıyla denemek.
- MCP istemcisine ekran erişimi eklemek.

## Avantajlar
- Yerel Ollama desteği var.
- Kontrol paneli ekran görüntülerinde gizlenir.
- Standart modda MCP yerel onayı veremez.
- Çevrimdışı sistem kontrolü sunar.

## Dezavantajlar
- Wayland için doğrulanmış destek görüntü yakalamayla sınırlı.
- Bulut modeli ekran içeriğini alır.
- Mikrofon açılırsa ses de iletilebilir.
- Yakalama süresi modelin yanıt süresini kapsamaz.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **6.810** · Fork: **768** · Açık issue/PR: **31** · Son commit: [2026-12-28](https://github.com/lymvista/DeskDive/commit/d2e175e0620d495cd08d168d7fea26f5af0ca343) · Son sürüm: [v0.5.2](https://github.com/lymvista/DeskDive/releases/tag/v0.5.2) (2026-12-26) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/lymvista/DeskDive)
- Değerlendirme (2026-12-28): aktif

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Model bağlamadan deskdive self-check çalıştırın.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Ollama adresini 127.0.0.1 ile sınırlandırın.
- **Senaryo:** Deneme → **Nasıl kullanılır:** Boş bir belgede durdurma düğmesini sınayın.

## Alternatifler
- Playwright — Tarayıcıya özgü tekrarlanabilir testler için.
- Hammerspoon — macOS üzerinde sabit kısayollar için.

## Karar özeti
- ✅ **Kullan:** Masaüstü ajanını gözetim altında çalıştıracaksanız.
- ❌ **Kullanma:** Wayland üzerinde doğrulanmış yerel giriş desteği gerekiyorsa.
