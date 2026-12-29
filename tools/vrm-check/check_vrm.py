# CC0-1.0, Almighty 3D
import json, struct, sys
from pathlib import Path

def inspect(file):
    with file.open('rb') as f:
        header = f.read(20)
        if len(header) != 20:
            return '檔頭不完整'
        magic, version, size, n, kind = struct.unpack('<4sIII4s', header)
        if (magic, version, kind) != (b'glTF', 2, b'JSON'):
            return '不是以 JSON 區塊開頭的 GLB 2'
        if size != file.stat().st_size or n > size - 20 or n % 4:
            return '長度有誤，請重新取得原檔'
        if n > 16 * 1024 * 1024:
            return 'JSON 超過此範例的 16 MiB 上限'
        doc = json.loads(f.read(n))
    ext = doc.get('extensions', {})
    if not isinstance(ext, dict):
        return 'extensions 欄位格式有誤'
    kinds = [v for k, v in [('VRMC_vrm', 'VRM 1.0'), ('VRM', 'VRM 0.x')] if k in ext]
    return ' / '.join(kinds) or 'GLB，沒有 VRM 標記'

for name in sys.argv[1:]:
    try:
        print(Path(name).name, inspect(Path(name)))
    except (OSError, ValueError, TypeError, AttributeError, RecursionError) as err:
        print(Path(name).name, type(err).__name__)
