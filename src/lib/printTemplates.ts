import { PrintTemplate, PrintTemplateElement, Sale, AppSettings } from '@/types';

// Generate unique ID
export const generateId = () => Math.random().toString(36).substring(2, 11);

// All available template variables
export const TEMPLATE_VARIABLES = {
  shop: [
    { key: '{{shop_name}}', label: 'Shop Name', example: 'My Shop' },
    { key: '{{shop_address}}', label: 'Shop Address', example: '123 Business Street' },
    { key: '{{shop_phone}}', label: 'Shop Phone', example: '+880 1234 567890' },
    { key: '{{shop_email}}', label: 'Shop Email', example: 'info@myshop.com' },
    { key: '{{shop_logo}}', label: 'Shop Logo URL', example: '/logo.png' },
    { key: '{{shop_tagline}}', label: 'Shop Tagline', example: 'Quality Products' },
    { key: '{{tax_id}}', label: 'Tax ID/VAT No', example: 'VAT-123456' },
  ],
  invoice: [
    { key: '{{invoice_number}}', label: 'Invoice Number', example: 'INV-001' },
    { key: '{{invoice_date}}', label: 'Invoice Date', example: '15/01/2025' },
    { key: '{{invoice_time}}', label: 'Invoice Time', example: '14:30' },
    { key: '{{invoice_datetime}}', label: 'Date & Time', example: '15/01/2025 14:30' },
    { key: '{{print_date}}', label: 'Print Date', example: '15/01/2025' },
    { key: '{{print_time}}', label: 'Print Time', example: '14:30' },
  ],
  customer: [
    { key: '{{customer_name}}', label: 'Customer Name', example: 'John Doe' },
    { key: '{{customer_phone}}', label: 'Customer Phone', example: '+880 1987654321' },
    { key: '{{customer_address}}', label: 'Customer Address', example: '456 Customer Rd' },
  ],
  items: [
    { key: '{{items_table}}', label: 'Items Table', example: '[Items List]' },
    { key: '{{items_count}}', label: 'Total Items', example: '5' },
    { key: '{{total_quantity}}', label: 'Total Quantity', example: '12' },
  ],
  totals: [
    { key: '{{subtotal}}', label: 'Subtotal', example: '৳1,000.00' },
    { key: '{{discount}}', label: 'Total Discount', example: '৳100.00' },
    { key: '{{tax}}', label: 'Tax Amount', example: '৳50.00' },
    { key: '{{total}}', label: 'Grand Total', example: '৳950.00' },
  ],
  payment: [
    { key: '{{paid}}', label: 'Amount Paid', example: '৳1,000.00' },
    { key: '{{due}}', label: 'Amount Due', example: '৳0.00' },
    { key: '{{change}}', label: 'Change', example: '৳50.00' },
    { key: '{{payment_method}}', label: 'Payment Method', example: 'Cash' },
    { key: '{{payment_status}}', label: 'Payment Status', example: 'Paid' },
  ],
  other: [
    { key: '{{footer_text}}', label: 'Footer Text', example: 'Thank you for shopping!' },
    { key: '{{served_by}}', label: 'Served By', example: 'System' },
    { key: '{{notes}}', label: 'Notes', example: 'Special instructions' },
    { key: '{{barcode}}', label: 'Barcode', example: '||| ||| |||' },
  ],
};

