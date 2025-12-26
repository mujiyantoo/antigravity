import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import * as XLSX from 'xlsx';

const DB_PATH = path.join(process.cwd(), 'registrations.json');

export async function GET() {
    try {
        if (!fs.existsSync(DB_PATH)) {
            return NextResponse.json({ error: 'No data' }, { status: 404 });
        }

        const data = JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));

        // Transform data for Excel
        const excelData = data.map((item: any) => ({
            'Tanggal': new Date(item.timestamp).toLocaleDateString('id-ID'),
            'Nama Siswa': item.name,
            'Jenjang/Kelas': item.grade,
            'Asal Sekolah': item.school,
            'WhatsApp': item.phone,
            'Orang Tua': item.parent,
            'Email Orang Tua': item.email || '-',
            'Alamat': item.address || '-'
        }));

        // Create workbook and worksheet
        const worksheet = XLSX.utils.json_to_sheet(excelData);
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Pendaftar');

        // Write to buffer
        const buf = XLSX.write(workbook, { type: 'buffer', bookType: 'xlsx' });

        return new Response(buf, {
            headers: {
                'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
                'Content-Disposition': 'attachment; filename="data_pendaftar.xlsx"'
            }
        });
    } catch (error) {
        console.error('Export error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
