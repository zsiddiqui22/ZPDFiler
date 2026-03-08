import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/lib/supabase/server';
import { checkToolUsage, incrementToolUsage } from '@/lib/stripe/usage';
import { PDFDocument } from 'pdf-lib';

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // Get tenant for the user
    let tenantId = 'anonymous';
    let userId = 'anonymous';

    if (user) {
      userId = user.id;
      const { data: membership } = await supabase
        .from('tenant_members')
        .select('tenant_id')
        .eq('user_id', user.id)
        .single();
      
      const membershipTenantId = (membership as { tenant_id: string } | null)?.tenant_id;
      if (membershipTenantId) {
        tenantId = membershipTenantId;

        // Check usage limits
        const usageCheck = await checkToolUsage(tenantId, userId, 'pdf-merge');
        if (!usageCheck.allowed) {
          return NextResponse.json(
            { 
              success: false, 
              error: { 
                code: 'USAGE_LIMIT_EXCEEDED',
                message: 'Daily usage limit reached. Upgrade to Pro for more.' 
              }
            },
            { status: 429 }
          );
        }
      }
    }

    const formData = await request.formData();
    const files = formData.getAll('files') as File[];

    if (files.length < 2) {
      return NextResponse.json(
        { 
          success: false, 
          error: { 
            code: 'INVALID_INPUT',
            message: 'At least 2 PDF files are required' 
          }
        },
        { status: 400 }
      );
    }

    // Create merged PDF
    const mergedPdf = await PDFDocument.create();

    for (const file of files) {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await PDFDocument.load(arrayBuffer);
      const pages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
      pages.forEach((page) => mergedPdf.addPage(page));
    }

    const mergedPdfBytes = await mergedPdf.save();

    // Increment usage if authenticated
    if (user && tenantId !== 'anonymous') {
      await incrementToolUsage(tenantId, userId, 'pdf-merge');
    }

    // Return the merged PDF (Buffer works with NextResponse in Node.js)
    return new NextResponse(Buffer.from(mergedPdfBytes), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="merged.pdf"',
      },
    });
  } catch (error) {
    console.error('PDF merge error:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: { 
          code: 'PROCESSING_ERROR',
          message: 'Failed to merge PDF files' 
        }
      },
      { status: 500 }
    );
  }
}
