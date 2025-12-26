import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'registrations.json');

// Initialize DB if not exists
if (!fs.existsSync(DB_PATH)) {
    fs.writeFileSync(DB_PATH, JSON.stringify([]));
}

export async function POST(request: Request) {
    try {
        const data = await request.json();

        // Basic validation
        if (!data.name || !data.phone) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        // Add metadata
        const registration = {
            ...data,
            id: Date.now(),
            timestamp: new Date().toISOString(),
        };

        // Read current data
        const currentData = JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));

        // Append and save
        currentData.push(registration);
        fs.writeFileSync(DB_PATH, JSON.stringify(currentData, null, 2));

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Registration error:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function GET() {
    try {
        if (!fs.existsSync(DB_PATH)) return NextResponse.json([]);
        const currentData = JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
        return NextResponse.json(currentData);
    } catch (error) {
        return NextResponse.json([]);
    }
}
