import fs from 'fs';
import path from 'path';
import { PDFDocument, StandardFonts, rgb } from 'pdf-lib';

const inputPath = path.resolve('docs', 'Laravel-React-Vite-Notes.md');
const outputPath = path.resolve('docs', 'Laravel-React-Vite-Notes.pdf');

const text = fs.readFileSync(inputPath, 'utf8');
const lines = text.replace(/\r\n/g, '\n').split('\n');

const pdfDoc = await PDFDocument.create();
const font = await pdfDoc.embedFont(StandardFonts.Courier);

const pageWidth = 595.28;  // A4 width in points
const pageHeight = 841.89; // A4 height in points
const margin = 48;
const fontSize = 10;
const lineHeight = 14;
const maxWidth = pageWidth - margin * 2;

function wrapLine(line, fontObj, size, width) {
    if (line.length === 0) return [''];

    const words = line.split(' ');
    const wrapped = [];
    let current = '';

    for (const word of words) {
        const candidate = current ? `${current} ${word}` : word;
        const candidateWidth = fontObj.widthOfTextAtSize(candidate, size);

        if (candidateWidth <= width) {
            current = candidate;
        } else {
            if (current) {
                wrapped.push(current);
                current = word;
            } else {
                // Handle very long words/chunks.
                let chunk = '';
                for (const ch of word) {
                    const test = chunk + ch;
                    if (fontObj.widthOfTextAtSize(test, size) <= width) {
                        chunk = test;
                    } else {
                        wrapped.push(chunk);
                        chunk = ch;
                    }
                }
                current = chunk;
            }
        }
    }

    if (current) wrapped.push(current);
    return wrapped;
}

let page = pdfDoc.addPage([pageWidth, pageHeight]);
let y = pageHeight - margin;

for (const sourceLine of lines) {
    const wrappedLines = wrapLine(sourceLine, font, fontSize, maxWidth);

    for (const line of wrappedLines) {
        if (y < margin + lineHeight) {
            page = pdfDoc.addPage([pageWidth, pageHeight]);
            y = pageHeight - margin;
        }

        page.drawText(line, {
            x: margin,
            y,
            size: fontSize,
            font,
            color: rgb(0, 0, 0),
        });

        y -= lineHeight;
    }
}

const pdfBytes = await pdfDoc.save();
fs.writeFileSync(outputPath, pdfBytes);

console.log(`Created PDF: ${outputPath}`);
