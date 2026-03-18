'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { PrintTemplate, PrintTemplateElement, Sale, AppSettings } from '@/types';
import { formatCurrency, CURRENCY_SYMBOL } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { 
  Printer, 
  Download, 
  Settings, 
  Monitor, 
  Smartphone, 
  Tablet,
  X,
  Check
} from 'lucide-react';
import { toast } from 'sonner';

interface PrintReceiptProps {
  open: boolean;
  onClose: () => void;
  sale: Sale | null;
  settings?: AppSettings | null;
  currentUser?: { name: string } | null;
}

// Generate unique ID
const generateId = () => Math.random().toString(36).substring(2, 11);

export default function PrintReceipt({ open, onClose, sale, settings, currentUser }: PrintReceiptProps) {
  const [templates, setTemplates] = useState<PrintTemplate[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<PrintTemplate | null>(null);
  const [previewMode, setPreviewMode] = useState<'thermal-58' | 'thermal-80' | 'a4'>('thermal-80');
  const [isPrinting, setIsPrinting] = useState(false);
  const printRef = useRef<HTMLDivElement>(null);

  // Load templates from localStorage
  useEffect(() => {
    const savedTemplates = localStorage.getItem('print_templates');
    if (savedTemplates) {
      try {
        const parsed: PrintTemplate[] = JSON.parse(savedTemplates);
        const activeTemplates = parsed.filter(t => t.isActive);
        setTemplates(activeTemplates);
        
        // Select default template for the paper size
        const defaultTemplate = activeTemplates.find(t => t.isDefault) || activeTemplates[0];
        if (defaultTemplate) {
          setSelectedTemplate(defaultTemplate);
          setPreviewMode(defaultTemplate.paperSize as 'thermal-58' | 'thermal-80' | 'a4');
        }
      } catch (e) {
        console.error('Failed to load templates:', e);
        createDefaultTemplate();
      }
    } else {
      createDefaultTemplate();
    }
  }, [open]);

  // Create default template if none exists
  const createDefaultTemplate = () => {
    const defaultTemplate: PrintTemplate = {
      id: generateId(),
      name: 'Default Receipt',
      type: 'invoice',
      paperSize: 'thermal-80',
      isDefault: true,
      isActive: true,
      elements: [
        { id: generateId(), type: 'text', content: '{{shop_name}}', style: { fontSize: '16px', fontWeight: 'bold', textAlign: 'center' } },
        { id: generateId(), type: 'text', content: '{{shop_address}}', style: { fontSize: '11px', textAlign: 'center' } },
        { id: generateId(), type: 'text', content: 'Tel: {{shop_phone}}', style: { fontSize: '11px', textAlign: 'center' } },
        { id: generateId(), type: 'line', style: { padding: '4px 0' } },
        { id: generateId(), type: 'text', content: 'Invoice: {{invoice_number}}', style: { fontSize: '11px' } },
        { id: generateId(), type: 'text', content: 'Date: {{invoice_date}} Time: {{invoice_time}}', style: { fontSize: '11px' } },
        { id: generateId(), type: 'text', content: 'Customer: {{customer_name}}', style: { fontSize: '11px' } },
        { id: generateId(), type: 'line', style: { padding: '4px 0' } },
        { id: generateId(), type: 'table', content: '{{items_table}}' },
        { id: generateId(), type: 'line', style: { padding: '4px 0' } },
        { id: generateId(), type: 'text', content: 'Subtotal: {{subtotal}}', style: { fontSize: '11px', textAlign: 'right' } },
        { id: generateId(), type: 'text', content: 'Discount: {{discount}}', style: { fontSize: '11px', textAlign: 'right' } },
        { id: generateId(), type: 'text', content: 'Tax: {{tax}}', style: { fontSize: '11px', textAlign: 'right' } },
        { id: generateId(), type: 'text', content: '────────────────────', style: { fontSize: '11px', textAlign: 'center' } },
        { id: generateId(), type: 'text', content: 'TOTAL: {{total}}', style: { fontSize: '14px', fontWeight: 'bold', textAlign: 'right' } },
        { id: generateId(), type: 'line', style: { padding: '4px 0' } },
        { id: generateId(), type: 'text', content: 'Paid: {{paid}}', style: { fontSize: '11px', textAlign: 'right' } },
        { id: generateId(), type: 'text', content: 'Change: {{change}}', style: { fontSize: '11px', textAlign: 'right' } },
        { id: generateId(), type: 'spacer', style: { height: '8px' } },
        { id: generateId(), type: 'text', content: '{{footer_text}}', style: { fontSize: '10px', textAlign: 'center' } },
        { id: generateId(), type: 'text', content: 'Served by: {{served_by}}', style: { fontSize: '9px', textAlign: 'center' } },
      ],
      width: 80,
      margin: { top: 2, right: 2, bottom: 2, left: 2 },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    setTemplates([defaultTemplate]);
    setSelectedTemplate(defaultTemplate);
    localStorage.setItem('print_templates', JSON.stringify([defaultTemplate]));
  };

  // Replace variables with actual data
  const replaceVariables = useCallback((content: string) => {
    if (!sale) return content;
    
    const currency = settings?.currencySymbol || '৳';
    const saleDate = new Date(sale.date);
    
    return content
      .replace(/\{\{shop_name\}\}/g, settings?.shopName || 'My Shop')
      .replace(/\{\{shop_address\}\}/g, settings?.shopAddress || '')
      .replace(/\{\{shop_phone\}\}/g, settings?.shopPhone || '')
      .replace(/\{\{shop_email\}\}/g, settings?.shopEmail || '')
      .replace(/\{\{tax_id\}\}/g, settings?.taxId || '')
      .replace(/\{\{invoice_number\}\}/g, sale.invoiceNumber || sale.id)
      .replace(/\{\{invoice_date\}\}/g, saleDate.toLocaleDateString())
      .replace(/\{\{invoice_time\}\}/g, saleDate.toLocaleTimeString())
      .replace(/\{\{invoice_datetime\}\}/g, saleDate.toLocaleString())
      .replace(/\{\{customer_name\}\}/g, sale.customerName || 'Walk-in Customer')
      .replace(/\{\{customer_phone\}\}/g, '')
      .replace(/\{\{customer_address\}\}/g, '')
      .replace(/\{\{subtotal\}\}/g, formatCurrency(sale.subtotal, currency))
      .replace(/\{\{discount\}\}/g, formatCurrency((sale.itemDiscount || 0) + (sale.cartDiscount || 0), currency))
      .replace(/\{\{tax\}\}/g, formatCurrency(sale.taxAmount || 0, currency))
      .replace(/\{\{total\}\}/g, formatCurrency(sale.total, currency))
      .replace(/\{\{paid\}\}/g, formatCurrency(sale.paid, currency))
      .replace(/\{\{due\}\}/g, formatCurrency(sale.due, currency))
      .replace(/\{\{change\}\}/g, formatCurrency(sale.changeAmount || 0, currency))
      .replace(/\{\{payment_method\}\}/g, sale.paymentMethod || 'Cash')
      .replace(/\{\{payment_status\}\}/g, sale.paymentStatus || 'Paid')
      .replace(/\{\{footer_text\}\}/g, settings?.receiptFooter || 'Thank you for shopping!')
      .replace(/\{\{served_by\}\}/g, currentUser?.name || 'System')
      .replace(/\{\{notes\}\}/g, sale.notes || '')
      .replace(/\{\{items_count\}\}/g, sale.items?.length?.toString() || '0')
      .replace(/\{\{total_quantity\}\}/g, sale.items?.reduce((sum, item) => sum + item.quantity, 0).toString() || '0');
  }, [sale, settings, currentUser]);

  // Render element with actual data
  const renderElement = useCallback((element: PrintTemplateElement) => {
    switch (element.type) {
      case 'text':
        return <div style={element.style}>{replaceVariables(element.content || '')}</div>;
      
      case 'image':
        return (
          <div className="flex justify-center py-2" style={element.style}>
            <img 
              src={settings?.shopLogo || '/logo.svg'} 
              alt="Logo" 
              style={{ maxHeight: '50px', maxWidth: '100%' }}
            />
          </div>
        );
      
      case 'line':
        return <div className="border-t border-dashed border-gray-400 my-1" style={element.style} />;
      
      case 'spacer':
        return <div style={{ height: element.style?.height || '10px' }} />;
      
      case 'table':
        if (!sale?.items) return null;
        return (
          <div className="w-full text-xs" style={element.style}>
            {/* Header */}
            <div className="flex justify-between border-b py-1 font-bold">
              <span className="flex-1">Item</span>
              <span className="w-12 text-center">Qty</span>
              <span className="w-16 text-right">Price</span>
              <span className="w-16 text-right">Total</span>
            </div>
            {/* Items */}
            {sale.items.map((item, idx) => (
              <div key={idx} className="flex justify-between py-1 border-b border-dashed">
                <span className="flex-1 truncate pr-1">{item.productName || item.name}</span>
                <span className="w-12 text-center">{item.quantity}</span>
                <span className="w-16 text-right">{formatCurrency(item.unitPrice || item.price, settings?.currencySymbol || '৳')}</span>
                <span className="w-16 text-right">{formatCurrency((item.unitPrice || item.price) * item.quantity, settings?.currencySymbol || '৳')}</span>
              </div>
            ))}
          </div>
        );
      
      case 'barcode':
        return (
          <div className="text-center py-2" style={element.style}>
            <div className="text-xs tracking-tighter font-mono">|||| |||| |||| ||||</div>
            <div className="text-xs">{sale?.invoiceNumber || sale?.id}</div>
          </div>
        );
      
      case 'qrcode':
        return (
          <div className="flex justify-center py-2" style={element.style}>
            <div className="w-16 h-16 bg-gray-200 flex items-center justify-center text-xs">[QR]</div>
          </div>
        );
      
      case 'html':
        return (
          <div dangerouslySetInnerHTML={{ __html: replaceVariables(element.content || '') }} style={element.style} />
        );
      
      default:
        return null;
    }
  }, [sale, settings, replaceVariables]);

  // Get paper width
  const getPaperWidth = () => {
    switch (previewMode) {
      case 'thermal-58': return '58mm';
      case 'thermal-80': return '80mm';
      case 'a4': return '210mm';
      default: return '80mm';
    }
  };

  // Handle print
  const handlePrint = useCallback(async () => {
    if (!selectedTemplate || !sale) return;
    
    setIsPrinting(true);
    
    try {
      // Create print window
      const printWindow = window.open('', '_blank', 'width=400,height=600');
      if (!printWindow) {
        toast.error('Please allow popups to print');
        setIsPrinting(false);
        return;
      }
      
      // Generate print content
      const printContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <title>Invoice ${sale.invoiceNumber || sale.id}</title>
          <style>
            @page {
              size: ${selectedTemplate.paperSize === 'a4' ? 'A4' : `${selectedTemplate.width}mm auto`};
              margin: ${selectedTemplate.margin.top}mm ${selectedTemplate.margin.right}mm ${selectedTemplate.margin.bottom}mm ${selectedTemplate.margin.left}mm;
            }
            body {
              font-family: monospace;
              font-size: 11px;
              width: ${getPaperWidth()};
              margin: 0 auto;
              padding: ${selectedTemplate.margin.top}mm ${selectedTemplate.margin.right}mm ${selectedTemplate.margin.bottom}mm ${selectedTemplate.margin.left}mm;
            }
            .line { border-top: 1px dashed #666; margin: 4px 0; }
            ${selectedTemplate.customCSS || ''}
            @media print {
              body { -webkit-print-color-adjust: exact; }
            }
          </style>
        </head>
        <body>
          ${printRef.current?.innerHTML || ''}
        </body>
        </html>
      `;
      
      printWindow.document.write(printContent);
      printWindow.document.close();
      
      // Wait for images to load
      await new Promise(resolve => setTimeout(resolve, 500));
      
      printWindow.focus();
      printWindow.print();
      
      // Don't close immediately - let user close it
      toast.success('Print dialog opened');
    } catch (error) {
      console.error('Print error:', error);
      toast.error('Failed to print');
    } finally {
      setIsPrinting(false);
    }
  }, [selectedTemplate, sale, previewMode]);

  // Handle thermal print (ESC/POS commands for direct printing)
  const handleThermalPrint = useCallback(async () => {
    if (!sale) return;
    
    try {
      // For thermal printers, we use the same print method
      // but with thermal paper size
      setPreviewMode('thermal-80');
      await new Promise(resolve => setTimeout(resolve, 100));
      handlePrint();
    } catch (error) {
      console.error('Thermal print error:', error);
      toast.error('Failed to print to thermal printer');
    }
  }, [sale, handlePrint]);

  if (!sale) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Printer className="w-5 h-5" />
              Print Invoice
            </span>
            <div className="flex items-center gap-2">
              <Select
                value={selectedTemplate?.id}
                onValueChange={(value) => {
                  const template = templates.find(t => t.id === value);
                  if (template) {
                    setSelectedTemplate(template);
                    setPreviewMode(template.paperSize as 'thermal-58' | 'thermal-80' | 'a4');
                  }
                }}
              >
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="Select template" />
                </SelectTrigger>
                <SelectContent>
                  {templates.map(template => (
                    <SelectItem key={template.id} value={template.id}>
                      {template.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col md:flex-row gap-4">
          {/* Preview Controls */}
          <div className="md:w-48 space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Paper Size</label>
              <div className="flex flex-col gap-2">
                <Button
                  variant={previewMode === 'thermal-58' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setPreviewMode('thermal-58')}
                  className="justify-start"
                >
                  <Smartphone className="w-4 h-4 mr-2" /> 58mm
                </Button>
                <Button
                  variant={previewMode === 'thermal-80' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setPreviewMode('thermal-80')}
                  className="justify-start"
                >
                  <Tablet className="w-4 h-4 mr-2" /> 80mm
                </Button>
                <Button
                  variant={previewMode === 'a4' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setPreviewMode('a4')}
                  className="justify-start"
                >
                  <Monitor className="w-4 h-4 mr-2" /> A4
                </Button>
              </div>
            </div>

            <Separator className="my-4" />

            <div className="space-y-2">
              <Button
                className="w-full"
                onClick={handlePrint}
                disabled={isPrinting}
              >
                <Printer className="w-4 h-4 mr-2" />
                {isPrinting ? 'Printing...' : 'Print'}
              </Button>
              <Button
                variant="outline"
                className="w-full"
                onClick={handleThermalPrint}
              >
                <Printer className="w-4 h-4 mr-2" />
                Thermal Print
              </Button>
            </div>

            <div className="text-xs text-gray-500 space-y-1">
              <p><strong>Invoice:</strong> {sale.invoiceNumber || sale.id}</p>
              <p><strong>Customer:</strong> {sale.customerName || 'Walk-in'}</p>
              <p><strong>Total:</strong> {formatCurrency(sale.total, settings?.currencySymbol || '৳')}</p>
            </div>
          </div>

          {/* Print Preview */}
          <div className="flex-1 bg-gray-100 rounded-lg p-6 overflow-auto">
            <div className="flex justify-center">
              <div 
                ref={printRef}
                className="bg-white shadow-lg"
                style={{ 
                  width: getPaperWidth(),
                  minHeight: '200px',
                  padding: selectedTemplate ? `${selectedTemplate.margin.top}mm ${selectedTemplate.margin.right}mm ${selectedTemplate.margin.bottom}mm ${selectedTemplate.margin.left}mm` : '2mm',
                  fontFamily: 'monospace',
                  fontSize: '11px',
                }}
              >
                {selectedTemplate?.elements.map((element) => (
                  <div key={element.id} style={element.style}>
                    {renderElement(element)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// Add Separator import
import { Separator } from '@/components/ui/separator';
