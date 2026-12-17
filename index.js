/**
 * Python Expert Skill - Entry Point dengan Topologi Terstruktur
 *
 * Arsitektur:
 *   run(args)           -> Entry point & router utama
 *   getCategory()       -> Router ke modul/domain Python
 *   getBestPractice()   -> Pedoman standar kode (PEP, dll.)
 *   getCodePattern()    -> Pola kode reusable untuk setiap domain
 *   validateCode()      -> Validasi kode terhadap best practice
 *
 * Dependency produksi: Tidak ada (pure Node.js)
 */

'use strict';

const SKILL_NAME = 'python-expert-skill';
const SKILL_VERSION = '1.0.0';

const PYTHON_MODULES = {
  basics: [
    'syntax', 'variables', 'data_types', 'operators', 'string_formatting',
    'input_output', 'comments', 'indentation'
  ],
  control_flow: [
    'if_elif_else', 'for_loop', 'while_loop', 'match_case', 'break_continue',
    'pass', 'else_on_loop', 'ternary_operator'
  ],
  data_structures: [
    'list', 'dict', 'set', 'tuple', 'list_comprehension',
    'dict_comprehension', 'set_comprehension', 'generator_expression',
    'collections', 'namedtuple', 'deque', 'defaultdict'
  ],
  functions: [
    'def_function', 'lambda', 'args_kwargs', 'decorator', 'generator',
    'yield', 'yield_from', 'recursion', 'closure', 'partial'
  ],
  oop: [
    'class', 'inheritance', 'polymorphism', 'encapsulation', 'abstraction',
    'abstract_class', 'interface', 'property', 'staticmethod', 'classmethod',
    'dunder_methods', 'mixin', 'composition'
  ],
  async: [
    'asyncio', 'async_await', 'async_for', 'async_with', 'task',
    'gather', 'create_task', 'event_loop', 'coroutine', 'future'
  ],
  error_handling: [
    'try_except', 'try_except_finally', 'custom_exception',
    'exception_chaining', 'context_manager', 'assert', 'warnings'
  ],
  file_io: [
    'open_close', 'with_statement', 'pathlib', 'reading_writing',
    'json_serialization', 'csv', 'pickle', 'binary_files', 'temp_files'
  ],
  modules_packages: [
    'import_statement', 'from_import', 'alias_import', 'init_py',
    'pip_install', 'venv', 'virtual_env', 'name_main', 'package_structure'
  ],
  testing: [
    'unittest', 'pytest', 'test_fixture', 'mocking', 'patch',
    'test_coverage', 'parametrized_test', 'assertion', 'test_discovery'
  ]
};

/**
 * Mengambil kategori modul Python berdasarkan nama modul.
 * @param {string} module - Nama modul Python (contoh: 'oop', 'async', 'basics')
 * @returns {string|null} Nama kategori atau null jika tidak ditemukan
 */
function getCategory(module) {
  if (!module || typeof module !== 'string') {
    return null;
  }
  const normalized = module.toLowerCase().trim();
  if (PYTHON_MODULES[normalized]) {
    return normalized;
  }
  for (const [category, topics] of Object.entries(PYTHON_MODULES)) {
    if (topics.includes(normalized)) {
      return category;
    }
  }
  return null;
}

/**
 * Mengambil pedoman best practice untuk kategori tertentu.
 * @param {string} category - Kategori modul Python
 * @param {string} topic - Topik spesifik (opsional)
 * @returns {Object} Pedoman best practice
 */
