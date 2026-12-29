# Fikir Konseyi Arenası (AI Council Arena)

Tamamen tarayıcıda çalışan (statik HTML, CSS, JS — **GitHub Pages** uyumlu), modern ve sinematik çoklu ajanlı yapay zeka tartışma arenası.

## Özellikler

- **Prestijli Konsey Masası Estetiği:** Obsidyen arka plan, altın vurgular, glassmorphism kartlar, 4 özel portre ve mobil/masaüstü tam uyum.
- **4 Zıt ve Özelleştirilebilir Karakter:**
  - **Selim Karadağ** — *Acımasız Yatırımcı*
  - **Zeki Poyraz** — *Kaotik Komedyen*
  - **Defne Yılmaz** — *Paranoyak Güvenlik & Risk Uzmanı*
  - **Bilge Demir** — *Stoacı Filozof*
  - İsim, unvan, kişilik prompt'u ve vurgu rengi düzenlenebilir (`localStorage`).
- **Gerçek Zincirleme Tartışma Mekaniği:**
  - **Kaos Seviyesi Kaydırıcısı (1–10):** Medeni oturumdan tam çapraz ateşe.
  - **1. Tur:** Her üye konuya keskin giriş yapar.
  - **2. Tur:** Her üye önceki konuşmaları okuyup doğrudan isim vererek cevap verir / laf sokar.
  - **Araya Gir (Masaya Yumruk Vur):** Yeni bir bilgi veya itiraz fırlatarak 3. (ve devam) turları tetikleyebilirsiniz.
- **Canlı Oylama & Paylaşılabilir Konsey Kararı Kartı:**
  - Tek tek **ONAY** / **RET** oylaması + 1 cümlelik gerekçe.
  - Finalde en sert alıntı, oy dağılımı ve nihai hüküm kartı.
  - Tek tıkla **PNG Poster İndirme** veya **Özeti Kopyalama**.
- **API Entegrasyonu & Demo Modu:**
  - **Gemini API (`gemini-3.5-flash-lite`, `gemini-3.8-flash` + canlı model listesi)** veya **Groq API (`llama-3.3-70b-versatile`)** desteği (anahtarlar yalnızca tarayıcınızda `localStorage` içinde saklanır).
  - API anahtarı olmadan anında denenebilen **2 hazır demo senaryosu** (*Gece 3'te Çorbacı*, *Kripto & AI Düğün*) ve özel konular için akıllı demo simülasyonu.

## Dosya Yapısı

```text
├── index.html
├── style.css
├── app.js
├── assets/
│   ├── investor.jpg
│   ├── comedian.jpg
│   ├── security.jpg
│   └── philosopher.jpg
└── .github/workflows/pages.yml
```
