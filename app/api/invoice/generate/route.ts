import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import jsPDF from 'jspdf';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function GET(request: NextRequest) {
  try {
    const transactionId = request.nextUrl.searchParams.get('transactionId');

    if (!transactionId) {
      return NextResponse.json(
        { error: 'Transaction ID is required' },
        { status: 400 }
      );
    }

    // Get transaction with related data
    const { data: transaction, error: txError } = await supabase
      .from('transactions')
      .select(`
        *,
        billing(*, customers(*))
      `)
      .eq('id', transactionId)
      .single();

    if (txError || !transaction) {
      return NextResponse.json(
        { error: 'Transaction not found' },
        { status: 404 }
      );
    }

    const billing = transaction.billing;
    const customer = billing.customers;

    // Create PDF document
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    let yPosition = 15;

    // Header - Company Info
    doc.setFillColor(41, 128, 185); // Blue color
    doc.rect(0, 0, pageWidth, 35, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(24);
    doc.setFont(undefined, 'bold');
    doc.text('PDAM', 20, 15);

    doc.setFontSize(10);
    doc.setFont(undefined, 'normal');
    doc.text('Perusahaan Daerah Air Minum', 20, 22);
    doc.text('Jl. Gatot Subroto No. 123, Jakarta 12230', 20, 27);
    doc.text('Telp: 121 | Website: pdam.id', 20, 32);

    // Invoice Title
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(16);
    doc.setFont(undefined, 'bold');
    doc.text('INVOICE', pageWidth / 2, yPosition + 10, { align: 'center' });

    yPosition = 55;

    // Invoice Details Box
    doc.setFontSize(9);
    doc.setFont(undefined, 'normal');
    
    const rightX = pageWidth - 60;
    doc.text('Nomor Invoice:', 20, yPosition);
    doc.setFont(undefined, 'bold');
    doc.text(transaction.invoice_number, 60, yPosition);
    
    doc.setFont(undefined, 'normal');
    doc.text('Tanggal:', rightX, yPosition);
    doc.setFont(undefined, 'bold');
    doc.text(new Date(transaction.transaction_date).toLocaleDateString('id-ID'), rightX + 25, yPosition);

    yPosition += 7;
    doc.setFont(undefined, 'normal');
    doc.text('Status:', rightX, yPosition);
    doc.setFont(undefined, 'bold');
    doc.setTextColor(40, 167, 69); // Green for paid
    doc.text(transaction.status.toUpperCase(), rightX + 25, yPosition);

    yPosition = 80;
    doc.setTextColor(0, 0, 0);

    // Customer Information
    doc.setFont(undefined, 'bold');
    doc.text('INFORMASI PELANGGAN', 20, yPosition);
    
    yPosition += 8;
    doc.setFont(undefined, 'normal');
    doc.setFontSize(8);
    
    const customerInfo = [
      `Nama: ${customer.name}`,
      `Nomor Pelanggan: ${customer.customer_id}`,
      `Alamat: ${customer.address}`,
      `Kota: ${customer.city}`,
      `Telepon: ${customer.phone}`
    ];

    customerInfo.forEach((info) => {
      doc.text(info, 20, yPosition);
      yPosition += 6;
    });

    yPosition += 5;

    // Billing Details
    doc.setFont(undefined, 'bold');
    doc.setFontSize(9);
    doc.text('RINCIAN TAGIHAN', 20, yPosition);

    yPosition += 8;
    
    // Table header
    doc.setFillColor(41, 128, 185);
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(8);
    doc.text('URAIAN', 20, yPosition);
    doc.text('NILAI', pageWidth - 40, yPosition, { align: 'right' });

    yPosition += 6;
    
    // Table content
    doc.setTextColor(0, 0, 0);
    doc.setFont(undefined, 'normal');
    
    const tableData = [
      { label: `Periode: ${billing.billing_month}`, value: '' },
      { label: `Meter Sebelumnya: ${billing.previous_meter.toFixed(2)} m³`, value: '' },
      { label: `Meter Sekarang: ${billing.current_meter.toFixed(2)} m³`, value: '' },
      { label: `Pemakaian: ${billing.usage_m3.toFixed(2)} m³`, value: '' },
      { label: `Tarif per m³: Rp ${billing.tariff_per_m3.toLocaleString('id-ID')}`, value: '' },
      { 
        label: 'TOTAL BAYAR', 
        value: `Rp ${(billing.total_amount || transaction.amount).toLocaleString('id-ID')}` 
      }
    ];

    tableData.forEach((row, index) => {
      const isBold = index === tableData.length - 1;
      if (isBold) {
        doc.setFont(undefined, 'bold');
        doc.setFillColor(200, 220, 240);
      }
      
      doc.text(row.label, 20, yPosition);
      if (row.value) {
        doc.text(row.value, pageWidth - 40, yPosition, { align: 'right' });
      }
      yPosition += 6;
      
      if (isBold) {
        doc.setFont(undefined, 'normal');
      }
    });

    yPosition += 8;

    // Payment Information
    doc.setFont(undefined, 'bold');
    doc.setFontSize(9);
    doc.text('INFORMASI PEMBAYARAN', 20, yPosition);

    yPosition += 8;
    doc.setFont(undefined, 'normal');
    doc.setFontSize(8);
    
    const paymentInfo = [
      `Metode Pembayaran: ${transaction.payment_method.toUpperCase()}`,
      `Metode Pembayaran Provider: ${transaction.payment_provider || 'N/A'}`,
      `Tanggal Transaksi: ${new Date(transaction.transaction_date).toLocaleDateString('id-ID')}`,
      `Status Pembayaran: ${transaction.status.toUpperCase()}`
    ];

    paymentInfo.forEach((info) => {
      doc.text(info, 20, yPosition);
      yPosition += 6;
    });

    yPosition += 10;

    // Footer
    doc.setFontSize(7);
    doc.setTextColor(128, 128, 128);
    doc.text('Dokumen ini adalah bukti pembayaran resmi dari PDAM. Harap simpan untuk arsip Anda.', 20, pageHeight - 15, { maxWidth: pageWidth - 40 });
    doc.text(`Dicetak pada: ${new Date().toLocaleDateString('id-ID')} ${new Date().toLocaleTimeString('id-ID')}`, 20, pageHeight - 10);

    // Generate PDF and send as response
    const pdfBuffer = Buffer.from(doc.output('arraybuffer'));

    return new NextResponse(pdfBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="Invoice-${transaction.invoice_number}.pdf"`
      }
    });
  } catch (error: any) {
    console.error('Invoice generation error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to generate invoice' },
      { status: 500 }
    );
  }
}
