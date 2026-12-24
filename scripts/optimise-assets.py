"""Create responsive WebP derivatives and the factual asset manifest.

Uses the project's existing ffmpeg binary; no packages or remote files required.
Run from the project root: python3 scripts/optimise-assets.py
Only crops/resizes/re-encodes generated masters; never invents client results.
"""
from pathlib import Path
import hashlib
import json
import struct
import subprocess

ROOT = Path(__file__).resolve().parents[1]
FFMPEG = ROOT / '.agents/skills/reanimate/scripts/node_modules/ffmpeg-static/ffmpeg'
PROVENANCE = ROOT / 'assets/editorial/provenance/generation.json'
OUTPUT = ROOT / 'assets/editorial/web'

SPECS = {
    'hero': ('Hero editorial portrait', 'Hero — illustrative editorial only',
             'Illustrative portrait of a woman with dark wavy hair against a warm sand backdrop.', .75),
    'haircut': ('Haircut and styling close-up', 'Haircut service introduction — illustration',
                'Illustrative close-up of a comb shaping dark wavy hair beside a man’s temple.', .64),
    'colour': ('Balayage or colour detail', 'Colour inspiration — not salon results',
               'Illustrative rear three-quarter view of dark waves with caramel colour accents.', .5),
    'treatment': ('Hair treatment texture', 'Hair treatment material study — illustration',
                  'Illustrative detail of damp hair and conditioning cream on a textured towel.', .5),
    'nails': ('Nail art macro', 'Nail inspiration — not salon results',
              'Illustrative close-up of terracotta and ivory nail art on a relaxed hand.', .5),
    'bridal': ('Bridal makeup editorial', 'Editorial concept only; bridal service confirmation required',
               'Illustrative bridal portrait with softly defined eye makeup, red fabric and a gold earring.', .5),
    'skincare': ('Skincare treatment detail', 'Facial service introduction — illustration',
                 'Illustrative close-up of a cosmetic brush applying cream to a woman’s cheek.', .5),
}

def dimensions(path):
    with path.open('rb') as f:
        header = f.read(24)
    if header[:8] != b'\x89PNG\r\n\x1a\n':
        raise ValueError(f'Expected PNG master: {path}')
    return struct.unpack('>II', header[16:24])

def encode(source, dest, crop, width, budget):
    x, y, cw, ch = crop
    height = round(ch * width / cw)
    filters = f'crop={cw}:{ch}:{x}:{y},scale={width}:{height}:flags=lanczos'
    for quality in (82, 78, 74, 70):
        subprocess.run([str(FFMPEG), '-y', '-hide_banner', '-loglevel', 'error',
                        '-i', str(source), '-vf', filters, '-frames:v', '1',
                        '-map_metadata', '-1', '-c:v', 'libwebp', '-quality', str(quality),
                        '-compression_level', '6', str(dest)], check=True)
        if dest.stat().st_size <= budget:
            break
    return {'path': str(dest.relative_to(ROOT)), 'width': width, 'height': height,
            'format': 'webp', 'bytes': dest.stat().st_size, 'quality': quality,
            'budget_bytes': budget, 'within_budget': dest.stat().st_size <= budget,
            'crop_source_pixels': {'x': x, 'y': y, 'width': cw, 'height': ch}}

def main():
    OUTPUT.mkdir(parents=True, exist_ok=True)
    assets = []
    for record in json.loads(PROVENANCE.read_text()):
        slug = record['slug']
        title, placement, alt, focal_x = SPECS[slug]
        source = ROOT / record['master']
        width, height = dimensions(source)
        variants = []
        crops = [('desktop', (0, 0, width, height), [768, 1152, 1536] if slug == 'hero' else [480, 800, 1200])]
        # 4:5 art direction: independent crop, not a squeezed desktop image.
        cw, ch = (int(height * .8), height) if width / height > .8 else (width, int(width / .8))
        cx = max(0, min(width - cw, round(width * focal_x - cw / 2)))
        cy = max(0, (height - ch) // 2)
        crops.append(('mobile', (cx, cy, cw, ch), [390, 585, 780]))
        for layout, crop, widths in crops:
            for out_width in sorted(set(min(w, crop[2]) for w in widths)):
                budget = (220 if layout == 'desktop' else 130) * 1024 if slug == 'hero' else 150 * 1024
                dest = OUTPUT / f'{record["id"].lower()}-{slug}-illustrative-{layout}-{out_width}.webp'
                variant = encode(source, dest, crop, out_width, budget)
                variant['layout'] = layout
                variants.append(variant)
        assets.append({
            'id': record['id'], 'title': title, 'source_type': 'generated',
            'source': {'tool': record['tool'], 'master': record['master'],
                       'provenance': str(PROVENANCE.relative_to(ROOT)),
                       'sha256': hashlib.sha256(source.read_bytes()).hexdigest()},
            'usage_rights': {'status': 'demo_use_authorized_by_user',
                            'basis': 'Custom generation; applicable provider/account terms, not a stock licence.',
                            'release_or_receipt': None, 'production_approval': 'pending',
                            'restrictions': ['No actual-client, staff, salon-interior or treatment-result claim',
                                             'No before/after or testimonial use', 'Visible illustrative disclosure required']},
            'dimensions': {'width': width, 'height': height}, 'alt_text': alt,
            'intended_placement': placement, 'is_actual_client_work': False,
            'publish_status': 'demo_illustration_only' if slug != 'bridal' else 'concept_only_service_unconfirmed',
            'disclosure': 'Illustrative image — created for this demo, not GlamHub client work.',
            'mobile_text_placement': 'Outside photograph',
            'desktop_text_safe_region': 'Left 35%; verify contrast against final copy' if slug == 'hero' else 'Outside photograph',
            'replace_with': 'Permission-cleared client-owned photograph', 'variants': variants,
            'review': {'status': 'visually_reviewed_for_demo',
                       'notes': 'Master and mobile crop reviewed; illustrative usage only. Recheck composition and text contrast in the actual page.'},
        })
    assets.append({
        'id': 'GH-08', 'title': 'Real salon interior', 'source_type': 'client_required',
        'source': None, 'usage_rights': {'status': 'awaiting_file_and_permission', 'release_or_receipt': None},
        'dimensions': None, 'alt_text': None, 'alt_text_brief': 'Describe only the actual visible room after receipt; verify location.',
        'intended_placement': 'Visit / Inside GlamHub after verification',
        'target_dimensions': {'desktop': [1920, 1080], 'mobile': [960, 720]},
        'is_actual_client_work': None, 'publish_status': 'blocked_pending_real_photo',
        'fallback': 'Text-led visit block; no synthetic or stock representation of the real salon', 'variants': []})
    manifest = {'schema_version': 1, 'project': 'GlamHub Salon',
                'asset_policy': 'Illustrations are not client work; real interior is intentionally unfilled.',
                'generated_with': 'Built-in image_gen.imagegen; exact model version not exposed',
                'delivery_format': 'WebP', 'avif_status': 'Not generated; WebP baseline verified',
                'assets': assets}
    (ROOT / 'assets/manifest.json').write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + '\n')
    count = sum(len(a['variants']) for a in assets)
    print(f'Wrote manifest for {len(assets)} slots and {count} WebP derivatives')
    for asset in assets:
        if asset['variants']:
            print(asset['id'], 'largest bytes', max(v['bytes'] for v in asset['variants']),
                  'all within budget', all(v['within_budget'] for v in asset['variants']))

if __name__ == '__main__':
    main()
