"""Generate documentation images only; never starts or tests the application."""

from pathlib import Path
import argparse
import subprocess


DIRECTORY = Path(__file__).resolve().parent
CHROME = Path("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome")
SCENES = [
    ("login-desktop.png", 1440, 900, ""),
    ("login-tablet.png", 768, 1024, ""),
    ("login-mobile.png", 360, 800, ""),
    ("login-mobile-en.png", 360, 800, "?lang=en"),
    ("login-electron-window-top.png", 800, 600, ""),
    ("login-electron-window-bottom.png", 800, 600, "?scroll=bottom"),
    ("login-focus.png", 1440, 900, "?state=focus"),
    ("login-errors-mobile.png", 360, 900, "?state=errors-focus"),
    ("login-button-hover.png", 1440, 900, "?state=hover"),
    ("login-button-active.png", 1440, 900, "?state=active"),
    ("login-theme-dark-desktop.png", 1440, 900, "?theme=dark"),
    ("login-theme-light-desktop.png", 1440, 900, "?theme=light"),
    ("login-theme-dark-mobile.png", 360, 800, "?theme=dark"),
    ("login-theme-light-mobile.png", 360, 800, "?theme=light"),
    ("login-theme-light-mobile-en.png", 360, 800, "?theme=light&lang=en"),
    ("login-theme-light-focus.png", 1440, 900, "?theme=light&state=focus"),
    ("login-theme-light-errors-mobile.png", 360, 900, "?theme=light&state=errors-focus"),
    ("login-theme-light-window-top.png", 800, 600, "?theme=light"),
    ("login-theme-light-window-bottom.png", 800, 600, "?theme=light&scroll=bottom"),
]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--theme-proposal",
        action="store_true",
        help="Gerar apenas as novas imagens da proposta de tema.",
    )
    args = parser.parse_args()
    if not CHROME.is_file():
        raise SystemExit("Chrome local nao encontrado; ajustar CHROME antes de gerar.")

    for name, width, height, query in SCENES:
        if args.theme_proposal and not name.startswith("login-theme-"):
            continue
        separator = "&" if query else "?"
        command = [
            str(CHROME),
            "--headless",
            "--disable-gpu",
            "--no-first-run",
            "--no-default-browser-check",
            "--force-device-scale-factor=1",
            "--run-all-compositor-stages-before-draw",
            "--virtual-time-budget=300",
            f"--window-size={width},{height}",
            f"--screenshot={DIRECTORY / name}",
            (DIRECTORY / "reference.html").as_uri() + query + f"{separator}artboard={width}",
        ]
        result = subprocess.run(command, capture_output=True, text=True)
        if result.returncode:
            raise SystemExit(result.stderr)
        print(f"Imagem documental gerada: {name} ({width}x{height})", flush=True)


if __name__ == "__main__":
    main()
