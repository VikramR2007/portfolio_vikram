"""Build the public one-page résumé. Requires reportlab."""
from pathlib import Path

from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.pdfgen.canvas import Canvas

target = Path(__file__).resolve().parents[1] / 'public' / 'Vikram-R-Resume.pdf'
w, h = A4
left, right = 38, w - 38
ink, blue, body = '#101B31', '#174EC6', '#304058'
pdf = Canvas(str(target), pagesize=A4, invariant=True)
pdf.setAuthor('Vikram R')
pdf.setTitle('Vikram R | Electronics and Communication Engineering')
y = h - 54


def text(x, value, size=10.8, color=body, bold=False):
    pdf.setFillColor(HexColor(color))
    pdf.setFont('Helvetica-Bold' if bold else 'Helvetica', size)
    width = pdf.stringWidth(value)
    assert x + width <= right + .01, value
    pdf.drawString(x, y, value)
    return x + width


def section(name):
    global y
    y -= 20
    end = text(left, name.upper(), 10.5, blue, True)
    pdf.setStrokeColor(HexColor('#BDCEEA'))
    pdf.line(end + 10, y + 3.5, right, y + 3.5)
    y -= 22


def entry(name, detail):
    global y
    end = text(left, name, 11.5, ink, True)
    x = right - pdf.stringWidth(detail, 'Helvetica', 10)
    assert end + 8 < x
    text(x, detail, 10, blue)
    y -= 17


def paragraph(content, bullet=False):
    global y
    x = left
    if bullet:
        pdf.setFillColor(HexColor(blue))
        pdf.circle(left + 2, y + 3.6, 1.35, stroke=0, fill=1)
        x += 12
    for line in simpleSplit(content, 'Helvetica', 10.8, right - x):
        text(x, line)
        y -= 14.8
    y -= 2.5


text(left, 'Vikram R', 32, ink, True)
y -= 21
text(left, 'Electronics and Communication Engineering', 13, blue)
y -= 22
x = left
for label, url in [
    ('vik2007rajasekar@gmail.com', 'mailto:vik2007rajasekar@gmail.com'),
    ('LinkedIn', 'https://www.linkedin.com/in/vikram-r-59b18332a/'),
    ('GitHub', 'https://github.com/VikramR2007'),
    ('Portfolio', 'https://vikramr2007.github.io/portfolio_vikram/'),
]:
    end = text(x, label)
    pdf.linkURL(url, (x, y - 3, end, y + 10))
    x = end + 23
y -= 20
section('Education')
entry('Kumaraguru College of Technology', 'Expected 2028')
paragraph('B.E. in Electronics and Communication Engineering')

section('Experience')
entry('PCB Design & Manufacturing Intern  |  Sunshiv Electronic Solutions', '15–30 June 2026  |  90 hours')
paragraph('Designed schematics and routed three PCBs in Autodesk EAGLE for a 555 timer, a network lead tester and an LED sequencer. Ran electrical and design rule checks (ERC and DRC).', True)
paragraph('Soldered and tested a water-level indicator and an LED sequencer. Checked continuity and supply voltage with a multimeter and verified the LED and buzzer outputs.', True)
y -= 6
entry('Embedded Systems Intern  |  Techvolt Software Pvt. Ltd.', '2025')
paragraph('Programmed sensor inputs and output controls in Embedded C using Arduino and the 8051 architecture.', True)
paragraph('Simulated sensor interfaces in Proteus and debugged microcontroller code in Keil µVision.', True)

section('Projects')
for name, tools, work in [
    ('Solar Tracking System', 'Arduino, light-dependent resistors, servo motors',
     'Built a prototype that compares light readings from multiple sensors and drives servo motors to turn a solar panel toward the strongest light.'),
    ('5.8 GHz Microstrip Transmission Line', 'ANSYS HFSS',
     'Designed and simulated a microstrip line for 5.8 GHz Wi-Fi. Examined its impedance and electromagnetic response to study signal transmission at that frequency.'),
    ('Temperature-Controlled Fan', 'Arduino, temperature sensor',
     'Built a controller that samples temperature and activates a fan when the reading crosses a set threshold.'),
    ('Digital Dice', 'Timer and counter ICs, Proteus',
     'Designed a timer and counter circuit to display a roll on LEDs and a seven-segment display. Verified the counting sequence in Proteus.'),
    ('DoorStep TN', 'React, TypeScript, Express, PostgreSQL, Kotlin',
     'Worked on a local marketplace for ordering products and booking services. The web and Android clients share an API for customers, shop owners and service providers.'),
]:
    entry(name, tools)
    paragraph(work)
    y -= 8

section('Technical skills')
for label, skills in [
    ('Programming', 'Embedded C, C, Python, MATLAB'),
    ('Embedded systems', 'Arduino, 8051 microcontroller, sensor interfacing, servo control, Keil µVision'),
    ('PCB design and test', 'Autodesk EAGLE, manual routing, ERC, DRC, soldering, multimeter diagnostics'),
    ('Simulation', 'ANSYS HFSS, Proteus, LTspice, Vivado'),
]:
    text(left, label, 10.8, ink, True)
    text(left + 119, skills)
    y -= 18
assert y > 12, 'Content exceeds the page. Shorten the copy before exporting.'
pdf.save()
print(target, 'Bottom margin', round(y + 16))
