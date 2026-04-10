import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  description: string;
  image: string;
  category: string;
  rating: number;
  reviewsCount: number;
  isNew?: boolean;
}

const dataFilePath = path.join(process.cwd(), 'data', 'data.json');

function readData(): Product[] {
  try {
    const fileData = fs.readFileSync(dataFilePath, 'utf8');
    return JSON.parse(fileData);
  } catch (error) {
    console.error('Error reading JSON file:', error);
    return [];
  }
}
function writeData(data: Product[]) {
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error('Error writing JSON file:', error);
  }
}

export async function GET() {
  const products = readData();
  return NextResponse.json(products);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const products = readData();
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    
    const newProduct: Product = {
      id: newId,
      name: body.name || 'New Product',
      price: body.price || 0,
      originalPrice: body.originalPrice,
      description: body.description || '',
      image: body.image || '',
      category: body.category || 'Uncategorized',
      rating: body.rating || 0,
      reviewsCount: body.reviewsCount || 0,
      isNew: body.isNew || false,
    };
    
    products.unshift(newProduct); // Đưa sản phẩm mới lên đầu
    writeData(products);
    
    return NextResponse.json(newProduct, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}
