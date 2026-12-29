# CC0-1.0, Almighty 3D
"""Inspect local GLB extension markers. Never change the models or send them anywhere."""
import argparse
from collections import Counter
import json
from pathlib import Path
import struct
import unicodedata


LABELS = {
    '0': ('VRM 0.x', 'VRM 0.x'),
    '1': ('VRM 1.0', 'VRM 1.0'),
    'both': ('VRM 1.0 / VRM 0.x', 'VRM 1.0 / VRM 0.x'),
    'plain': ('GLB，沒有 VRM 標記', 'GLB、VRM の印なし'),
    'short': ('檔頭不完整', 'ヘッダーが途中で切れています'),
    'type': ('不是以 JSON 區塊開頭的 GLB 2', '最初に JSON がある GLB 2 形式ではありません'),
    'length': ('長度有誤，請重新取得原檔', '記録された長さが合いません。再取得してください'),
    'large': ('JSON 超過此範例的 16 MiB 上限', 'JSON がこの例の上限 16 MiB を超えています'),
    'json': ('JSON 格式有誤', 'JSON を読み取れません'),
    'extensions': ('extensions 欄位格式有誤', '拡張情報の形式を確認してください'),
    'read': ('無法開啟檔案或資料夾', 'ファイルかフォルダーを開けません'),
}


def inspect(file):
    with file.open('rb') as f:
        header = f.read(20)
        if len(header) != 20:
            return 'short'
        magic, version, size, n, kind = struct.unpack('<4sIII4s', header)
        if (magic, version, kind) != (b'glTF', 2, b'JSON'):
            return 'type'
        if size != file.stat().st_size or n > size - 20 or n % 4:
            return 'length'
        if n > 16 * 1024 * 1024:
            return 'large'
        try:
            doc = json.loads(f.read(n).decode('utf-8'))
        except (ValueError, RecursionError):
            return 'json'
    if not isinstance(doc, dict):
        return 'json'
    ext = doc.get('extensions', {})
    if not isinstance(ext, dict):
        return 'extensions'
    versions = ('VRM', 'VRMC_vrm')
    if any(key in ext and not isinstance(ext[key], dict) for key in versions):
        return 'extensions'
    if 'VRM' in ext:
        return 'both' if 'VRMC_vrm' in ext else '0'
    return '1' if 'VRMC_vrm' in ext else 'plain'


def safe_name(file):
    return ''.join(ch if unicodedata.category(ch)[0] != 'C' else '?' for ch in file.name)


def main():
    parser = argparse.ArgumentParser(description='VRM 0.x / 1.0 / GLB')
    parser.add_argument('--lang', choices=['zh-TW', 'ja'], default='zh-TW')
    parser.add_argument('--summary', action='store_true')
    parser.add_argument('paths', metavar='FILE_OR_FOLDER', nargs='+', type=Path)
    args = parser.parse_args()
    lang = int(args.lang == 'ja')
    counts = Counter()

    def report(file, key):
        counts[key] += 1
        print(safe_name(file), LABELS[key][lang])

    for item in args.paths:
        try:
            if item.is_dir():
                files = sorted((f for f in item.iterdir() if f.suffix.lower() in {'.vrm', '.glb'}
                                and not f.is_symlink() and f.is_file()), key=lambda f: f.name.lower())
            else:
                files = [item]
        except OSError:
            report(item, 'read')
            continue
        for file in files:
            try:
                code = inspect(file) if file.is_file() else 'read'
            except OSError:
                code = 'read'
            report(file, code)
    if not counts:
        print(('找不到 .vrm 或 .glb 檔案', '.vrm と .glb が見つかりません')[lang])
    elif args.summary:
        print('合計', sum(counts.values()))
        for key in LABELS:
            if counts[key]:
                print(' ', counts[key], LABELS[key][lang])


if __name__ == '__main__':
    main()
