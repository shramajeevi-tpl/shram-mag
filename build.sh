#!/bin/sh
#
#if [ "$#" -ne 2 ] || ! [ -d "$1" ]; then
#  echo "Please specify source pdf"
#  exit 1
#fi

#cp $1 magazine_dist/source.pdf
npm install --frozen-lockfile &&
python3 magazine_dist/gen_pdf_data.py &&
mode='production' npm run build && cd magazine_dist && python3 build_magazine_file.py
