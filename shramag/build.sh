#!/bin/sh
npm install --frozen-lockfile && mode='production' npm run build && cd magazine_dist && python3 build_magazine_file.py
