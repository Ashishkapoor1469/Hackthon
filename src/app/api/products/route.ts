import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dbPath = path.join(process.cwd(), 'src/data/database.json');

export async function GET() {
  try {
    if (!fs.existsSync(dbPath)) {
      return NextResponse.json([]);
    }
    const fileContents = fs.readFileSync(dbPath, 'utf8');
    const data = JSON.parse(fileContents);
    return NextResponse.json(data);
  } catch (error) {
    console.error(error);
    return NextResponse.json([], { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const newProduct = await request.json();
    let data = [];
    
    if (fs.existsSync(dbPath)) {
      const fileContents = fs.readFileSync(dbPath, 'utf8');
      data = JSON.parse(fileContents);
    }
    
    // Add new product with standard ID
    const product = {
      ...newProduct,
      id: Date.now().toString()
    };
    
    data.push(product);
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
    
    return NextResponse.json(product, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to add product' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) return NextResponse.json({ error: 'ID required' }, { status: 400 });

    if (fs.existsSync(dbPath)) {
      const fileContents = fs.readFileSync(dbPath, 'utf8');
      const data = JSON.parse(fileContents);
      const filteredData = data.filter((p: any) => p.id !== id);
      fs.writeFileSync(dbPath, JSON.stringify(filteredData, null, 2));
    }
    
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
  }
}