function getBestPractice(category, topic = null) {
  const practices = {
    basics: {
      general: 'Gunakan variabel dengan nama deskriptif (snake_case). Hindari nama variabel satu huruf kecuali untuk loop sederhana.',
      syntax: 'Python menggunakan indentasi 4 spasi. Hindari campuran tab dan spasi.',
      variables: 'Gunakan UPPER_CASE untuk konstanta, snake_case untuk variabel dan fungsi.'
    },
    control_flow: {
      general: 'Gunakan match-case (Python 3.10+) untuk percabangan multi-cabang yang kompleks.',
      loops: 'Hindari modifikasi list saat iterating. Gunakan list comprehension untuk transformasi sederhana.'
    },
    data_structures: {
      general: 'Pilih struktur data yang tepat untuk kebutuhan. Gunakan set untuk membership test yang cepat.',
      comprehension: 'Gunakan list comprehension untuk transformasi sederhana, hindari nested comprehension yang kompleks.'
    },
    functions: {
      general: 'Satu fungsi, satu tanggung jawab (Single Responsibility Principle).',
      decorator: 'Gunakan decorator untuk fungsi yang menyilang kegunaan (cross-cutting concerns) seperti logging, auth.',
      generator: 'Gunakan generator (yield) untuk dataset besar untuk menghemat memori.'
    },
    oop: {
      general: 'Gunakan komposisi daripada warisan jika memungkinkan (composition over inheritance).',
      class: 'Gunakan CamelCase untuk nama class, snake_case untuk method dan attribute.',
      encapsulation: 'Gunakan _protected dan __private untuk mengindikasikan visibility (konvensi Python).'
    },
    async: {
      general: 'Hindari blokir event loop dengan operasi sinkron di dalam async function.',
      error: 'Selalu tangani exception dalam async task agar tidak diam-diam gagal.'
    },
    error_handling: {
      general: 'Tangani exception yang spesifik, hindari bare except:.',
      custom: 'Buat custom exception class yang mewarisi Exception untuk error domain-specific.'
    },
    file_io: {
      general: 'Selalu gunakan with statement untuk manajemen file agar file otomatis ditutup.',
      pathlib: 'Gunakan pathlib daripada os.path untuk manipulasi path yang lebih modern.'
    },
    modules_packages: {
      general: 'Gunakan virtual environment (venv) untuk isolasi dependensi proyek.',
      import: 'Hindari import * (wildcard import) kecuali diperlukan.'
    },
    testing: {
      general: 'Tulis test untuk setiap fungsi publik. Target coverage minimal 80%.',
      pytest: 'Gunakan pytest untuk fitur yang lebih kaya dibanding unittest bawaan.'
    },
    performance: {
      general: 'Profil sebelum optimasi. Jangan optimasi premature.',
      caching: 'Gunakan functools.lru_cache untuk fungsi yang dipanggil berulang dengan argumen sama.'
    },
    typing: {
      general: 'Gunakan type hints untuk fungsi publik dan library agar mudah dipahami IDE dan developer.',
      mypy: 'Jalankan mypy secara teratur untuk deteksi error tipe secara statis.'
    },
    best_practices: {
      pep8: 'Ikuti PEP 8 untuk gaya penulisan kode Python.',
      pep20: 'Ingat Zen of Python: "Beautiful is better than ugly. Explicit is better than implicit."',
      pep257: 'Tulis docstring untuk setiap modul, class, dan fungsi publik.'
    }
  };

  const categoryPractices = practices[category] || practices.best_practices;
  if (topic && categoryPractices[topic]) {
    return {
      category,
      topic,
      practice: categoryPractices[topic],
      source: 'PEP 8 / PEP 20 / PEP 257 / Community Best Practice'
    };
  }

  return {
    category,
    practices: categoryPractices,
    source: 'PEP 8 / PEP 20 / PEP 257 / Community Best Practice'
  };
}
/**
 * Mengambil pola kode reusable untuk kategori dan topik tertentu.
 * @param {string} category - Kategori modul Python
 * @param {string} topic - Topik spesifik
 * @returns {Object} Pola kode dengan contoh implementasi
 */
