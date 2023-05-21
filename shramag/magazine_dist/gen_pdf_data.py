def gen_base64_data_and_write_to_file(source_file='./magazine_dist/source.pdf'):
    wrapper_code_prefix = """export const pdfData = `data:application/pdf;base64, """
    wrapper_code_postfix = """`;"""
    print("Generating pdf data file ...")

    import base64
    with open(source_file, "rb") as pdf_file:
        encoded_string = base64.b64encode(pdf_file.read())
        encoded_string = encoded_string.decode('utf-8')
        pdf_data_file_contents = wrapper_code_prefix + encoded_string + wrapper_code_postfix
        with open('./src/pdf_data.js', 'w') as file:
            file.write(pdf_data_file_contents)
            return True

if __name__ == '__main__':
    gen_base64_data_and_write_to_file()
