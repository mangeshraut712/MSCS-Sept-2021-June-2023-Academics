"""Typeset the archived exercises in a temporary working directory."""

from pathlib import Path
import re
import subprocess
import tempfile
import textwrap


def literal_block(text, first, after):
    """Restore code originally marked up with math delimiters and line breaks."""
    start = text.index(first)
    end = text.index(after, start)
    code = text[start:end].replace('$', '').replace('\\\\', '').expandtabs(2).strip()
    code = '\n'.join(textwrap.fill(line, width=86, replace_whitespace=False, subsequent_indent="    ")
                     if len(line) > 86 else line for line in code.splitlines())
    block = '\\begingroup\\scriptsize\n\\begin{verbatim}\n' + code + '\n\\end{verbatim}\n\\endgroup\n'
    return text[:start] + block + text[end:]


def prepare(name, text):
    if name == "CS_521_Final_2022.tex":
        text = text.replace(r'^\logb a', r'^{\log_b a}').replace(r'^\frac{1}{2}', r'^{\frac{1}{2}}')
        text = re.sub(r'\^\\log_\{(.)\} (.)', r'^{\\log_\1 \2}', text)
        text = literal_block(text, "$#include", r"\reference")
        text = text.replace(r'\reference', r'\par\textbf{Reference} ')
        text = text.replace('\\\\\n[', '\\\\\n{}[')
        text = literal_block(text, "class GFG", "Time Complexity: Sorting")
        text = text.replace('/reference', r'\par\textbf{Reference}').replace('Lecture #2',r'Lecture \#2')
    text = text.replace(r'\\Reference', r'\par Reference').replace(r'\\Program', r'\par Program')
    if name == 'CS_521_hw4_2022.tex':
        text = text.replace("國立臺灣大學", "National Taiwan University")
        text = literal_block(text, "import java.util", "Output")
    if 'https://' in text:
        text = text.replace(r'\begin{document}', r'\usepackage{xurl}\begin{document}')
        text = re.sub(r'https://[^\s\\]+', lambda m: r'\url{' + m[0] + '}', text)
    return text.replace('Design & Algorithms', r'Design \& Algorithms').replace('≥',r'$\geq$').replace('∈',r'$\in$')


def main():
    course = Path(__file__).resolve().parent
    output = course / "build"
    output.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory() as work:
        for source in sorted((course / "Handouts").glob("CS_521_*_2022.tex")):
            staged = Path(work) / source.name
            staged.write_text(prepare(source.name, source.read_text(encoding="utf-8")), encoding="utf-8")
            subprocess.run(["tectonic", "--untrusted", "--outdir", str(output), staged.name],
                           cwd=work, check=True)


if __name__ == "__main__":
    main()