function getCodePattern(category, topic) {
  const patterns = {
    oop: {
      class: {
        code: 'class ClassName:\n    def __init__(self, param):\n        self.param = param\n\n    def method_name(self):\n        """Documentasi method."""\n        return self.param\n',
        description: 'Pola class dasar Python dengan docstring dan type hints.'
      },
      inheritance: {
        code: 'class ParentClass:\n    def method(self):\n        pass\n\nclass ChildClass(ParentClass):\n    def method(self):\n        super().method()\n        # Logika tambahan child class\n',
        description: 'Pola warisan (inheritance) dengan super() untuk memanggil method parent.'
      },
      decorator: {
        code: 'def decorator_name(func):\n    def wrapper(*args, **kwargs):\n        print(f"Memanggil {func.__name__}")\n        return func(*args, **kwargs)\n    return wrapper\n\n@decorator_name\ndef my_function():\n    pass\n',
        description: 'Pola decorator untuk menambahkan fungsi ke fungsi lain tanpa modify source.'
      }
    },
    async: {
      async_await: {
        code: 'import asyncio\n\nasync def fetch_data():\n    await asyncio.sleep(1)\n    return {"data": "contoh"}\n\nasync def main():\n    result = await fetch_data()\n    print(result)\n\nasyncio.run(main())\n',
        description: 'Pola async/await dasar dengan asyncio.'
      },
      async_with: {
        code: 'import asyncio\n\nclass AsyncResource:\n    async def __aenter__(self):\n        print("Membuka resource")\n        return self\n\n    async def __aexit__(self, exc_type, exc, tb):\n        print("Menutup resource")\n\nasync def main():\n    async with AsyncResource() as res:\n        print("Menggunakan resource")\n\nasyncio.run(main())\n',
        description: 'Pola async context manager dengan __aenter__ dan __aexit__.'
      }
    },
    functions: {
      decorator: {
        code: 'from functools import wraps\n\ndef my_decorator(func):\n    @wraps(func)\n    def wrapper(*args, **kwargs):\n        print(f"Sebelum {func.__name__}")\n        result = func(*args, **kwargs)\n        print(f"Setelah {func.__name__}")\n        return result\n    return wrapper\n',
        description: 'Pola decorator dengan functools.wraps untuk mempertahankan metadata fungsi asli.'
      },
      generator: {
        code: 'def fibonacci_generator(n):\n    a, b = 0, 1\n    for _ in range(n):\n        yield a\n        a, b = b, a + b\n\nfor num in fibonacci_generator(10):\n    print(num)\n',
        description: 'Pola generator dengan yield untuk menghemat memori pada dataset besar.'
      }
    },
    error_handling: {
      try_except: {
        code: 'try:\n    result = risky_operation()\nexcept SpecificException as e:\n    print(f"Error: {e}")\n    raise\nexcept Exception as e:\n    print(f"Error tidak terduga: {e}")\nfinally:\n    print("Selalu dieksekusi")\n',
        description: 'Pola penanganan exception dengan try/except/finally.'
      },
      custom_exception: {
        code: 'class CustomError(Exception):\n    """Exception kustom untuk domain tertentu."""\n    pass\n\ntry:\n    raise CustomError("Pesan error spesifik")\nexcept CustomError as e:\n    print(f"Menangani error kustom: {e}")\n',
        description: 'Pola custom exception class yang mewarisi Exception.'
      }
    },
    file_io: {
      with_statement: {
        code: 'from pathlib import Path\n\nfile_path = Path("contoh.txt")\n\n# Membaca file\nwith file_path.open("r", encoding="utf-8") as f:\n    content = f.read()\n\n# Menulis file\nwith file_path.open("w", encoding="utf-8") as f:\n    f.write("Konten baru")\n',
        description: 'Pola operasi file dengan pathlib dan with statement.'
      },
      json_serialization: {
        code: 'import json\n\ndata = {"nama": "Contoh", "nilai": 100}\n\nwith open("data.json", "w", encoding="utf-8") as f:\n    json.dump(data, f, indent=2)\n\nwith open("data.json", "r", encoding="utf-8") as f:\n    loaded = json.load(f)\n',
        description: 'Pola serialisasi dan deserialisasi JSON.'
      }
    },
    typing: {
      type_hints: {
        code: 'from typing import List, Dict, Optional, Union\n\ndef process_data(items: List[str], optional_param: Optional[str] = None) -> Dict[str, int]:\n    """Memproses data dan mengembalikan dictionary."""\n    result: Dict[str, int] = {}\n    for item in items:\n        result[item] = len(item)\n    return result\n',
        description: 'Pola type hints dengan typing module untuk dokumentasi tipe data.'
      }
    },
    testing: {
      pytest: {
        code: 'import pytest\n\ndef test_function():\n    """Test fungsi sederhana."""\n    assert my_function(2, 3) == 5\n\n@pytest.mark.parametrize("input,expected", [\n    (1, 2),\n    (2, 4),\n    (3, 6),\n])\ndef test_parametrized(input, expected):\n    assert my_function(input, 0) == expected\n',
        description: 'Pola pengujian dengan pytest termasuk parametrized test.'
      }
    },
    basics: {
      variables: {
        code: '# Konstanta: UPPER_CASE\nMAX_RETRIES = 3\n\n# Variabel: snake_case\nuser_name = "John Doe"\nuser_age = 25\n\n# String formatting (f-string, Python 3.6+)\nmessage = f"Halo, {user_name}. Umur: {user_age}"\n',
        description: 'Pola penamaan variabel dan string formatting dengan f-string.'
      },
      list_comprehension: {
        code: '# List comprehension dasar\nsquares = [x**2 for x in range(10)]\n\n# Dengan kondisi\neven_squares = [x**2 for x in range(10) if x % 2 == 0]\n\n# Nested (hanya jika masih readable)\nmatrix = [[1, 2], [3, 4]]\nflattened = [num for row in matrix for num in row]\n',
        description: 'Pola list comprehension untuk transformasi data yang ringkas.'
      }
    }
    };

  const categoryPatterns = patterns[category] || {};
  if (topic && categoryPatterns[topic]) {
    return {
      category,
      topic,
      code: categoryPatterns[topic].code,
      description: categoryPatterns[topic].description,
      language: 'python'
    };
  }

  return {
    category,
    available_topics: Object.keys(categoryPatterns),
    total_patterns: Object.keys(categoryPatterns).length
  };
}

