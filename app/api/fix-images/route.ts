import { NextRequest, NextResponse } from 'next/server'
import prisma from '@/libs/prismadb'

export async function POST() {
  try {
    // via.placeholder.com kullanan ürünleri bul ve güncelle
    const products = await prisma.product.findMany({
      where: {
        image: {
          contains: 'via.placeholder.com'
        }
      }
    })

    console.log('Found products with placeholder images:', products.length)

    // Her bir ürün için placeholder image'i güncelle
    const updatePromises = products.map(async (product) => {
      const newImagePath = `/placeholder-product.svg` // Public klasöründeki placeholder image
      
      return await prisma.product.update({
        where: { id: product.id },
        data: { image: newImagePath }
      })
    })

    const updatedProducts = await Promise.all(updatePromises)

    return NextResponse.json({
      message: 'Placeholder images updated successfully',
      updatedCount: updatedProducts.length,
      updatedProducts: updatedProducts.map(p => ({ id: p.id, name: p.name, newImage: p.image }))
    })
  } catch (error) {
    console.error('Error updating placeholder images:', error)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}