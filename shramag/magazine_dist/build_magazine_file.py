import json
import os
def load_javascript_file(path):
    # Read the file
    with open(path, 'r') as file:
        content = file.read()

    # Escape quotes
    content = json.dumps(content)

    # Remove the quotes added by json.dumps
    content = content[1:-1]

    return content

# Use the function
try:
    content = load_javascript_file('../dist/bundle.min.js')
    # content = content.replace('\\', '\\\\')
    # content = content.replace('/', '\/')
    content = content.replace('\n', '\\an')
    # content = content.replace('\t', '\\t')
    # content = content.replace('\0', '\\0')
    content = content.replace('`', '\`')
    content = content.replace("'", "\'")
    content = content.replace('"', '\"')
    # content = content.replace('${', '\\${')
    content = "const jsCode = `"+content+"`;"
    with open(parent_dir+'/min_escaped.js', 'w') as file:
        file.write(content)
    os.system("cd "+parent_dir+" && cat head.html min_escaped.js tail.html > index_gen.html")
except Exception as e:
    print('Error: ', str(e))