/**
 * Memvalidasi kode Python terhadap best practice dasar.
 * @param {string} code - Kode Python yang akan divalidasi
 * @param {string} category - Kategori modul (opsional)
 * @returns {Object} Hasil validasi dengan daftar error dan peringatan
 */
function validateCode(code, category = null) {
  const errors = [];
  const warnings = [];
  const suggestions = [];

  if (!code || typeof code !== 'string') {
    return {
      valid: false,
      errors: ['Kode tidak boleh kosong'],
      skill: SKILL_NAME
    };
  }

  const lines = code.split('\n');

  lines.forEach((line, index) => {
    if (line.startsWith('\t')) {
      warnings.push({
        line: index + 1,
        message: 'Gunakan spasi (4 spasi) bukan tab untuk indentasi (PEP 8)'
      });
    }
  });

  if (/except\s*:/.test(code)) {
    errors.push({
      line: 'unknown',
      message: 'Hindari bare except:. Tangani exception yang spesifik.'
    });
  }

  const funcMatches = code.match(/def\s+(\w+)\s*\([^)]*\):/g) || [];
  funcMatches.forEach((match) => {
    const funcName = match.match(/def\s+(\w+)/)[1];
    const funcIndex = code.indexOf(match);
    const afterFunc = code.substring(funcIndex + match.length);
    const hasDocstring = /^\s*["\']{3}/.test(afterFunc.trim());
    if (!hasDocstring && funcName !== '__init__') {
      suggestions.push({
        function: funcName,
        message: 'Pertimbangkan menambahkan docstring (PEP 257)'
      });
    }
  });

  lines.forEach((line, index) => {
    if (line.length > 79) {
      warnings.push({
        line: index + 1,
        message: 'Baris melebihi 79 karakter (PEP 8 rekomendasi)'
      });
    }
  });

  const classMatches = code.match(/class\s+(\w+)/g) || [];
  classMatches.forEach((match) => {
    const className = match.match(/class\s+(\w+)/)[1];
    if (!/^[A-Z][a-zA-Z0-9]*$/.test(className)) {
      errors.push({
        line: 'unknown',
        message: 'Nama class \'' + className + '\' harus CamelCase (PEP 8)'
      });
    }
  });

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    suggestions,
    skill: SKILL_NAME,
    category,
    timestamp: new Date().toISOString()
  };
}

