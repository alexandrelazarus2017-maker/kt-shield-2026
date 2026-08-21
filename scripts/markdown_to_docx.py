from pathlib import Path
import re
import sys

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor


def shade(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:fill"), fill)
    tc_pr.append(shd)


def set_cell_text(cell, text, bold=False):
    cell.text = ""
    paragraph = cell.paragraphs[0]
    run = paragraph.add_run(text.strip())
    run.bold = bold
    run.font.size = Pt(8.5)
    cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER


def clean_markdown(text):
    text = re.sub(r"\*\*(.*?)\*\*", r"\1", text)
    text = re.sub(r"\*(.*?)\*", r"\1", text)
    text = re.sub(r"`(.*?)`", r"\1", text)
    text = re.sub(r"\[([^\]]+)\]\([^\)]+\)", r"\1", text)
    return text.replace("  ", " ").strip()


def is_table_separator(line):
    return bool(re.fullmatch(r"\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?", line.strip()))


def add_table(document, rows):
    parsed = []
    for row in rows:
        cells = [clean_markdown(cell) for cell in row.strip().strip("|").split("|")]
        parsed.append(cells)
    if not parsed:
        return
    columns = max(len(row) for row in parsed)
    table = document.add_table(rows=0, cols=columns)
    table.style = "Table Grid"
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    for index, row in enumerate(parsed):
        cells = table.add_row().cells
        for col in range(columns):
            value = row[col] if col < len(row) else ""
            set_cell_text(cells[col], value, bold=index == 0)
            if index == 0:
                shade(cells[col], "163A4A")
                for run in cells[col].paragraphs[0].runs:
                    run.font.color.rgb = RGBColor(255, 255, 255)
            elif index % 2 == 0:
                shade(cells[col], "EAF1F3")
    document.add_paragraph()


def convert(source_path, output_path):
    lines = Path(source_path).read_text(encoding="utf-8").splitlines()
    document = Document()
    section = document.sections[0]
    section.top_margin = Cm(2)
    section.bottom_margin = Cm(2)
    section.left_margin = Cm(2)
    section.right_margin = Cm(2)
    styles = document.styles
    styles["Normal"].font.name = "Aptos"
    styles["Normal"]._element.rPr.rFonts.set(qn("w:eastAsia"), "Aptos")
    styles["Normal"].font.size = Pt(10.5)
    for style_name, size, color in [("Title", 22, "163A4A"), ("Heading 1", 16, "163A4A"), ("Heading 2", 13, "0F596B"), ("Heading 3", 11.5, "0F596B")]:
        style = styles[style_name]
        style.font.name = "Aptos Display"
        style.font.size = Pt(size)
        style.font.color.rgb = RGBColor.from_string(color)

    header = section.header.paragraphs[0]
    header.text = "KINGSTECH  |  KT-SHIELD 2026"
    header.alignment = WD_ALIGN_PARAGRAPH.RIGHT
    header.runs[0].font.size = Pt(8)
    header.runs[0].font.color.rgb = RGBColor(93, 113, 121)
    footer = section.footer.paragraphs[0]
    footer.text = "Dossiê informativo de pré-lançamento — uso confidencial"
    footer.alignment = WD_ALIGN_PARAGRAPH.CENTER
    footer.runs[0].font.size = Pt(8)
    footer.runs[0].font.color.rgb = RGBColor(93, 113, 121)

    index = 0
    while index < len(lines):
        line = lines[index]
        if not line.strip():
            index += 1
            continue
        if line.startswith("|"):
            table_rows = []
            while index < len(lines) and lines[index].startswith("|"):
                if not is_table_separator(lines[index]):
                    table_rows.append(lines[index])
                index += 1
            add_table(document, table_rows)
            continue
        if line.startswith("# "):
            paragraph = document.add_paragraph(style="Title")
            paragraph.alignment = WD_ALIGN_PARAGRAPH.LEFT
            paragraph.add_run(clean_markdown(line[2:]))
        elif line.startswith("## "):
            document.add_heading(clean_markdown(line[3:]), level=1)
        elif line.startswith("### "):
            document.add_heading(clean_markdown(line[4:]), level=2)
        elif line.startswith("> "):
            paragraph = document.add_paragraph()
            paragraph.paragraph_format.left_indent = Cm(0.7)
            paragraph.paragraph_format.space_before = Pt(6)
            paragraph.paragraph_format.space_after = Pt(6)
            run = paragraph.add_run(clean_markdown(line[2:]))
            run.italic = True
            run.font.color.rgb = RGBColor(64, 85, 94)
        elif line.startswith("- "):
            document.add_paragraph(clean_markdown(line[2:]), style="List Bullet")
        else:
            paragraph = document.add_paragraph()
            paragraph.paragraph_format.space_after = Pt(7)
            paragraph.add_run(clean_markdown(line))
        index += 1

    document.save(output_path)


if __name__ == "__main__":
    if len(sys.argv) != 3:
        raise SystemExit("uso: markdown_to_docx.py <entrada.md> <saida.docx>")
    convert(sys.argv[1], sys.argv[2])
