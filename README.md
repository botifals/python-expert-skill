# Python Expert Skill

Skill Cline untuk membantu AI menulis kode Python tingkat ahli dengan topologi terstruktur, pemisahan concern, dan pedoman best practice.

## Fitur

- **18 kategori modul Python**: basics, control_flow, data_structures, functions, oop, async, error_handling, file_io, modules_packages, testing, performance, typing, best_practices, web_framework, database, data_science, api_client, deployment
- **Router terstruktur**: `run(args)` menerima module + action, lalu route ke fungsi yang sesuai
- **Best practice database**: Pedoman PEP 8, PEP 20, PEP 257 untuk setiap kategori
- **Code patterns**: Contoh kode reusable untuk setiap topik (class, decorator, generator, async/await, try/except, pytest, dll.)
- **Code validator**: Validasi statis kode Python terhadap best practice (indentasi, bare except, docstring, CamelCase class, baris > 79 karakter)
- **Installable**: Via `npx skills add botifals/python-expert-skill`

## Instalasi

```bash
# Dari GitHub
npx skills add botifals/python-expert-skill

# Pengujian lokal
cd /storage/emulated/0/proyek/rule ai/rule coding/python-expert-skill
npm test
```

## Contoh Penggunaan

```javascript
const skill = require('./index.js');

// Ambil pedoman best practice OOP
skill.run({ module: 'oop', action: 'best_practice', topic: 'class' });

// Ambil pola kode async/await
skill.run({ module: 'async', action: 'code_pattern', topic: 'async_await' });

// Validasi kode Python
skill.run({
  module: 'basics',
  action: 'validate',
  code: 'def myfunc():\n    return 1'
});

// Lihat kategori yang tersedia
skill.run({ module: 'oop', action: 'category' });
```

## Struktur Topologi

```
index.js
├── run(args)           -> Entry point & router utama
├── getCategory()       -> Router ke modul Python
├── getBestPractice()   -> Pedoman standar kode (PEP)
├── getCodePattern()    -> Pola kode reusable
└── validateCode()      -> Validasi kode terhadap best practice
```

## Referensi

- [Python Official Documentation](https://docs.python.org/3/)
- [PEP 8 — Style Guide](https://peps.python.org/pep-0008/)
- [PEP 20 — Zen of Python](https://peps.python.org/pep-0020/)
- [PEP 257 — Docstring Conventions](https://peps.python.org/pep-0257/)
- [Python Package Index (PyPI)](https://pypi.org/)

## Lisensi

MIT