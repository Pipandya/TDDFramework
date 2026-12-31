import ExcelJS from 'exceljs';
import { test, expect } from '@playwright/test';

async function writeExcelTest(
    searchTxt: string,replaceTxt: string | number,change: { rowChange: number; colChange: number },
    filePath: string) {
    const wb = new ExcelJS.Workbook();
    await wb.xlsx.readFile(filePath);

    const workSheet = wb.getWorksheet('Sheet1');
    if (!workSheet) return;

    const output = readExcel(workSheet, searchTxt);

    if (output.row !== -1 && output.column !== -1) {
        const cell = workSheet.getCell(
            output.row + change.rowChange,
            output.column + change.colChange
        );
        cell.value = replaceTxt;
        await wb.xlsx.writeFile(filePath);
    }
}

function readExcel(workSheet: ExcelJS.Worksheet, searchTxt: string) {
    const output = { row: -1, column: -1 };

    workSheet.eachRow((row, rowNumber) => {
        row.eachCell((cell, colNumber) => {
            if (cell.value === searchTxt) {
                output.row = rowNumber;
                output.column = colNumber;
            }
        });
    });

    return output;
}

test('upload-download excel validation', async ({ page }) => {
    const textSearch = 'Mango';
    const updateValue = '350';
    const filePath = '/Users/Indrajeet/Downloads/download.xlsx';

    await page.goto('https://rahulshettyacademy.com');

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download' }).click();
    const download = await downloadPromise;
    await download.saveAs(filePath);

    await writeExcelTest(textSearch, updateValue, { rowChange: 0, colChange: 2 }, filePath);

    await page.locator('#fileinput').setInputFiles(filePath);

    const textLocator = page.getByText(textSearch);
    const desiredRow = page.getByRole('row').filter({ has: textLocator });
    await expect(desiredRow.locator('#cell-4-undefined')).toContainText(updateValue);
});
