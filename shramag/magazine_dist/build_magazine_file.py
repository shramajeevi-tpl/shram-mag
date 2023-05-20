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


def generate_magazine_dist_file():
    try:
        os.system('mkdir -p dist')
        js_bundle_file_path = '../dist/build/static/js/bundle.min.js'
        content = "const jsCode = `" + escape_js_content(js_bundle_file_path) + "`;"
        with open('./dist/min_escaped.js', 'w') as file:
            file.write(content)
        os.system(" cat head.html ./dist/min_escaped.js tail.html > shramajeevi_magazine.html")
    except Exception as e:
        print('Error: ', str(e))


if __name__ == '__main__':
    generate_magazine_dist_file()
