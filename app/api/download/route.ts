import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { getSignedUrl } from '@vercel/blob';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2024-12-18.acacia',
});

export async function GET(req: NextRequest) {
  try {
    const searchParams = req.nextUrl.searchParams;
    const sessionId = searchParams.get('session_id');

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Session ID is required' },
        { status: 400 }
      );
    }

    // Verify the session with Stripe
    const session = await stripe.checkout.sessions.retrieve(sessionId);

    if (!session || session.payment_status !== 'paid') {
      return NextResponse.json(
        { error: 'Invalid or unpaid session' },
        { status: 403 }
      );
    }

    // Generate a signed download URL (24 hours valid)
    // The file should be uploaded to Vercel Blob with a known URL
    // Example: const blobUrl = 'https://your-blob-url.vercel-storage.com/template.zip';
    const expiresIn = 24 * 60 * 60; // 24 hours in seconds
    const expiresAt = new Date(Date.now() + expiresIn * 1000);

    // Get the blob URL from environment variable or use a default
    // In production, upload your template.zip to Vercel Blob and set this URL
    const blobUrl = process.env.BLOB_FILE_URL || 'https://your-blob-url.vercel-storage.com/template.zip';

    try {
      // Generate signed URL from Vercel Blob
      const signedUrl = await getSignedUrl(blobUrl, {
        expiresIn,
      });

      return NextResponse.json({ 
        downloadUrl: signedUrl,
        expiresAt: expiresAt.toISOString(),
      });
    } catch (blobError: any) {
      // Fallback if blob URL is not configured
      console.warn('Vercel Blob not configured, using placeholder URL:', blobError);
      const downloadUrl = `${process.env.NEXT_PUBLIC_URL || 'http://localhost:3000'}/api/download-file?session_id=${sessionId}&expires=${expiresAt.getTime()}`;
      
      return NextResponse.json({ 
        downloadUrl,
        expiresAt: expiresAt.toISOString(),
        note: 'Please configure BLOB_FILE_URL in environment variables',
      });
    }
  } catch (error: any) {
    console.error('Error generating download link:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate download link' },
      { status: 500 }
    );
  }
}

