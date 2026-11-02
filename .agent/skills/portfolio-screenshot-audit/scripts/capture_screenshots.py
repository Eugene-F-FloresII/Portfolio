#!/usr/bin/env python3
"""
capture_screenshots.py
Captures desktop, tablet, and mobile screenshots of the portfolio website using Playwright with local Chrome.
Outputs images to the specified output folder (default: .screenshots/).
"""

import os
import sys
import argparse
from pathlib import Path

def capture_screenshots(html_path=None, output_dir=None):
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        print("Error: Playwright is not installed. Run 'pip install playwright'.")
        sys.exit(1)

    project_root = Path(__file__).resolve().parent
    while project_root != project_root.parent:
        if (project_root / "index.html").exists():
            break
        project_root = project_root.parent

    if not html_path:
        html_path = project_root / "index.html"
    else:
        html_path = Path(html_path).resolve()

    if not html_path.exists():
        print(f"Error: Target HTML file not found at {html_path}")
        sys.exit(1)

    if not output_dir:
        output_dir = project_root / ".screenshots"
    else:
        output_dir = Path(output_dir).resolve()

    output_dir.mkdir(parents=True, exist_ok=True)
    file_url = html_path.as_uri()

    viewports = {
        "desktop_full": {"width": 1440, "height": 900, "full_page": True},
        "desktop_hero": {"width": 1440, "height": 900, "full_page": False},
        "laptop_hero": {"width": 1024, "height": 768, "full_page": False},
        "tablet_full": {"width": 768, "height": 1024, "full_page": True},
        "mobile_full": {"width": 390, "height": 844, "full_page": True},
        "mobile_hero": {"width": 390, "height": 844, "full_page": False},
    }

    print(f"Capturing screenshots from: {file_url}")
    print(f"Output directory: {output_dir}")

    captured_files = []

    with sync_playwright() as p:
        browser = p.chromium.launch(channel="chrome")
        for name, config in viewports.items():
            page = browser.new_page(viewport={"width": config["width"], "height": config["height"]})
            page.goto(file_url, wait_until="networkidle")
            # Wait brief moment for any font or transition stability
            page.wait_for_timeout(400)
            target_path = output_dir / f"{name}.png"
            page.screenshot(path=str(target_path), full_page=config["full_page"])
            print(f"  [OK] Captured {name} ({config['width']}x{config['height']}) -> {target_path.name}")
            captured_files.append(str(target_path))
            page.close()
        browser.close()

    print(f"\nAll {len(captured_files)} screenshots captured successfully!")
    return captured_files

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Capture screenshots of portfolio.")
    parser.add_argument("--html", help="Path to index.html", default=None)
    parser.add_argument("--out", help="Output directory", default=None)
    args = parser.parse_args()
    capture_screenshots(args.html, args.out)