/**
 * Menjalankan skill Python Expert dengan routing berdasarkan modul dan aksi.
 * @param {Object} args - Argumen dari agent
 * @param {string} args.module - Nama modul Python atau topik
 * @param {string} args.action - Aksi: 'best_practice', 'code_pattern', 'validate', 'category'
 * @param {string} args.topic - Topik spesifik dalam modul (opsional)
 * @param {string} args.code - Kode Python untuk divalidasi (jika action: validate)
 * @returns {Promise<Object>} Hasil eksekusi skill
 */
async function run(args) {
  try {
    if (!args) {
      return {
        success: false,
        error: 'Argumen tidak boleh kosong',
        skill: SKILL_NAME
      };
    }

    if (!args.module || typeof args.module !== 'string') {
      return {
        success: false,
        error: 'Parameter "module" wajib diisi (contoh: oop, async, basics, data_structures)',
        skill: SKILL_NAME,
        availableModules: Object.keys(PYTHON_MODULES)
      };
    }

    const { module, action = 'best_practice', topic, code } = args;
    const category = getCategory(module);

    if (!category) {
      return {
        success: false,
        error: 'Modul "' + module + '" tidak dikenali',
        skill: SKILL_NAME,
        availableModules: Object.keys(PYTHON_MODULES),
        availableTopics: Object.values(PYTHON_MODULES).flat()
      };
    }

    switch (action) {
      case 'best_practice':
        return {
          success: true,
          skill: SKILL_NAME,
          version: SKILL_VERSION,
          module: module,
          category: category,
          topic: topic || 'general',
          data: getBestPractice(category, topic)
        };

      case 'code_pattern':
        return {
          success: true,
          skill: SKILL_NAME,
          version: SKILL_VERSION,
          module: module,
          category: category,
          topic: topic,
          data: getCodePattern(category, topic)
        };

      case 'validate':
        if (!code) {
          return {
            success: false,
            error: 'Parameter "code" wajib diisi untuk aksi validate',
            skill: SKILL_NAME
          };
        }
        return {
          success: true,
          skill: SKILL_NAME,
          version: SKILL_VERSION,
          module: module,
          category: category,
          data: validateCode(code, category)
        };

      case 'category':
        return {
          success: true,
          skill: SKILL_NAME,
          version: SKILL_VERSION,
          module: module,
          category: category,
          data: {
            category,
            topics: PYTHON_MODULES[category] || [],
            total_topics: (PYTHON_MODULES[category] || []).length
          }
        };

      default:
        return {
          success: false,
          error: 'Aksi "' + action + '" tidak dikenali',
          skill: SKILL_NAME,
          availableActions: ['best_practice', 'code_pattern', 'validate', 'category']
        };
    }

  } catch (error) {
    return {
      success: false,
      error: error.message || 'Kesalahan tidak diketahui',
      skill: SKILL_NAME,
      timestamp: new Date().toISOString()
    };
  }
}

module.exports = {
  run,
  getCategory,
  PYTHON_MODULES,
  getBestPractice,
  getCodePattern,
  validateCode
};