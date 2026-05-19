import { NextResponse } from 'next/server';
import { LOTTERIES } from '../../../lib/types';

export async function GET() {
  // Simular delay de red
  await new Promise(resolve => setTimeout(resolve, 300));
  
  return NextResponse.json(LOTTERIES);
}