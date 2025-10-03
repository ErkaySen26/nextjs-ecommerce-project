import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/libs/prismadb'

export async function GET() {
  try {
    const products = await prisma.product.findMany({
      select: {
        id: true,
        name: true,
        image: true
      }
    })

    // via.placeholder.com kullanan ürünleri bul
    const placeholderProducts = products.filter(product => 
      product.image && product.image.includes('via.placeholder.com')
    )

    return NextResponse.json({
      totalProducts: products.length,
      placeholderProducts: placeholderProducts,
      allImages: products.map(p => ({ id: p.id, name: p.name, image: p.image }))
    })
  } catch (error) {
    console.error('Error:', error)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}