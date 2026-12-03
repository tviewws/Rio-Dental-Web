import json
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SOURCE_DIR = ROOT / "assets" / "service-detail-originals"
OUTPUT_DIR = ROOT / "client" / "public" / "images"
DATA_PATH = ROOT / "client" / "src" / "data" / "serviceDetails.json"
WIDTHS = (384, 640, 768, 1024, 1280)
EXPECTED = {
    "diagnostics", "general-preventive", "oral-surgery", "children", "orthodontics",
    "restorative", "cosmetic", "gum-treatment", "emergency",
}


def main() -> None:
    sources = {path.name.removesuffix("-source.jpg"): path for path in SOURCE_DIR.glob("*-source.jpg")}
    missing = EXPECTED - sources.keys()
    extra = sources.keys() - EXPECTED
    if missing or extra:
        raise SystemExit(f"Expected exactly nine category originals. Missing={sorted(missing)}; extra={sorted(extra)}")

    OUTPUT_DIR.mkdir(parents=True, exist_ok=True)
    total_bytes = 0
    dimensions = {}
    for category, source in sorted(sources.items()):
        with Image.open(source) as original:
            image = ImageOps.exif_transpose(original).convert("RGB")
            if image.width < max(WIDTHS):
                raise SystemExit(f"Refusing to upscale {source.name} from {image.width}px")
            dimensions[category] = (max(WIDTHS), round(image.height * max(WIDTHS) / image.width))
            for width in WIDTHS:
                height = round(image.height * width / image.width)
                derivative = image.resize((width, height), Image.Resampling.LANCZOS)
                target = OUTPUT_DIR / f"service-detail-{category}-{width}.webp"
                derivative.save(target, "WEBP", quality=81, method=6, exif=b"")
                total_bytes += target.stat().st_size
                print(f"{target.relative_to(ROOT)}\t{width}x{height}\t{target.stat().st_size:,} bytes")

    records = json.loads(DATA_PATH.read_text(encoding="utf-8"))
    for record in records:
        image_category = Path(record["image"]).name.removeprefix("service-detail-").removesuffix("-1280.webp")
        record["imageWidth"], record["imageHeight"] = dimensions[image_category]
    DATA_PATH.write_text(json.dumps(records, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Created {len(EXPECTED) * len(WIDTHS)} WebP derivatives; aggregate output {total_bytes:,} bytes.")


if __name__ == "__main__":
    main()
