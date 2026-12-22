"""Generate the public résumé with only approved professional information."""
from pathlib import Path
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.units import mm
ROOT=Path(__file__).parent
font="/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
bold="/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
pdfmetrics.registerFont(TTFont("Sans",font));pdfmetrics.registerFont(TTFont("SansBold",bold))
navy=colors.HexColor("#123449");teal=colors.HexColor("#096c6d");gray=colors.HexColor("#344759")
def style(name,font="Sans",size=10,leading=15,color=gray,after=5):
    return ParagraphStyle(name,fontName=font,fontSize=size,leading=leading,textColor=color,spaceAfter=after,alignment=TA_LEFT)
title=style("Title","SansBold",22,27,navy,6)
subtitle=style("Subtitle","SansBold",11,16,teal,8)
heading=style("Heading","SansBold",11,16,teal,5)
body=style("Body",size=9.7,leading=14,after=6)
small=style("Small",size=8.5,leading=12,after=8)
items=[]
def p(text,s=body):items.append(Paragraph(text,s))
def section(name,paras):
    items.append(Spacer(1,7));p(name,heading)
    for para in paras:p(para)
p("Rafael Vitor Silva Marques",title)
p("Tecnologia da Informação | IA aplicada | Computação Forense",subtitle)
p('Belo Horizonte, MG · <link href="https://github.com/Rafaelvsmarques" color="#096c6d">GitHub: Rafaelvsmarques</link> · <link href="https://www.linkedin.com/in/rafaelvsmarques33/" color="#096c6d">LinkedIn</link>',small)
section("Perfil profissional",["Trajetória em suporte técnico N1/N2, consultoria, ensino de informática e perícia judicial de informática. Experiência em diagnóstico, documentação técnica, investigação de evidências digitais, consultas estruturadas de dados e verificação de integridade. Interesse em inteligência artificial aplicada, automação, desenvolvimento Full Stack e cibersegurança."])
section("Experiência profissional",["<b>Perícia digital e assistência técnica judicial</b> - exame de evidências, registros técnicos, arquivos e metadados; elaboração de análises e relatórios técnicos; preservação e integridade das informações.","<b>Consultoria e suporte técnico em TI</b> - suporte N1/N2, diagnóstico de incidentes, orientação de usuários, atendimento de chamados e documentação.","<b>Ensino de informática</b> - instrução e orientação no uso de ferramentas digitais e fundamentos técnicos."])
section("Formação e desenvolvimento",["Graduação em Análise e Desenvolvimento de Sistemas (ADS), concluída em 15/06/2024. Universidade Pitágoras Unopar Anhanguera; colação em 13/04/2026. Estudos de pós-graduação em Gestão e Governança de TI. Curso de IA do Curso em Vídeo, módulo 1, em andamento."])
section("Tecnologias e competências",["<b>Experiência técnica:</b> Python (scripts de análise), SQLite, Windows, Linux, sistemas e logs, FFmpeg, ffprobe, Poppler, Guymager, Autopsy, The Sleuth Kit, FTK Imager e hashes. Suporte, documentação, análise de problemas e confidencialidade.","<b>Em desenvolvimento:</b> HTML, CSS, JavaScript, TypeScript, React, APIs REST, FastAPI, Node.js, PostgreSQL, IA generativa, RAG, Ollama, Docker, testes e segurança de aplicações."])
section("Portfólio",["Projetos educacionais de IA, suporte técnico, automação, infraestrutura, análise de dados, computação forense e segurança, com dados sintéticos, testes e assistência de IA documentada. <link href='https://github.com/Rafaelvsmarques' color='#096c6d'>Conheça os repositórios.</link>"])
section("Disponibilidade",["Presencial, híbrido e remoto em Belo Horizonte e região metropolitana; exclusivamente remoto nas demais localidades. Interesse em oportunidades de TI, IA aplicada, desenvolvimento e cibersegurança."])
def footer(canvas,doc):
    canvas.saveState();canvas.setStrokeColor(colors.HexColor("#cddbe1"));canvas.line(17*mm,15*mm,A4[0]-17*mm,15*mm);canvas.setFont("Sans",7.5);canvas.setFillColor(gray);canvas.drawString(17*mm,10*mm,"Currículo público | Atualizado em 21/12/2026");canvas.drawRightString(A4[0]-17*mm,10*mm,str(doc.page));canvas.restoreState()
SimpleDocTemplate(str(ROOT/"assets/Curriculo_Publico_Rafael_Marques.pdf"),pagesize=A4,rightMargin=17*mm,leftMargin=17*mm,topMargin=15*mm,bottomMargin=20*mm,title="Currículo público - Rafael Marques",author="Rafael Vitor Silva Marques").build(items,onFirstPage=footer,onLaterPages=footer)