// High Quality Ready-made templates
export const READY_MADE_TEMPLATES: PrintTemplate[] = [
  // Template 1: Thermal 58mm - Minimal Clean
  {
    id: 'thermal-58-minimal',
    name: 'Thermal 58mm - Minimal',
    type: 'invoice',
    paperSize: 'thermal-58',
    width: 58,
    isDefault: false,
    isActive: true,
    margin: { top: 2, right: 2, bottom: 2, left: 2 },
    elements: [
      { id: '1', type: 'text', content: '{{shop_name}}', style: { fontSize: '14px', fontWeight: 'bold', textAlign: 'center' } },
      { id: '2', type: 'text', content: '{{shop_address}}', style: { fontSize: '9px', textAlign: 'center' } },
      { id: '3', type: 'text', content: 'Tel: {{shop_phone}}', style: { fontSize: '9px', textAlign: 'center' } },
      { id: '4', type: 'line', style: {} },
      { id: '5', type: 'text', content: 'Invoice: {{invoice_number}}', style: { fontSize: '9px' } },
      { id: '6', type: 'text', content: 'Date: {{invoice_date}} {{invoice_time}}', style: { fontSize: '9px' } },
      { id: '7', type: 'line', style: {} },
      { id: '8', type: 'table', content: '{{items_table}}' },
      { id: '9', type: 'line', style: {} },
      { id: '10', type: 'text', content: 'TOTAL: {{total}}', style: { fontSize: '12px', fontWeight: 'bold', textAlign: 'right' } },
      { id: '11', type: 'spacer', style: { height: '5px' } },
      { id: '12', type: 'text', content: '{{footer_text}}', style: { fontSize: '8px', textAlign: 'center' } },
      { id: '13', type: 'text', content: 'Served by: {{served_by}}', style: { fontSize: '8px', textAlign: 'center' } },
      { id: '14', type: 'text', content: 'Printed: {{print_date}} {{print_time}}', style: { fontSize: '7px', textAlign: 'center', color: '#999' } },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  
  // Template 2: Thermal 80mm - Standard Professional (DEFAULT)
  {
    id: 'thermal-80-standard',
    name: 'Thermal 80mm - Standard',
    type: 'invoice',
    paperSize: 'thermal-80',
    width: 80,
    isDefault: true,
    isActive: true,
    margin: { top: 3, right: 3, bottom: 3, left: 3 },
    elements: [
      // Header Section
      { id: '1', type: 'text', content: '══════════════════════════════', style: { fontSize: '10px', textAlign: 'center' } },
      { id: '2', type: 'text', content: '{{shop_name}}', style: { fontSize: '18px', fontWeight: 'bold', textAlign: 'center' } },
      { id: '3', type: 'text', content: '{{shop_address}}', style: { fontSize: '10px', textAlign: 'center' } },
      { id: '4', type: 'text', content: 'Tel: {{shop_phone}}', style: { fontSize: '10px', textAlign: 'center' } },
      { id: '5', type: 'text', content: '{{shop_tagline}}', style: { fontSize: '9px', textAlign: 'center', color: '#666' } },
      { id: '6', type: 'text', content: '══════════════════════════════', style: { fontSize: '10px', textAlign: 'center' } },
      
      // Invoice Info
      { id: '7', type: 'spacer', style: { height: '5px' } },
      { id: '8', type: 'text', content: 'RECEIPT / INVOICE', style: { fontSize: '12px', fontWeight: 'bold', textAlign: 'center' } },
      { id: '9', type: 'line', style: {} },
      { id: '10', type: 'text', content: 'Invoice No: {{invoice_number}}', style: { fontSize: '10px' } },
      { id: '11', type: 'text', content: 'Date: {{invoice_date}}', style: { fontSize: '10px' } },
      { id: '12', type: 'text', content: 'Time: {{invoice_time}}', style: { fontSize: '10px' } },
      { id: '13', type: 'text', content: 'Customer: {{customer_name}}', style: { fontSize: '10px' } },
      { id: '14', type: 'line', style: {} },
      
      // Items Table
      { id: '15', type: 'table', content: '{{items_table}}' },
      { id: '16', type: 'line', style: {} },
      
      // Totals
      { id: '17', type: 'text', content: 'Items: {{items_count}} | Qty: {{total_quantity}}', style: { fontSize: '9px', textAlign: 'center' } },
      { id: '18', type: 'text', content: '──────────────────────────────', style: { fontSize: '10px', textAlign: 'center' } },
      { id: '19', type: 'text', content: 'Subtotal: {{subtotal}}', style: { fontSize: '10px', textAlign: 'right' } },
      { id: '20', type: 'text', content: 'Discount: {{discount}}', style: { fontSize: '10px', textAlign: 'right' } },
      { id: '21', type: 'text', content: 'Tax: {{tax}}', style: { fontSize: '10px', textAlign: 'right' } },
      { id: '22', type: 'text', content: '══════════════════════════════', style: { fontSize: '10px', textAlign: 'center' } },
      { id: '23', type: 'text', content: 'GRAND TOTAL: {{total}}', style: { fontSize: '14px', fontWeight: 'bold', textAlign: 'right' } },
      { id: '24', type: 'text', content: '══════════════════════════════', style: { fontSize: '10px', textAlign: 'center' } },
      
      // Payment Info
      { id: '25', type: 'text', content: 'Payment: {{payment_method}}', style: { fontSize: '10px' } },
      { id: '26', type: 'text', content: 'Paid: {{paid}}', style: { fontSize: '10px', textAlign: 'right' } },
      { id: '27', type: 'text', content: 'Due: {{due}}', style: { fontSize: '10px', textAlign: 'right' } },
      { id: '28', type: 'text', content: 'Change: {{change}}', style: { fontSize: '10px', textAlign: 'right' } },
      { id: '29', type: 'spacer', style: { height: '10px' } },
      
      // Footer
      { id: '30', type: 'text', content: '{{footer_text}}', style: { fontSize: '10px', textAlign: 'center' } },
      { id: '31', type: 'text', content: 'Served by: {{served_by}}', style: { fontSize: '9px', textAlign: 'center' } },
      { id: '32', type: 'text', content: '──────────────────────────────', style: { fontSize: '10px', textAlign: 'center' } },
      { id: '33', type: 'text', content: 'Printed: {{print_date}} {{print_time}}', style: { fontSize: '8px', textAlign: 'center', color: '#999' } },
      { id: '34', type: 'text', content: '══════════════════════════════', style: { fontSize: '10px', textAlign: 'center' } },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },

  // Template 3: Thermal 80mm - Detailed Premium
  {
    id: 'thermal-80-premium',
    name: 'Thermal 80mm - Premium',
    type: 'invoice',
    paperSize: 'thermal-80',
    width: 80,
    isDefault: false,
    isActive: true,
    margin: { top: 4, right: 4, bottom: 4, left: 4 },
    elements: [
      // Logo/Header Area
      { id: '1', type: 'image', content: '{{shop_logo}}', style: { width: '60px', height: '60px', margin: '0 auto' } },
      { id: '2', type: 'spacer', style: { height: '5px' } },
      { id: '3', type: 'text', content: '{{shop_name}}', style: { fontSize: '20px', fontWeight: 'bold', textAlign: 'center' } },
      { id: '4', type: 'text', content: '{{shop_tagline}}', style: { fontSize: '10px', textAlign: 'center', fontStyle: 'italic', color: '#555' } },
      { id: '5', type: 'text', content: '{{shop_address}}', style: { fontSize: '10px', textAlign: 'center' } },
      { id: '6', type: 'text', content: 'Tel: {{shop_phone}} | Email: {{shop_email}}', style: { fontSize: '9px', textAlign: 'center' } },
      { id: '7', type: 'text', content: 'VAT No: {{tax_id}}', style: { fontSize: '9px', textAlign: 'center' } },
      { id: '8', type: 'text', content: '╔══════════════════════════════╗', style: { fontSize: '10px', textAlign: 'center' } },
      
      // Invoice Header
      { id: '9', type: 'text', content: '║      TAX INVOICE / RECEIPT      ║', style: { fontSize: '11px', fontWeight: 'bold', textAlign: 'center' } },
      { id: '10', type: 'text', content: '╚══════════════════════════════╝', style: { fontSize: '10px', textAlign: 'center' } },
      { id: '11', type: 'spacer', style: { height: '5px' } },
      
      // Invoice Details
      { id: '12', type: 'text', content: 'Invoice No: {{invoice_number}}', style: { fontSize: '11px', fontWeight: 'bold' } },
      { id: '13', type: 'text', content: 'Date: {{invoice_date}}', style: { fontSize: '10px' } },
      { id: '14', type: 'text', content: 'Time: {{invoice_time}}', style: { fontSize: '10px' } },
      { id: '15', type: 'line', style: {} },
      
      // Customer Info
      { id: '16', type: 'text', content: 'Customer Details:', style: { fontSize: '10px', fontWeight: 'bold' } },
      { id: '17', type: 'text', content: '  Name: {{customer_name}}', style: { fontSize: '10px' } },
      { id: '18', type: 'text', content: '  Phone: {{customer_phone}}', style: { fontSize: '10px' } },
      { id: '19', type: 'text', content: '──────────────────────────────', style: { fontSize: '10px', textAlign: 'center' } },
      
      // Items
      { id: '20', type: 'table', content: '{{items_table}}' },
      { id: '21', type: 'text', content: '──────────────────────────────', style: { fontSize: '10px', textAlign: 'center' } },
      
      // Summary
      { id: '22', type: 'text', content: 'Total Items: {{items_count}} | Qty: {{total_quantity}}', style: { fontSize: '9px', textAlign: 'center' } },
      { id: '23', type: 'spacer', style: { height: '5px' } },
      
      // Totals
      { id: '24', type: 'text', content: 'Subtotal: {{subtotal}}', style: { fontSize: '10px', textAlign: 'right' } },
      { id: '25', type: 'text', content: 'Discount: {{discount}}', style: { fontSize: '10px', textAlign: 'right' } },
      { id: '26', type: 'text', content: 'Tax (VAT): {{tax}}', style: { fontSize: '10px', textAlign: 'right' } },
      { id: '27', type: 'text', content: '╔══════════════════════════════╗', style: { fontSize: '10px', textAlign: 'center' } },
      { id: '28', type: 'text', content: '║ GRAND TOTAL: {{total}} ║', style: { fontSize: '14px', fontWeight: 'bold', textAlign: 'center' } },
      { id: '29', type: 'text', content: '╚══════════════════════════════╝', style: { fontSize: '10px', textAlign: 'center' } },
      
      // Payment
      { id: '30', type: 'spacer', style: { height: '5px' } },
      { id: '31', type: 'text', content: 'Payment Method: {{payment_method}}', style: { fontSize: '10px' } },
      { id: '32', type: 'text', content: 'Amount Paid: {{paid}}', style: { fontSize: '10px', textAlign: 'right' } },
      { id: '33', type: 'text', content: 'Balance Due: {{due}}', style: { fontSize: '10px', textAlign: 'right' } },
      { id: '34', type: 'text', content: 'Change Given: {{change}}', style: { fontSize: '10px', textAlign: 'right' } },
      { id: '35', type: 'spacer', style: { height: '10px' } },
      
      // Barcode
      { id: '36', type: 'barcode', content: '{{invoice_number}}', style: {} },
      { id: '37', type: 'spacer', style: { height: '10px' } },
      
      // Footer
      { id: '38', type: 'text', content: '{{footer_text}}', style: { fontSize: '10px', textAlign: 'center' } },
      { id: '39', type: 'text', content: 'Thank you for your business!', style: { fontSize: '10px', textAlign: 'center' } },
      { id: '40', type: 'text', content: 'Served by: {{served_by}}', style: { fontSize: '9px', textAlign: 'center' } },
      { id: '41', type: 'text', content: '──────────────────────────────', style: { fontSize: '10px', textAlign: 'center' } },
      { id: '42', type: 'text', content: 'Printed: {{print_date}} {{print_time}}', style: { fontSize: '8px', textAlign: 'center', color: '#999' } },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },

  // Template 4: Thermal 80mm - Compact Receipt
  {
    id: 'thermal-80-compact',
    name: 'Thermal 80mm - Compact',
    type: 'receipt',
    paperSize: 'thermal-80',
    width: 80,
    isDefault: false,
    isActive: true,
    margin: { top: 2, right: 2, bottom: 2, left: 2 },
    elements: [
      { id: '1', type: 'text', content: '{{shop_name}}', style: { fontSize: '16px', fontWeight: 'bold', textAlign: 'center' } },
      { id: '2', type: 'text', content: 'Tel: {{shop_phone}}', style: { fontSize: '9px', textAlign: 'center' } },
      { id: '3', type: 'line', style: {} },
      { id: '4', type: 'text', content: '{{invoice_number}} | {{invoice_date}}', style: { fontSize: '9px', textAlign: 'center' } },
      { id: '5', type: 'table', content: '{{items_table}}' },
      { id: '6', type: 'line', style: {} },
      { id: '7', type: 'text', content: 'TOTAL: {{total}}', style: { fontSize: '14px', fontWeight: 'bold', textAlign: 'right' } },
      { id: '8', type: 'text', content: '{{payment_method}}: {{paid}}', style: { fontSize: '10px', textAlign: 'right' } },
      { id: '9', type: 'spacer', style: { height: '5px' } },
      { id: '10', type: 'text', content: '{{footer_text}}', style: { fontSize: '9px', textAlign: 'center' } },
      { id: '11', type: 'text', content: 'Served by: {{served_by}}', style: { fontSize: '8px', textAlign: 'center' } },
      { id: '12', type: 'text', content: '{{print_date}} {{print_time}}', style: { fontSize: '7px', textAlign: 'center', color: '#999' } },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },

  // Template 5: A4 Professional Invoice
  {
    id: 'a4-professional',
    name: 'A4 Invoice - Professional',
    type: 'invoice',
    paperSize: 'a4',
    width: 210,
    isDefault: false,
    isActive: true,
    margin: { top: 15, right: 15, bottom: 15, left: 15 },
    customCSS: `
      .invoice-header { border-bottom: 3px double #333; padding-bottom: 20px; margin-bottom: 20px; }
      .invoice-title { font-size: 28px; font-weight: bold; color: #333; }
      .total-row { background: #f8f8f8; padding: 15px; border: 1px solid #ddd; }
      .section-title { font-weight: bold; color: #555; margin-top: 15px; }
    `,
    elements: [
      // Header
      { id: '1', type: 'text', content: '{{shop_name}}', style: { fontSize: '28px', fontWeight: 'bold', color: '#222' } },
      { id: '2', type: 'text', content: '{{shop_tagline}}', style: { fontSize: '12px', color: '#666', fontStyle: 'italic' } },
      { id: '3', type: 'text', content: '{{shop_address}}', style: { fontSize: '12px', color: '#555' } },
      { id: '4', type: 'text', content: 'Tel: {{shop_phone}} | Email: {{shop_email}}', style: { fontSize: '11px', color: '#555' } },
      { id: '5', type: 'text', content: 'VAT/Tax ID: {{tax_id}}', style: { fontSize: '11px', color: '#555' } },
      { id: '6', type: 'spacer', style: { height: '20px' } },
      
      // Invoice Title
      { id: '7', type: 'text', content: '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', style: { fontSize: '10px', textAlign: 'center', color: '#ccc' } },
      { id: '8', type: 'text', content: 'TAX INVOICE', style: { fontSize: '24px', fontWeight: 'bold', textAlign: 'center' } },
      { id: '9', type: 'text', content: '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', style: { fontSize: '10px', textAlign: 'center', color: '#ccc' } },
      { id: '10', type: 'spacer', style: { height: '15px' } },
      
      // Invoice Details - Two Column
      { id: '11', type: 'html', content: '<div style="display: flex; justify-content: space-between;"><div><strong>Invoice Number:</strong> {{invoice_number}}<br/><strong>Date:</strong> {{invoice_date}}<br/><strong>Time:</strong> {{invoice_time}}</div><div style="text-align: right;"><strong>Customer:</strong><br/>{{customer_name}}<br/>{{customer_phone}}<br/>{{customer_address}}</div></div>', style: {} },
      { id: '12', type: 'spacer', style: { height: '15px' } },
      { id: '13', type: 'line', style: {} },
      
      // Items Table
      { id: '14', type: 'table', content: '{{items_table}}' },
      { id: '15', type: 'spacer', style: { height: '10px' } },
      
      // Totals
      { id: '16', type: 'html', content: '<div style="text-align: right; padding: 10px; background: #f9f9f9; border: 1px solid #eee;"><div>Subtotal: {{subtotal}}</div><div>Discount: {{discount}}</div><div>Tax: {{tax}}</div><div style="font-size: 18px; font-weight: bold; border-top: 2px solid #333; padding-top: 10px; margin-top: 10px;">TOTAL: {{total}}</div></div>', style: {} },
      { id: '17', type: 'spacer', style: { height: '15px' } },
      
      // Payment Info
      { id: '18', type: 'text', content: 'Payment Information', style: { fontSize: '14px', fontWeight: 'bold' } },
      { id: '19', type: 'text', content: 'Method: {{payment_method}} | Status: {{payment_status}}', style: { fontSize: '12px' } },
      { id: '20', type: 'text', content: 'Amount Paid: {{paid}} | Balance Due: {{due}}', style: { fontSize: '12px' } },
      { id: '21', type: 'spacer', style: { height: '30px' } },
      
      // Footer
      { id: '22', type: 'text', content: '━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━', style: { fontSize: '10px', textAlign: 'center', color: '#ccc' } },
      { id: '23', type: 'text', content: '{{footer_text}}', style: { fontSize: '12px', textAlign: 'center', color: '#555' } },
      { id: '24', type: 'text', content: 'Thank you for your business!', style: { fontSize: '11px', textAlign: 'center', color: '#666' } },
      { id: '25', type: 'text', content: 'Served by: {{served_by}}', style: { fontSize: '11px', textAlign: 'center', color: '#888' } },
      { id: '26', type: 'text', content: 'Printed: {{print_date}} {{print_time}}', style: { fontSize: '10px', textAlign: 'center', color: '#aaa' } },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },

  // Template 6: A5 Quotation
  {
    id: 'a5-quotation',
    name: 'A5 Quotation',
    type: 'quotation',
    paperSize: 'a5',
    width: 148,
    isDefault: false,
    isActive: true,
    margin: { top: 10, right: 10, bottom: 10, left: 10 },
    elements: [
      // Header
      { id: '1', type: 'text', content: 'QUOTATION', style: { fontSize: '22px', fontWeight: 'bold', textAlign: 'center', borderBottom: '2px solid #333', paddingBottom: '10px' } },
      { id: '2', type: 'spacer', style: { height: '15px' } },
      
      // Shop Info
      { id: '3', type: 'text', content: '{{shop_name}}', style: { fontSize: '16px', fontWeight: 'bold' } },
      { id: '4', type: 'text', content: '{{shop_address}}', style: { fontSize: '11px', color: '#666' } },
      { id: '5', type: 'text', content: 'Tel: {{shop_phone}}', style: { fontSize: '11px', color: '#666' } },
      { id: '6', type: 'spacer', style: { height: '15px' } },
      
      // Quote Details
      { id: '7', type: 'text', content: 'Quote #: {{invoice_number}}', style: { fontSize: '12px' } },
      { id: '8', type: 'text', content: 'Date: {{invoice_date}}', style: { fontSize: '12px' } },
      { id: '9', type: 'text', content: 'Valid Until: 30 Days', style: { fontSize: '11px', color: '#e74c3c' } },
      { id: '10', type: 'spacer', style: { height: '10px' } },
      
      // Customer
      { id: '11', type: 'text', content: 'Customer: {{customer_name}}', style: { fontSize: '12px' } },
      { id: '12', type: 'text', content: 'Phone: {{customer_phone}}', style: { fontSize: '11px', color: '#666' } },
      { id: '13', type: 'line', style: {} },
      
      // Items
      { id: '14', type: 'table', content: '{{items_table}}' },
      { id: '15', type: 'line', style: {} },
      
      // Totals
      { id: '16', type: 'text', content: 'Subtotal: {{subtotal}}', style: { fontSize: '11px', textAlign: 'right' } },
      { id: '17', type: 'text', content: 'Discount: {{discount}}', style: { fontSize: '11px', textAlign: 'right' } },
      { id: '18', type: 'text', content: 'Total: {{total}}', style: { fontSize: '14px', fontWeight: 'bold', textAlign: 'right' } },
      { id: '19', type: 'spacer', style: { height: '20px' } },
      
      // Terms
      { id: '20', type: 'text', content: 'Terms & Conditions:', style: { fontSize: '11px', fontWeight: 'bold' } },
      { id: '21', type: 'text', content: '• Valid for 30 days from date', style: { fontSize: '10px', color: '#666' } },
      { id: '22', type: 'text', content: '• 50% advance, 50% on delivery', style: { fontSize: '10px', color: '#666' } },
      { id: '23', type: 'spacer', style: { height: '15px' } },
      
      // Footer
      { id: '24', type: 'text', content: '{{footer_text}}', style: { fontSize: '10px', textAlign: 'center', color: '#666' } },
      { id: '25', type: 'text', content: 'Printed: {{print_date}} {{print_time}}', style: { fontSize: '9px', textAlign: 'center', color: '#aaa' } },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Get templates from localStorage or return defaults
export function getTemplates(): PrintTemplate[] {
  if (typeof window === 'undefined') return READY_MADE_TEMPLATES;
  
  const saved = localStorage.getItem('print_templates');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      // Check if we need to update with new ready-made templates
      const savedIds = parsed.map((t: PrintTemplate) => t.id);
      const newReadyMade = READY_MADE_TEMPLATES.filter(t => !savedIds.includes(t.id));
      if (newReadyMade.length > 0) {
        const updated = [...parsed, ...newReadyMade];
        localStorage.setItem('print_templates', JSON.stringify(updated));
        return updated;
      }
      return parsed;
    } catch {
      return READY_MADE_TEMPLATES;
    }
  }
  
  // First time - save ready-made templates
  localStorage.setItem('print_templates', JSON.stringify(READY_MADE_TEMPLATES));
  return READY_MADE_TEMPLATES;
}

// Get default template
export function getDefaultTemplate(): PrintTemplate {
  const templates = getTemplates();
  return templates.find(t => t.isDefault && t.isActive) || templates.find(t => t.isActive) || READY_MADE_TEMPLATES[1];
}

// Get template by paper size
export function getTemplateByPaperSize(paperSize: string): PrintTemplate {
  const templates = getTemplates();
  const activeTemplates = templates.filter(t => t.isActive);
  return activeTemplates.find(t => t.paperSize === paperSize) || activeTemplates[0] || READY_MADE_TEMPLATES[1];
}

// Get template by ID
export function getTemplateById(id: string): PrintTemplate | undefined {
  const templates = getTemplates();
  return templates.find(t => t.id === id);
}

// Save templates
export function saveTemplates(templates: PrintTemplate[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem('print_templates', JSON.stringify(templates));
}

// Save single template
export function saveTemplate(template: PrintTemplate): void {
  const templates = getTemplates();
  const index = templates.findIndex(t => t.id === template.id);
  if (index >= 0) {
    templates[index] = { ...template, updatedAt: new Date().toISOString() };
  } else {
    templates.push({ ...template, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
  }
  saveTemplates(templates);
}

// Delete template
export function deleteTemplate(id: string): void {
  const templates = getTemplates();
  const filtered = templates.filter(t => t.id !== id);
  saveTemplates(filtered);
}

// Create new template
export function createTemplate(name: string, paperSize: 'thermal-58' | 'thermal-80' | 'a4' | 'a5' = 'thermal-80'): PrintTemplate {
  const width = paperSize === 'thermal-58' ? 58 : paperSize === 'thermal-80' ? 80 : paperSize === 'a5' ? 148 : 210;
  
  const newTemplate: PrintTemplate = {
    id: `custom-${generateId()}`,
    name,
    type: 'invoice',
    paperSize,
    width,
    isDefault: false,
    isActive: true,
    margin: { top: 3, right: 3, bottom: 3, left: 3 },
    elements: [
      { id: generateId(), type: 'text', content: '{{shop_name}}', style: { fontSize: '16px', fontWeight: 'bold', textAlign: 'center' } },
      { id: generateId(), type: 'text', content: '{{shop_address}}', style: { fontSize: '10px', textAlign: 'center' } },
      { id: generateId(), type: 'text', content: 'Tel: {{shop_phone}}', style: { fontSize: '10px', textAlign: 'center' } },
      { id: generateId(), type: 'line', style: {} },
      { id: generateId(), type: 'text', content: 'Invoice: {{invoice_number}}', style: { fontSize: '10px' } },
      { id: generateId(), type: 'text', content: 'Date: {{invoice_date}} {{invoice_time}}', style: { fontSize: '10px' } },
      { id: generateId(), type: 'line', style: {} },
      { id: generateId(), type: 'table', content: '{{items_table}}' },
      { id: generateId(), type: 'line', style: {} },
      { id: generateId(), type: 'text', content: 'TOTAL: {{total}}', style: { fontSize: '12px', fontWeight: 'bold', textAlign: 'right' } },
      { id: generateId(), type: 'spacer', style: { height: '10px' } },
      { id: generateId(), type: 'text', content: '{{footer_text}}', style: { fontSize: '9px', textAlign: 'center' } },
      { id: generateId(), type: 'text', content: 'Served by: {{served_by}}', style: { fontSize: '9px', textAlign: 'center' } },
      { id: generateId(), type: 'text', content: 'Printed: {{print_date}} {{print_time}}', style: { fontSize: '8px', textAlign: 'center', color: '#999' } },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  return newTemplate;
}

// Replace variables in content
export function replaceVariables(
  content: string, 
  data: {
    sale: Sale;
    settings?: AppSettings | null;
    currentUser?: { name: string } | null;
  }
): string {
  const { sale, settings, currentUser } = data;
  const currency = settings?.currencySymbol || '৳';
  const saleDate = new Date(sale.date);
  const now = new Date();
  
  return content
    // Shop variables
    .replace(/\{\{shop_name\}\}/g, settings?.shopName || 'My Shop')
    .replace(/\{\{shop_address\}\}/g, settings?.shopAddress || '')
    .replace(/\{\{shop_phone\}\}/g, settings?.shopContact || settings?.shopPhone || '')
    .replace(/\{\{shop_email\}\}/g, settings?.shopEmail || '')
    .replace(/\{\{shop_logo\}\}/g, settings?.shopLogo || '')
    .replace(/\{\{shop_tagline\}\}/g, settings?.shopBio || 'Quality Products')
    .replace(/\{\{tax_id\}\}/g, settings?.taxId || '')
    
    // Invoice variables
    .replace(/\{\{invoice_number\}\}/g, sale.invoiceNumber || sale.id)
    .replace(/\{\{invoice_date\}\}/g, saleDate.toLocaleDateString())
    .replace(/\{\{invoice_time\}\}/g, saleDate.toLocaleTimeString())
    .replace(/\{\{invoice_datetime\}\}/g, saleDate.toLocaleString())
    .replace(/\{\{print_date\}\}/g, now.toLocaleDateString())
    .replace(/\{\{print_time\}\}/g, now.toLocaleTimeString())
    
    // Customer variables
    .replace(/\{\{customer_name\}\}/g, sale.customerName || 'Walk-in Customer')
    .replace(/\{\{customer_phone\}\}/g, sale.customerPhone || '')
    .replace(/\{\{customer_address\}\}/g, sale.customerAddress || '')
    
    // Items variables
    .replace(/\{\{items_count\}\}/g, sale.items?.length?.toString() || '0')
    .replace(/\{\{total_quantity\}\}/g, sale.items?.reduce((sum, item) => sum + item.quantity, 0).toString() || '0')
    
    // Totals
    .replace(/\{\{subtotal\}\}/g, formatAmount(sale.subtotal, currency))
    .replace(/\{\{discount\}\}/g, formatAmount((sale.itemDiscount || 0) + (sale.cartDiscount || 0), currency))
    .replace(/\{\{tax\}\}/g, formatAmount(sale.taxAmount || 0, currency))
    .replace(/\{\{total\}\}/g, formatAmount(sale.total, currency))
    
    // Payment variables
    .replace(/\{\{paid\}\}/g, formatAmount(sale.paid, currency))
    .replace(/\{\{due\}\}/g, formatAmount(sale.due, currency))
    .replace(/\{\{change\}\}/g, formatAmount(sale.changeAmount || 0, currency))
    .replace(/\{\{payment_method\}\}/g, sale.paymentMethod || 'Cash')
    .replace(/\{\{payment_status\}\}/g, sale.paymentStatus || 'Paid')
    
    // Other variables
    .replace(/\{\{footer_text\}\}/g, settings?.receiptFooter || 'Thank you for shopping!')
    .replace(/\{\{served_by\}\}/g, currentUser?.name || 'System')
    .replace(/\{\{notes\}\}/g, sale.notes || '');
}

// Format amount with currency
function formatAmount(amount: number, currency: string): string {
  return `${currency}${amount.toFixed(2)}`;
}

// Render items table HTML
export function renderItemsTable(sale: Sale, currency: string, paperSize: string): string {
  if (!sale.items || sale.items.length === 0) return '';
  
  const isThermal = paperSize.startsWith('thermal');
  const isSmall = paperSize === 'thermal-58';
  
  if (isThermal) {
    // Thermal printer format
    let html = '';
    
    // Header
    if (!isSmall) {
      html += `<div style="display: flex; justify-content: space-between; font-size: 10px; font-weight: bold; border-bottom: 1px dashed #000; padding-bottom: 4px; margin-bottom: 4px;">
        <span style="flex: 1;">Item</span>
        <span style="width: 30px; text-align: center;">Qty</span>
        <span style="width: 50px; text-align: right;">Price</span>
        <span style="width: 55px; text-align: right;">Total</span>
      </div>`;
    }
    
    // Items
    sale.items.forEach(item => {
      const name = item.productName || item.name || 'Item';
      const price = item.unitPrice || item.price || 0;
      const total = item.totalPrice || item.total || price * item.quantity;
      
      html += `<div style="display: flex; justify-content: space-between; font-size: ${isSmall ? '9px' : '10px'}; padding: 2px 0; border-bottom: 1px dashed #ccc;">
        <span style="flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${name}</span>
        <span style="width: 30px; text-align: center;">${item.quantity}</span>
        <span style="width: 50px; text-align: right;">${price.toFixed(0)}</span>
        <span style="width: 55px; text-align: right;">${total.toFixed(0)}</span>
      </div>`;
    });
    
    return html;
  } else {
    // A4/A5 format
    let html = `<table style="width: 100%; border-collapse: collapse; font-size: 12px;">
      <thead>
        <tr style="background: #f5f5f5;">
          <th style="padding: 8px; text-align: left; border-bottom: 2px solid #333;">Item</th>
          <th style="padding: 8px; text-align: center; border-bottom: 2px solid #333;">Qty</th>
          <th style="padding: 8px; text-align: right; border-bottom: 2px solid #333;">Price</th>
          <th style="padding: 8px; text-align: right; border-bottom: 2px solid #333;">Total</th>
        </tr>
      </thead>
      <tbody>`;
    
    sale.items.forEach(item => {
      const name = item.productName || item.name || 'Item';
      const price = item.unitPrice || item.price || 0;
      const total = item.totalPrice || item.total || price * item.quantity;
      
      html += `<tr>
        <td style="padding: 8px; border-bottom: 1px solid #eee;">${name}</td>
        <td style="padding: 8px; text-align: center; border-bottom: 1px solid #eee;">${item.quantity}</td>
        <td style="padding: 8px; text-align: right; border-bottom: 1px solid #eee;">${currency}${price.toFixed(2)}</td>
        <td style="padding: 8px; text-align: right; border-bottom: 1px solid #eee;">${currency}${total.toFixed(2)}</td>
      </tr>`;
    });
    
    html += '</tbody></table>';
    return html;
  }
}

// Render element to HTML
export function renderElement(
  element: PrintTemplateElement,
  data: {
    sale: Sale;
    settings?: AppSettings | null;
    currentUser?: { name: string } | null;
  }
): string {
  const { sale, settings, currentUser } = data;
  const currency = settings?.currencySymbol || '৳';
  const template = getDefaultTemplate();
  const paperSize = template.paperSize;
  const style = element.style || {};
  
  const styleStr = Object.entries(style)
    .filter(([key]) => !['width', 'height', 'margin'].includes(key) || element.type !== 'image')
    .map(([key, value]) => `${key.replace(/([A-Z])/g, '-$1').toLowerCase()}: ${value}`)
    .join('; ');
  
  switch (element.type) {
    case 'text':
      const content = replaceVariables(element.content || '', data);
      return `<div style="${styleStr}">${content}</div>`;
    
    case 'line':
      return `<div style="border-top: 1px dashed #666; margin: 4px 0; ${styleStr}"></div>`;
    
    case 'spacer':
      return `<div style="height: ${style.height || '10px'}"></div>`;
    
    case 'table':
      return `<div style="${styleStr}">${renderItemsTable(sale, currency, paperSize)}</div>`;
    
    case 'barcode':
      const barcodeNum = sale.invoiceNumber || sale.id;
      return `<div style="text-align: center; padding: 8px 0; ${styleStr}">
        <div style="font-family: monospace; font-size: 10px; letter-spacing: -1px;">|||| |||| |||| ||||</div>
        <div style="font-size: 10px;">${barcodeNum}</div>
      </div>`;
    
    case 'qrcode':
      return `<div style="text-align: center; padding: 8px 0; ${styleStr}">
        <div style="width: 60px; height: 60px; background: #eee; margin: 0 auto; display: flex; align-items: center; justify-content: center; font-size: 10px;">[QR]</div>
      </div>`;
    
    case 'image':
      const logoSrc = settings?.shopLogo || '/logo.svg';
      return `<div style="text-align: center; ${styleStr}">
        <img src="${logoSrc}" style="max-height: 60px; max-width: 100%;" alt="Logo" />
      </div>`;
    
    case 'html':
      return `<div style="${styleStr}">${replaceVariables(element.content || '', data)}</div>`;
    
    default:
      return '';
  }
}

// Generate print HTML from template
export function generatePrintHTML(
  template: PrintTemplate,
  data: {
    sale: Sale;
    settings?: AppSettings | null;
    currentUser?: { name: string } | null;
  }
): string {
  const elementsHtml = template.elements
    .filter(el => el.visible !== false)
    .map(el => renderElement(el, data))
    .join('\n');
  
  const paperWidth = template.paperSize === 'thermal-58' ? '58mm' :
                     template.paperSize === 'thermal-80' ? '80mm' :
                     template.paperSize === 'a5' ? '148mm' :
                     template.paperSize === 'letter' ? '215.9mm' : '210mm';
  
  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>Invoice ${data.sale.invoiceNumber || data.sale.id}</title>
  <style>
    @page {
      size: ${template.paperSize === 'a4' ? 'A4' : template.paperSize === 'a5' ? 'A5' : `${template.width}mm auto`};
      margin: ${template.margin.top}mm ${template.margin.right}mm ${template.margin.bottom}mm ${template.margin.left}mm;
    }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Courier New', monospace;
      font-size: 11px;
      width: ${paperWidth};
      margin: 0 auto;
      padding: ${template.margin.top}mm ${template.margin.right}mm ${template.margin.bottom}mm ${template.margin.left}mm;
    }
    ${template.customCSS || ''}
    @media print {
      body { -webkit-print-color-adjust: exact; }
      @page { margin: 0; }
    }
  </style>
</head>
<body>
  ${elementsHtml}
</body>
</html>`;
}

// Print using template
export function printWithTemplate(
  sale: Sale,
  options?: {
    settings?: AppSettings | null;
    currentUser?: { name: string } | null;
    template?: PrintTemplate;
    paperSize?: 'thermal-58' | 'thermal-80' | 'a4';
  }
): void {
  const template = options?.template || 
                   (options?.paperSize ? getTemplateByPaperSize(options.paperSize) : getDefaultTemplate());
  
  const html = generatePrintHTML(template, {
    sale,
    settings: options?.settings,
    currentUser: options?.currentUser,
  });
  
  const printWindow = window.open('', '_blank', 'width=400,height=600');
  if (!printWindow) {
    alert('Please allow popups to print');
    return;
  }
  
  printWindow.document.write(html);
  printWindow.document.close();
  
  setTimeout(() => {
    printWindow.focus();
    printWindow.print();
  }, 500);
}

// Quick thermal print (for POS)
export function quickThermalPrint(
  sale: Sale,
  settings?: AppSettings | null,
  currentUser?: { name: string } | null
): void {
  printWithTemplate(sale, {
    settings,
    currentUser,
    paperSize: 'thermal-80',
  });
}
