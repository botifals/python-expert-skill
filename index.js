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
const SKILL_VERSION = '1.1.0';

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
  ],
  performance: [
    'profiling', 'cProfile', 'memory_profiler', 'algorithm_optimization',
    'time_complexity', 'space_complexity', 'caching', 'lru_cache',
    'generator_vs_list', 'built_in_functions', 'benchmarking'
  ],
  typing: [
    'type_hints', 'mypy', 'TypedDict', 'Protocol', 'Generic',
    'Union', 'Optional', 'List', 'Dict', 'Set', 'Tuple', 'Callable',
    'type_checking', 'static_analysis'
  ],
  best_practices: [
    'pep8', 'pep20', 'pep257', 'code_review', 'naming_convention',
    'docstring', 'comment_guide', 'refactoring', 'code_smell',
    'security', 'tooling', 'packaging', 'ci_cd'
  ],
  web_framework: [
    'flask', 'fastapi', 'django', 'routing', 'templates', 'middleware'
  ],
  database: [
    'sqlalchemy', 'psycopg2', 'sqlite3', 'connection_pool', 'migration'
  ],
  data_science: [
    'pandas', 'numpy', 'matplotlib', 'seaborn', 'scikit-learn', 'dataframe'
  ],
  api_client: [
    'requests', 'httpx', 'aiohttp', 'rest_api', 'graphql', 'webhook'
  ],
  deployment: [
    'docker', 'github_actions', 'gunicorn', 'ci_cd_pipeline', 'container'
  ]
};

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
    },
    web_framework: {
      flask: 'Gunakan Flask untuk aplikasi sederhana dan mikro. Gunakan blueprint untuk organisasi kode.',
      fastapi: 'Gunakan FastAPI untuk API modern dengan type hints dan dokumentasi otomatis (Swagger/OpenAPI).',
      django: 'Gunakan Django untuk aplikasi besar dengan built-in admin, ORM, dan auth.',
      routing: 'Definisikan route yang jelas dan gunakan parameter URL yang deskriptif.',
      templates: 'Gunakan template engine (Jinja2) untuk memisahkan logika dari tampilan.',
      middleware: 'Gunakan middleware untuk fungsi yang menyilang kegunaan (logging, auth, rate limiting).'
    },
    database: {
      sqlalchemy: 'Gunakan SQLAlchemy ORM untuk interaksi database yang portable dan aman.',
      psycopg2: 'Gunakan psycopg2 untuk koneksi PostgreSQL dengan parameterized query untuk mencegah SQL injection.',
      sqlite3: 'Gunakan sqlite3 untuk database file sederhana tanpa server.',
      connection_pool: 'Gunakan connection pool untuk mengelola koneksi database secara efisien.',
      migration: 'Gunakan alembic untuk migrasi skema database secara terstruktur.'
    },
    data_science: {
      pandas: 'Gunakan pandas untuk manipulasi dan analisis data terstruktur (DataFrame).',
      numpy: 'Gunakan numpy untuk komputasi numerik dan array multi-dimensi.',
      matplotlib: 'Gunakan matplotlib untuk visualisasi data statis.',
      seaborn: 'Gunakan seaborn untuk visualisasi statistik yang lebih indah.',
      'scikit-learn': 'Gunakan scikit-learn untuk machine learning klasik (klasifikasi, regresi, clustering).',
      dataframe: 'Gunakan DataFrame pandas untuk operasi data tabular yang efisien.'
    },
    api_client: {
      requests: 'Gunakan requests untuk HTTP client sederhana dan sinkron.',
      httpx: 'Gunakan httpx untuk HTTP client yang mendukung async dan HTTP/2.',
      aiohttp: 'Gunakan aiohttp untuk HTTP client async yang berkesinambungan.',
      rest_api: 'Gunakan metode HTTP yang tepat (GET, POST, PUT, DELETE, PATCH) sesuai operasi.',
      graphql: 'Gunakan GraphQL untuk query data yang fleksibel dari satu endpoint.',
      webhook: 'Gunakan webhook untuk notifikasi real-time dari layanan eksternal.'
    },
    deployment: {
      docker: 'Gunakan Docker untuk containerisasi aplikasi agar konsisten di semua environment.',
      github_actions: 'Gunakan GitHub Actions untuk CI/CD otomatis (test, build, deploy).',
      gunicorn: 'Gunakan Gunicorn sebagai WSGI server untuk deployment aplikasi Python produksi.',
      ci_cd_pipeline: 'Bangun pipeline CI/CD yang menjalankan test, lint, dan deploy otomatis.',
      container: 'Gunakan container (Docker) untuk isolasi dependensi dan konsistensi deployment.'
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
        code: 'from typing import List, Dict, Optional, Union, Callable\n\ndef process_data(items: List[str], optional: Optional[str] = None) -> Dict[str, int]:\n    """Memproses data dengan type hints."""\n    result: Dict[str, int] = {}\n    for item in items:\n        result[item] = len(item)\n    return result\n\ndef callback_example(func: Callable[[int], str]) -> str:\n    return func(42)\n',
        description: 'Pola type hints dengan typing module untuk dokumentasi tipe data.'
      },
      TypedDict: {
        code: 'from typing import TypedDict\n\nclass User(TypedDict):\n    name: str\n    age: int\n    email: Optional[str]\n\nuser: User = {"name": "John", "age": 30}\n',
        description: 'Pola TypedDict untuk tipe dictionary dengan kunci dan tipe nilai yang spesifik.'
      },
      Protocol: {
        code: 'from typing import Protocol\n\nclass Drawable(Protocol):\n    def draw(self) -> None: ...\n\ndef render(obj: Drawable) -> None:\n    obj.draw()\n',
        description: 'Pola Protocol untuk structural subtyping (duck typing dengan type checking).'
      }
    },
    testing: {
      pytest: {
        code: 'import pytest\n\ndef test_function():\n    """Test fungsi sederhana."""\n    assert my_function(2, 3) == 5\n\n@pytest.mark.parametrize("input,expected", [\n    (1, 2),\n    (2, 4),\n    (3, 6),\n])\ndef test_parametrized(input, expected):\n    assert my_function(input, 0) == expected\n',
        description: 'Pola pengujian dengan pytest termasuk parametrized test.'
      },
      unittest: {
        code: 'import unittest\n\nclass TestMyFunction(unittest.TestCase):\n    def test_something(self):\n        self.assertEqual(my_function(2, 3), 5)\n\nif __name__ == "__main__":\n    unittest.main()\n',
        description: 'Pola pengujian dengan unittest bawaan Python.'
      },
      mocking: {
        code: 'from unittest.mock import Mock, patch\n\ndef test_with_mock():\n    mock_obj = Mock()\n    mock_obj.method.return_value = 42\n    result = mock_obj.method()\n    assert result == 42\n\n@patch("module.function")\ndef test_with_patch(mock_func):\n    mock_func.return_value = "mocked"\n    assert some_function() == "mocked"\n',
        description: 'Pola mocking dan patching untuk pengujian terisolasi.'
      }
    },
    performance: {
      lru_cache: {
        code: 'from functools import lru_cache\n\n@lru_cache(maxsize=128)\ndef expensive_function(n):\n    """Fungsi dengan hasil yang dicache."""\n    return n * n\n\n# Panggilan kedua akan menggunakan cache\nresult = expensive_function(10)\n',
        description: 'Pola caching dengan functools.lru_cache untuk fungsi yang dipanggil berulang.'
      },
      profiling: {
        code: 'import cProfile\nimport pstats\n\nprofiler = cProfile.Profile()\nprofiler.enable()\n\n# Kode yang ingin di-profile\nresult = some_function()\n\nprofiler.disable()\nstats = pstats.Stats(profiler)\nstats.sort_stats("cumulative")\nstats.print_stats(10)\n',
        description: 'Pola profiling performa dengan cProfile dan pstats.'
      },
      benchmarking: {
        code: 'import timeit\n\n# Bandingkan performa dua implementasi\ntime1 = timeit.timeit("[x for x in range(1000)]", number=1000)\ntime2 = timeit.timeit("list(range(1000))", number=1000)\n\nprint(f"List comprehension: {time1:.4f}s")\nprint(f"List range: {time2:.4f}s")\n',
        description: 'Pola benchmarking dengan timeit untuk membandingkan performa.'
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
    },
    best_practices: {
      code_review: {
        code: '# Checklist code review:\n# - [ ] Fungsi memiliki docstring\n# - [ ] Type hints digunakan\n# - [ ] Error handling spesifik\n# - [ ] Tidak ada hardcoded secrets\n# - [ ] Test coverage mencakup edge case\n# - [ ] PEP 8 diikuti\n\ndef good_function(data: list) -> dict:\n    """Contoh fungsi yang mengikuti best practice."""\n    result: dict = {}\n    for item in data:\n        result[item] = item * 2\n    return result\n',
        description: 'Pola kode yang siap untuk code review dengan best practice lengkap.'
      },
      security: {
        code: 'import os\nimport secrets\n\n# Jangan hardcode secrets\n# BAD: password = "my_secret_password"\n\n# GOOD: Gunakan environment variable\napi_key = os.environ.get("API_KEY")\nif not api_key:\n    raise ValueError("API_KEY environment variable not set")\n\n# Gunakan secrets untuk token acak\ntoken = secrets.token_urlsafe(32)\n',
        description: 'Pola keamanan untuk menangani secrets dan input sensitif.'
      },
      tooling: {
        code: '# pyproject.toml untuk tooling konfigurasi\n[tool.ruff]\nline-length = 88\nselect = ["E", "F", "W", "C4", "B"]\n\n[tool.mypy]\nstrict = true\ndisallow_untyped_defs = true\n\n[tool.black]\nline-length = 88\n',
        description: 'Konfigurasi tooling (ruff, mypy, black) untuk kualitas kode.'
      },
      refactoring: {
        code: '# Sebelum: Fungsi terlalu panjang\ndef process(data):\n    result = []\n    for item in data:\n        if item > 0:\n            result.append(item * 2)\n        else:\n            result.append(0)\n    return result\n\n# Sesudah: Dibagi menjadi fungsi kecil\ndef transform_item(item):\n    return item * 2 if item > 0 else 0\n\ndef process(data):\n    return [transform_item(item) for item in data]\n',
        description: 'Pola refactoring: bagi fungsi besar menjadi fungsi kecil yang fokus.'
      }
    },
    web_framework: {
      flask: {
        code: 'from flask import Flask, jsonify, request\n\napp = Flask(__name__)\n\n@app.route("/api/items", methods=["GET"])\ndef get_items():\n    items = [{"id": 1, "name": "Item 1"}]\n    return jsonify(items)\n\n@app.route("/api/items", methods=["POST"])\ndef create_item():\n    data = request.get_json()\n    return jsonify(data), 201\n\nif __name__ == "__main__":\n    app.run(debug=True)\n',
        description: 'Pola aplikasi Flask sederhana dengan route GET dan POST.'
      },
      fastapi: {
        code: 'from fastapi import FastAPI\nfrom pydantic import BaseModel\n\napp = FastAPI()\n\nclass Item(BaseModel):\n    name: str\n    price: float\n\n@app.get("/items")\ndef read_items():\n    return [{"name": "Item 1", "price": 10.0}]\n\n@app.post("/items")\ndef create_item(item: Item):\n    return item\n',
        description: 'Pola aplikasi FastAPI dengan Pydantic model dan automatic API docs.'
      },
      django: {
        code: 'from django.http import JsonResponse\nfrom django.views.decorators.http import require_http_methods\n\n@require_http_methods(["GET"])\ndef item_list(request):\n    items = [{"id": 1, "name": "Item 1"}]\n    return JsonResponse(items, safe=False)\n',
        description: 'Pola aplikasi Django dengan view dan JSON response.'
      }
    },
    database: {
      sqlalchemy: {
        code: 'from sqlalchemy import create_engine, Column, Integer, String\nfrom sqlalchemy.ext.declarative import declarative_base\nfrom sqlalchemy.orm import sessionmaker\n\nBase = declarative_base()\n\nclass Item(Base):\n    __tablename__ = "items"\n    id = Column(Integer, primary_key=True)\n    name = Column(String(100))\n\nengine = create_engine("sqlite:///example.db")\nBase.metadata.create_all(engine)\nSession = sessionmaker(bind=engine)\nsession = Session()\n\n# Query\nitems = session.query(Item).all()\n',
        description: 'Pola SQLAlchemy ORM dengan model dan query dasar.'
      },
      sqlite3: {
        code: 'import sqlite3\n\nconn = sqlite3.connect("example.db")\ncursor = conn.cursor()\n\ncursor.execute("CREATE TABLE IF NOT EXISTS items (id INTEGER PRIMARY KEY, name TEXT)")\ncursor.execute("INSERT INTO items (name) VALUES (?)", ("Item 1",))\nconn.commit()\n\ncursor.execute("SELECT * FROM items")\nrows = cursor.fetchall()\nconn.close()\n',
        description: 'Pola sqlite3 untuk database file sederhana.'
      },
      psycopg2: {
        code: 'import psycopg2\n\nconn = psycopg2.connect(\n    host="localhost",\n    database="mydb",\n    user="myuser",\n    password="mypassword"\n)\ncursor = conn.cursor()\n\ncursor.execute("SELECT * FROM items WHERE id = %s", (1,))\nrow = cursor.fetchone()\nconn.close()\n',
        description: 'Pola psycopg2 untuk koneksi PostgreSQL dengan parameterized query.'
      }
    },
    data_science: {
      pandas: {
        code: 'import pandas as pd\n\ndf = pd.DataFrame({\n    "name": ["Alice", "Bob", "Charlie"],\n    "age": [25, 30, 35],\n    "city": ["NYC", "LA", "Chicago"]\n})\n\n# Filter\nadults = df[df["age"] >= 30]\n\n# Group by\navg_age_by_city = df.groupby("city")["age"].mean()\n\nprint(adults)\nprint(avg_age_by_city)\n',
        description: 'Pola pandas untuk manipulasi dan analisis data terstruktur.'
      },
      numpy: {
        code: 'import numpy as np\n\narr = np.array([1, 2, 3, 4, 5])\n\n# Operasi vektor\nsquared = arr ** 2\nmean_val = np.mean(arr)\n\nprint(squared)\nprint(mean_val)\n',
        description: 'Pola numpy untuk komputasi numerik dan array multi-dimensi.'
      },
      matplotlib: {
        code: 'import matplotlib.pyplot as plt\n\nx = [1, 2, 3, 4, 5]\ny = [2, 4, 6, 8, 10]\n\nplt.plot(x, y, marker="o")\nplt.title("Contoh Plot")\nplt.xlabel("X")\nplt.ylabel("Y")\nplt.grid(True)\nplt.show()\n',
        description: 'Pola matplotlib untuk visualisasi data statis.'
      }
    },
    api_client: {
      requests: {
        code: 'import requests\n\nresponse = requests.get("https://api.example.com/items", timeout=10)\n\nif response.status_code == 200:\n    data = response.json()\n    print(data)\nelse:\n    print(f"Error: {response.status_code}")\n',
        description: 'Pola requests untuk HTTP client sederhana dan sinkron.'
      },
      httpx: {
        code: 'import httpx\n\nwith httpx.Client() as client:\n    response = client.get("https://api.example.com/items", timeout=10.0)\n    data = response.json()\n    print(data)\n',
        description: 'Pola httpx untuk HTTP client yang mendukung async dan HTTP/2.'
      },
      aiohttp: {
        code: 'import aiohttp\nimport asyncio\n\nasync def fetch_items():\n    async with aiohttp.ClientSession() as session:\n        async with session.get("https://api.example.com/items") as resp:\n            data = await resp.json()\n            print(data)\n\nasyncio.run(fetch_items())\n',
        description: 'Pola aiohttp untuk HTTP client async yang berkesinambungan.'
      }
    },
    deployment: {
      docker: {
        code: '# Dockerfile\nFROM python:3.11-slim\n\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\n\nCOPY . .\n\nEXPOSE 8000\nCMD ["gunicorn", "app:app", "--bind", "0.0.0.0:8000"]\n',
        description: 'Pola Dockerfile untuk containerisasi aplikasi Python.'
      },
      github_actions: {
        code: '# .github/workflows/ci.yml\nname: CI\n\non: [push, pull_request]\n\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v3\n      - name: Set up Python\n        uses: actions/setup-python@v4\n        with:\n          python-version: 3.11\n      - name: Install dependencies\n        run: pip install -r requirements.txt\n      - name: Run tests\n        run: pytest\n',
        description: 'Pola GitHub Actions untuk CI/CD otomatis.'
      },
      gunicorn: {
        code: '# Perintah menjalankan aplikasi dengan Gunicorn\ngunicorn -w 4 -b 0.0.0.0:8000 app:app\n\n# Dengan file konfigurasi gunicorn.conf.py\nbind = "0.0.0.0:8000"\nworkers = 4\ntimeout = 120\n',
        description: 'Pola Gunicorn sebagai WSGI server untuk deployment produksi.'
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
    const hasDocstring = /^\s*["']{3}/.test(afterFunc.trim());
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

  // Cek mutable default arguments (daftar/dict sebagai default param)
  const mutableDefaultListMatches = code.match(/def\s+\w+\([^)]*=\s*\[[^\]]*\]/g) || [];
  mutableDefaultListMatches.forEach((match) => {
    suggestions.push({
      function: match.match(/def\s+(\w+)/)[1],
      message: 'Hindari mutable default argument (list). Gunakan None dan inisialisasi di dalam fungsi.'
    });
  });
  const mutableDefaultDictMatches = code.match(/def\s+\w+\([^)]*=\s*\{[^\}]*\}/g) || [];
  mutableDefaultDictMatches.forEach((match) => {
    suggestions.push({
      function: match.match(/def\s+(\w+)/)[1],
      message: 'Hindari mutable default argument (dict). Gunakan None dan inisialisasi di dalam fungsi.'
    });
  });

  // Cek hardcoded secrets/password
  const secretPatterns = [
    /password\s*=\s*["'][^"']+["']/i,
    /api_key\s*=\s*["'][^"']+["']/i,
    /secret\s*=\s*["'][^"']+["']/i,
    /token\s*=\s*["'][^"']+["']/i
  ];
  secretPatterns.forEach((pattern) => {
    if (pattern.test(code)) {
      errors.push({
        line: 'unknown',
        message: 'Terdapat hardcoded secret/credential. Gunakan environment variable.'
      });
    }
  });

  // Cek print statement (sebaiknya gunakan logging)
  const printMatches = code.match(/print\s*\(/g) || [];
  if (printMatches.length > 0) {
    warnings.push({
      line: 'multiple',
      message: 'Terdapat ' + printMatches.length + ' print statement. Pertimbangkan gunakan logging module untuk produksi.'
    });
  }

  // Cek magic numbers (angka literal 3 digit ke atas)
  const numberMatches = code.match(/\b\d{3,}\b/g) || [];
  if (numberMatches.length > 0) {
    suggestions.push({
      line: 'multiple',
      message: 'Terdapat angka literal besar (' + numberMatches.join(', ') + '). Pertimbangkan gunakan konstanta bernama.'
    });
  }

  // Cek type hints keberadaan
  const funcWithTypeHint = code.match(/def\s+\w+\([^)]*:\s*\w+/g) || [];
  const funcWithoutTypeHint = code.match(/def\s+\w+\([^)]*\):/g) || [];
  const functionsWithoutHint = funcWithoutTypeHint.filter(f => !funcWithTypeHint.some(f2 => f2.includes(f.match(/def\s+(\w+)/)[1])));
  if (functionsWithoutHint.length > 0 && category !== 'basics') {
    suggestions.push({
      line: 'multiple',
      message: functionsWithoutHint.length + ' fungsi tidak memiliki type hints. Pertimbangkan tambahkan type hints (PEP 484).'
    });
  }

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
