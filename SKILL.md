---
name: python-expert-skill
version: 1.0.0
description: "Skill Cline untuk membantu AI menulis kode Python tingkat ahli dengan topologi terstruktur, pemisahan concern, dan pedoman best practice. Saat pengguna perlu menulis, mereview, atau mengoptimasi kode Python, gunakan skill ini."
metadata:
  requires:
    bins: ["node"]
---

# Python Expert Skill

Skill ini menyediakan topologi terstruktur untuk membantu AI menulis kode Python yang bersih, efisien, dan sesuai standar industri. Skill ini mengadopsi pola modular dengan pemisahan concern (separation of concerns) agar AI dapat dengan mudah menavigasi berbagai domain pemrograman Python.

## Tujuan

- Membantu AI menulis kode Python tingkat ahli (expert level)
- Menyediakan topologi terstruktur dengan kategori modul yang jelas
- Memberikan pedoman best practice (PEP 8, PEP 20, PEP 257)
- Membantu dalam code review, refactoring, dan optimasi performa
- Membuat konsistensi dalam penulisan kode Python di seluruh proyek

## Topologi & Arsitektur

```
python-expert-skill/
├── index.js              -> Entry point & router utama
│   ├── run(args)         -> Fungsi utama, router berdasarkan kategori
│   ├── getCategory()     -> Router ke modul/domain Python
│   ├── getBestPractice() -> Pedoman standar kode (PEP, dll.)
│   ├── getCodePattern()  -> Pola kode reusable untuk setiap domain
│   └── validateCode()    -> Validasi kode terhadap best practice
│
├── Modules (Kategori):
│   ├── basics            -> Sintaks, variabel, tipe data, operator
│   ├── control_flow      -> if, for, while, match-case
│   ├── data_structures   -> list, dict, set, tuple, comprehensions
│   ├── functions         -> def, lambda, decorators, generators
│   ├── oop               -> class, inheritance, polymorphism, encapsulation
│   ├── async             -> asyncio, await, async for, async with
│   ├── error_handling    -> try, except, finally, custom exceptions
│   ├── file_io           -> open, with, pathlib, serialization
│   ├── modules_packages  -> import, __init__.py, pip, venv
│   ├── testing           -> unittest, pytest, mocking
│   ├── performance       -> profiling, optimization, memory
│   ├── typing            -> type hints, mypy, static analysis
│   └── best_practices    -> PEP 8, PEP 20, PEP 257, code review
│
└── Resources:
    ├── Python Official Docs -> https://docs.python.org/3/
    ├── PEP Index            -> https://peps.python.org/
    └── PyPI                 -> https://pypi.org/
```

## Kategori Modul & Fungsi

| Kategori | Fungsi Utama | Contoh Topik |
|----------|-------------|--------------|
| `basics` | Sintaks dasar | variabel, tipe data, operator, string formatting |
| `control_flow` | Pengontrol alur | if/elif/else, for, while, match-case, break/continue |
| `data_structures` | Struktur data | list, dict, set, tuple, comprehensions |
| `functions` | Fungsi & dekorator | def, lambda, args/kwargs, decorator, generator, yield |
| `oop` | Pemrograman berorientasi objek | class, inheritance, polymorphism, encapsulation |
| `async` | Pemrograman asinkron | asyncio, async/await, async for, async with |
| `error_handling` | Penanganan error | try/except/finally, custom exception, context manager |
| `file_io` | Input/output file | open(), with, pathlib, JSON, CSV, pickle |
| `modules_packages` | Modul & paket | import, __init__.py, pip, venv |
| `testing` | Pengujian | unittest, pytest, mock, fixture, test coverage |
| `performance` | Optimasi | profiling, cProfile, memory_profiler, algoritma efisien |
| `typing` | Statis typing | type hints, mypy, TypedDict, Protocol, Generic |
| `best_practices` | Standar kode | PEP 8, PEP 20, PEP 257, code review checklist |
| `web_framework` | Web Framework | flask, fastapi, django, routing, templates |
| `database` | Database | sqlalchemy, psycopg2, sqlite3, connection_pool |
| `data_science` | Data Science | pandas, numpy, matplotlib, seaborn, scikit-learn |
| `api_client` | API Client | requests, httpx, aiohttp, rest_api, graphql |
| `deployment` | Deployment | docker, github_actions, gunicorn, ci_cd_pipeline |

## Langkah Eksekusi Skill

1. **Identifikasi kebutuhan** — Tentukan domain Python yang dibutuhkan (OOP, async, data structures, dll.)
2. **Router** — `run(args)` menerima `module` dan `action`, lalu menentukan kategori melalui `getCategory()`
3. **Ambil pedoman** — `getBestPractice()` memberikan standar kode yang relevan
4. **Ambil pola kode** — `getCodePattern()` memberikan contoh kode reusable
5. **Validasi** — `validateCode()` memeriksa kode terhadap best practice
6. **Hasilkan kode** — Kembalikan kode Python yang siap pakai dengan komentar dan dokumentasi

## Contoh Penggunaan

```javascript
const skill = require('./index.js');

// Ambil pedoman OOP Python
const oop = skill.run({
  module: 'oop',
  action: 'best_practice',
  topic: 'class_design'
});

// Ambil pola kode async
const asyncPattern = skill.run({
  module: 'async',
  action: 'code_pattern',
  topic: 'async_with'
});

// Validasi kode Python
const validation = skill.run({
  module: 'best_practices',
  action: 'validate',
  code: 'def func(x):\n    return x + 1'
});
```

## Aturan Keamanan & Best Practice

- **Jangan** menyimpan API key, password, atau credential di dalam kode Python
- Gunakan environment variable untuk konfigurasi sensitif
- Ikuti PEP 8 untuk gaya penulisan kode
- Gunakan type hints untuk kode yang lebih maintainable
- Tulis docstring untuk setiap fungsi dan class (PEP 257)
- Tangani exception dengan spesifik, jangan gunakan `bare except:`

## Referensi

- [Python Official Documentation](https://docs.python.org/3/)
- [Python Tutorial](https://docs.python.org/3/tutorial/)
- [PEP Index](https://peps.python.org/)
- [PEP 8 — Style Guide](https://peps.python.org/pep-0008/)
- [PEP 20 — Zen of Python](https://peps.python.org/pep-0020/)
- [PEP 257 — Docstring Conventions](https://peps.python.org/pep-0257/)
- [Python Package Index (PyPI)](https://pypi.org/)

## Instalasi

```bash
# Dari GitHub
npx skills add botifals/python-expert-skill

# Pengujian lokal
cd /storage/emulated/0/proyek/rule ai/rule coding/python-expert-skill
npm test
```