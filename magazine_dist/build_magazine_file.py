import json
import os


def load_javascript_file(path):
    with open(path, 'r') as file:
        file_contents = file.read()
        file_contents = json.dumps(file_contents)
        file_contents = file_contents[1:-1]
    return file_contents


def escape_js_content(file_path='../dist/build/static/js/bundle.min.js'):
    contents = load_javascript_file(file_path)
    replace_ops = [['\n', '\\n'], ['`', '\`'], ["'", "\'"], ['"', '\"']]
    for op in replace_ops:
        contents = contents.replace(op[0], op[1])

    ## contents = contents.replace('\\', '\\\\')
    ## contents = contents.replace('/', '\/')
    # contents = contents.replace('\n', '\\n')
    ## contents = contents.replace('\t', '\\t')
    ## contents = contents.replace('\0', '\\0')
    # contents = contents.replace('`', '\`')
    # contents = contents.replace("'", "\'")
    # contents = contents.replace('"', '\"')
    ## contents = contents.replace('${', '\\${')
    return contents


def get_edition_name():
    import datetime
    # from dateutil import relativedelta
    # next_month = datetime.date.today() + relativedelta.relativedelta(months=1)
    return "2023-06" #next_month.strftime("%Y-%m")

#final expected filename example: ಶ್ರಮಜೀವಿ ಕೃಷಿ ಜೂನ್ 2023
def generate_magazine_dist_file():
    try:
        output_file_name = f'shramajeevi_magazine-{get_edition_name()}.pdf.html'
        os.system('mkdir -p dist')
        os.system('mkdir -p ../releases')
        js_bundle_file_path = '../dist/build/static/js/bundle.min.js'
        content = "const jsCode = `" + escape_js_content(js_bundle_file_path) + "`;"
        with open('./dist/min_escaped.js', 'w') as file:
            file.write(content)
        os.system(f" cat head.html ./dist/min_escaped.js tail.html > dist/{output_file_name}")
        os.system(f"cp dist/{output_file_name} ../releases/")
    except Exception as e:
        print('Error: ', str(e))


if __name__ == '__main__':
    generate_magazine_dist_file()
