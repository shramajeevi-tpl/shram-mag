#!/bin/sh
npm install --frozen-lockfile &&
python3 magazine_dist/gen_pdf_data.py &&
mode='production' npm run build && cd magazine_dist && python3 build_magazine_file.py
