# underlay — Apple Silicon Mac’te tam ekran Linux sanal makinesi

**Repo:** https://github.com/seg6/underlay · **Dil:** Swift · **Lisans:** GPL-3.0

## Ne işe yarar?
Underlay, Apple silicon Mac'te Linux'u sanal makine olarak çalıştırır ve iki masaüstü arasında kısayolla geçiş yapar. macOS'u silmeden veya diski yeniden bölmeden Arch, Fedora, Ubuntu ya da Debian deneyebilirsin. Geçiş tuşu ⌃⌥⌘H'dir.

## Kullanım alanları
- Mac'te Linux masaüstünü denemek.
- Linux'a özgü geliştirme aracı kullanmak.
- Uygulamayı iki işletim sisteminde sınamak.
- Dağıtımlar arasındaki farkı görmek.

## Avantajlar
- **Mac kurulumu yerinde kalır:** Linux sanal diskte çalışıyor.
- **Hızlı geçiş:** tam ekran masaüstleri tek kısayolla değişiyor.
- **Dört dağıtım hazır:** Arch, Fedora, Ubuntu ve Debian seçilebiliyor.
- **Kodu açık:** GPL-3.0 ile incelenebilir ve değiştirilebilir.

## Dezavantajlar
- **Yalnız yeni Mac'ler:** Apple silicon ve macOS 26 ya da üstü gerekiyor.
- **İlk açılış engellenebilir:** macOS uygulamayı güvenlik ayarından elle onaylatabilir.
- **Video işi zayıf:** Linux tarafında görüntü çözme işlemciyle yapılıyor.
- **USB paylaşımı deneysel;** ses ve görüntü aygıtlarını kapsamıyor.
- **Aynı anda tek makine çalışıyor;** var olan Linux bölümünü kullanma isteği hâlâ açık ([#15](https://github.com/seg6/underlay/issues/15)).

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **204** · Fork: **22** · Açık issue/PR: **2** · Son commit: [2026-12-30](https://github.com/seg6/underlay/commit/e6f57decd61b89494e7c9bdcc4811356a836168f) · Son sürüm: [v0.5.0](https://github.com/seg6/underlay/releases/tag/v0.5.0) (2026-12-29) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/seg6/underlay)
- Değerlendirme (2026-12-30): **etkin** — v0.5.0 yayımlanmış, erken aşamada. Belgeler ve kayıtlar incelendi, sanal makine kurulmadı.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** 1–3 GB indirme ve sanal disk için boş alan bırakıp Ubuntu veya Debian ile başla.
- **Senaryo:** Günlük kullanım → **Nasıl kullanılır:** Önemli dosyaları yalnız sanal diskte tutma, Mac veya uzak depoya yedekle.
- **Senaryo:** USB aygıtı → **Nasıl kullanılır:** Asıl veriyi bağlamadan önce boş bir bellekle okuma ve yazma dene.

## Alternatifler
- **UTM** — Farklı işletim sistemleri ve ayrıntılı sanal makine ayarı istiyorsan.
- **OrbStack** — Masaüstü yerine Linux terminali ve konteyner yeterliyse.
- **Asahi Linux** — Destekleyen Mac'te Linux'u doğrudan donanımda çalıştırmak istiyorsan.

## Karar özeti
- ✅ **Kullan:** macOS 26 kullanan Apple silicon Mac'te Linux masaüstüne hızlı geçiş istiyorsan.
- ❌ **Kullanma:** Intel Mac, donanımla video çözme, tam USB desteği veya aynı anda birkaç makine gerekiyorsa.
