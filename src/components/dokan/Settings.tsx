'use client';

import React, { useState, useEffect } from 'react';
import { AppSettings, User, PrintTemplate } from '@/types';
import { useLanguage } from '@/contexts/LanguageContext';
import { 
  Store, Users, Plus, Edit, Trash2, X, Shield, Eye, EyeOff,
  CheckCircle, UserCheck, UserX, Save, Key, Mail, Phone, AtSign,
  Info, Sparkles, Rocket, Zap, Globe, Database, BarChart3,
  ShoppingCart, Package, Truck, Calculator, CreditCard, Settings as SettingsIcon,
  Crown, Star, Scan, Wallet, Printer, Copy, Monitor, Smartphone, Tablet
} from 'lucide-react';
import { 
  getTemplates, 
  getDefaultTemplate, 
  saveTemplates, 
  saveTemplate,
  createTemplate,
  generateId, 
  READY_MADE_TEMPLATES,
  TEMPLATE_VARIABLES
} from '@/lib/printTemplates';
import { PrintTemplateElement } from '@/types';

// Version Information
const VERSION_INFO = {
  name: 'Dokan POS Pro',
  version: 'v6.1.0',
  releaseDate: '2024',
  edition: 'Business Pro',
  features: [
    { name: 'Scanner POS', icon: Scan, desc: 'Barcode scanning with enhanced checkout' },
    { name: 'Standard POS', icon: CreditCard, desc: 'Full-featured point of sale system' },
    { name: 'Enhanced Checkout UI', icon: Wallet, desc: 'Beautiful payment modal design' },
    { name: 'Customer Selection', icon: Users, desc: 'Search dropdown with avatar' },
    { name: 'Item Edit in Checkout', icon: Package, desc: 'Edit quantity & price in checkout' },
    { name: 'BDT Currency', icon: CreditCard, desc: 'Bangladeshi Taka format (৳)' },
    { name: 'Coupon Style Totals', icon: CreditCard, desc: 'Eye-catching discount display' },
    { name: 'Stock Purchases', icon: Truck, desc: 'Supplier purchase management' },
    { name: 'Supplier Search', icon: Users, desc: 'Search & select supplier in purchases' },
    { name: 'Mobile Friendly UI', icon: CreditCard, desc: 'Standard POS style mobile design' },
    { name: 'Smart Amount Buttons', icon: Calculator, desc: 'Quick payment suggestions' },
    { name: 'Inventory Management', icon: Package, desc: 'Stock tracking & product management' },
    { name: 'Sales History', icon: BarChart3, desc: 'Complete sales records & analytics' },
    { name: 'Purchase Management', icon: Truck, desc: 'Supplier purchases & stock updates' },
    { name: 'Customer Management', icon: Users, desc: 'Customer database & due tracking' },
    { name: 'Supplier Management', icon: Truck, desc: 'Supplier database & balance tracking' },
    { name: 'Accounting', icon: Calculator, desc: 'Expense tracking & financial reports' },
    { name: 'Reports & Analytics', icon: BarChart3, desc: 'Business insights & analytics' },
    { name: 'Multi-User System', icon: Shield, desc: 'Role-based access control' },
    { name: 'Bangla/English', icon: Globe, desc: 'Bilingual language support' },
    { name: 'Live Dashboard', icon: Zap, desc: 'Real-time business overview' },
    { name: 'Cloud Database', icon: Database, desc: 'Supabase cloud storage' },
  ]
};

interface Props {
  settings: AppSettings | null;
  users: User[];
  onUpdateSettings: (settings: Partial<AppSettings>) => void;
  onAddUser?: (user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onUpdateUser?: (id: string, user: Partial<User>) => void;
  onDeleteUser?: (id: string) => void;
  currentUserRole?: string;
  currentUserPermissions?: Record<string, boolean>;
}

interface UserFormData {
  name: string;
  username: string;
  email: string;
  phone: string;
  role: 'Admin' | 'Manager' | 'Salesman' | 'Viewer';
  password: string;
  permissions: {
    pos: boolean;
    inventory: boolean;
    sales: boolean;
    purchases: boolean;
    customers: boolean;
    suppliers: boolean;
    accounting: boolean;
    reports: boolean;
    settings: boolean;
    users: boolean;
  };
}

const defaultPermissions = {
  pos: true,
  inventory: true,
  sales: true,
  purchases: false,
  customers: true,
  suppliers: false,
  accounting: false,
  reports: true,
  settings: false,
  users: false,
};

const rolePermissions: Record<string, Partial<typeof defaultPermissions>> = {
  Admin: { pos: true, inventory: true, sales: true, purchases: true, customers: true, suppliers: true, accounting: true, reports: true, settings: true, users: true },
  Manager: { pos: true, inventory: true, sales: true, purchases: true, customers: true, suppliers: true, accounting: true, reports: true, settings: false, users: false },
  Salesman: { pos: true, inventory: false, sales: true, purchases: false, customers: true, suppliers: false, accounting: false, reports: true, settings: false, users: false },
  Viewer: { pos: false, inventory: false, sales: true, purchases: false, customers: false, suppliers: false, accounting: false, reports: true, settings: false, users: false },
};

const Settings: React.FC<Props> = ({ 
  settings, 
  users, 
  onUpdateSettings,
  onAddUser,
  onUpdateUser,
  onDeleteUser,
  currentUserRole,
  currentUserPermissions
}) => {
  const { lang, t } = useLanguage();
  
  // Check if user can manage users
  const canManageUsers = currentUserRole === 'Admin' || currentUserPermissions?.users === true;
  
  const [activeTab, setActiveTab] = useState<'profile' | 'users' | 'print' | 'about'>('profile');
  const [templates, setTemplates] = useState<PrintTemplate[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<PrintTemplate | null>(null);
  const [previewSize, setPreviewSize] = useState<'thermal-58' | 'thermal-80' | 'a4'>('thermal-80');
  
  // Load templates on mount
  useEffect(() => {
    const loadedTemplates = getTemplates();
    setTemplates(loadedTemplates);
    setSelectedTemplate(getDefaultTemplate());
  }, []);
  
  // Set template as default
  const setAsDefaultTemplate = (templateId: string) => {
    const updated = templates.map(t => ({
      ...t,
      isDefault: t.id === templateId,
    }));
    setTemplates(updated);
    saveTemplates(updated);
  };
  
  // Duplicate template
  const duplicateTemplate = (template: PrintTemplate) => {
    const newTemplate: PrintTemplate = {
      ...template,
      id: generateId(),
      name: `${template.name} (Copy)`,
      isDefault: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const updated = [...templates, newTemplate];
    setTemplates(updated);
    saveTemplates(updated);
  };
  
  // Delete template
  const deleteTemplate = (templateId: string) => {
    if (templates.length <= 1) return;
    const updated = templates.filter(t => t.id !== templateId);
    setTemplates(updated);
    saveTemplates(updated);
    if (selectedTemplate?.id === templateId) {
      setSelectedTemplate(updated[0]);
    }
  };
  
  // Reset to ready-made templates
  const resetTemplates = () => {
    saveTemplates(READY_MADE_TEMPLATES);
    setTemplates(READY_MADE_TEMPLATES);
    setSelectedTemplate(READY_MADE_TEMPLATES.find(t => t.isDefault) || READY_MADE_TEMPLATES[0]);
  };

  // Template Editor State
  const [showTemplateEditor, setShowTemplateEditor] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState<PrintTemplate | null>(null);
  const [selectedElement, setSelectedElement] = useState<PrintTemplateElement | null>(null);
  const [showVariableSelector, setShowVariableSelector] = useState(false);

  // Create new template
  const handleCreateTemplate = () => {
    const newTemplate = createTemplate(
      lang === 'bn' ? 'নতুন টেমপ্লেট' : 'New Template',
      'thermal-80'
    );
    setEditingTemplate(newTemplate);
    setSelectedElement(null);
    setShowTemplateEditor(true);
  };

  // Edit existing template
  const handleEditTemplate = (template: PrintTemplate) => {
    setEditingTemplate({ ...template });
    setSelectedElement(null);
    setShowTemplateEditor(true);
  };

  // Save edited template
  const handleSaveTemplate = () => {
    if (!editingTemplate) return;
    
    const existingIndex = templates.findIndex(t => t.id === editingTemplate.id);
    let updatedTemplates: PrintTemplate[];
    
    if (existingIndex >= 0) {
      updatedTemplates = [...templates];
      updatedTemplates[existingIndex] = editingTemplate;
    } else {
      updatedTemplates = [...templates, editingTemplate];
    }
    
    setTemplates(updatedTemplates);
    saveTemplates(updatedTemplates);
    setSelectedTemplate(editingTemplate);
    setShowTemplateEditor(false);
    setEditingTemplate(null);
  };

  // Add element to template
  const addElement = (type: PrintTemplateElement['type']) => {
    if (!editingTemplate) return;
    
    const newElement: PrintTemplateElement = {
      id: generateId(),
      type,
      content: type === 'text' ? '{{shop_name}}' : type === 'table' ? '{{items_table}}' : '',
      style: type === 'text' ? { fontSize: '12px', textAlign: 'left' } : 
             type === 'spacer' ? { height: '10px' } : {},
    };
    
    setEditingTemplate({
      ...editingTemplate,
      elements: [...editingTemplate.elements, newElement],
    });
    setSelectedElement(newElement);
  };

  // Update element
  const updateElement = (elementId: string, updates: Partial<PrintTemplateElement>) => {
    if (!editingTemplate) return;
    
    setEditingTemplate({
      ...editingTemplate,
      elements: editingTemplate.elements.map(el => 
        el.id === elementId ? { ...el, ...updates } : el
      ),
    });
  };

  // Delete element
  const deleteElement = (elementId: string) => {
    if (!editingTemplate) return;
    
    setEditingTemplate({
      ...editingTemplate,
      elements: editingTemplate.elements.filter(el => el.id !== elementId),
    });
    if (selectedElement?.id === elementId) {
      setSelectedElement(null);
    }
  };

  // Move element up/down
  const moveElement = (elementId: string, direction: 'up' | 'down') => {
    if (!editingTemplate) return;
    
    const elements = [...editingTemplate.elements];
    const index = elements.findIndex(el => el.id === elementId);
    
    if (direction === 'up' && index > 0) {
      [elements[index - 1], elements[index]] = [elements[index], elements[index - 1]];
    } else if (direction === 'down' && index < elements.length - 1) {
      [elements[index], elements[index + 1]] = [elements[index + 1], elements[index]];
    }
    
    setEditingTemplate({ ...editingTemplate, elements });
  };

  // Insert variable into content
  const insertVariable = (variable: string) => {
    if (!selectedElement || selectedElement.type !== 'text') return;
    
    const currentContent = selectedElement.content || '';
    updateElement(selectedElement.id, {
      content: currentContent + variable,
    });
    setShowVariableSelector(false);
  };

  const [showUserModal, setShowUserModal] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [userForm, setUserForm] = useState<UserFormData>({
    name: '',
    username: '',
    email: '',
    phone: '',
    role: 'Salesman',
    password: '',
    permissions: { ...defaultPermissions },
  });
  const [userToDelete, setUserToDelete] = useState<User | null>(null);

  const handleProfileUpdate = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    onUpdateSettings({
      shopName: fd.get('shopName') as string,
      shopAddress: fd.get('shopAddress') as string,
      shopContact: fd.get('shopContact') as string,
      shopBio: fd.get('shopBio') as string,
      shopServices: fd.get('shopServices') as string,
    });
    alert(lang === 'bn' ? 'শপ প্রোফাইল আপডেট সম্পন্ন হয়েছে' : 'Shop Profile Updated Successfully');
  };

  const openAddUserModal = () => {
    setEditingUser(null);
    setUserForm({
      name: '',
      username: '',
      email: '',
      phone: '',
      role: 'Salesman',
      password: '',
      permissions: { ...rolePermissions.Salesman, ...defaultPermissions },
    });
    setShowUserModal(true);
  };

  const openEditUserModal = (user: User) => {
    setEditingUser(user);
    setUserForm({
      name: user.name,
      username: user.username || '',
      email: user.email || '',
      phone: user.phone || '',
      role: (user.role as 'Admin' | 'Manager' | 'Salesman' | 'Viewer') || 'Salesman',
      password: '',
      permissions: user.permissions || { ...rolePermissions[user.role || 'Salesman'] },
    });
    setShowUserModal(true);
  };

  const handleRoleChange = (role: 'Admin' | 'Manager' | 'Salesman' | 'Viewer') => {
    setUserForm(prev => ({
      ...prev,
      role,
      permissions: { ...defaultPermissions, ...rolePermissions[role] },
    }));
  };

  const handlePermissionChange = (key: keyof typeof defaultPermissions) => {
    setUserForm(prev => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [key]: !prev.permissions[key],
      },
    }));
  };

  const handleSaveUser = () => {
    if (!userForm.name || !userForm.username) {
      alert(lang === 'bn' ? 'নাম এবং ইউজারনেম প্রয়োজন' : 'Name and Username are required');
      return;
    }

    if (editingUser) {
      // Update existing user
      onUpdateUser?.(editingUser.id, {
        name: userForm.name,
        username: userForm.username,
        email: userForm.email,
        phone: userForm.phone,
        role: userForm.role,
        permissions: userForm.permissions,
      });
    } else {
      // Add new user - include password
      onAddUser?.({
        name: userForm.name,
        username: userForm.username,
        email: userForm.email,
        phone: userForm.phone,
        role: userForm.role,
        password: userForm.password || '123456', // Default password if not provided
        isActive: true,
        permissions: userForm.permissions,
      });
    }
    setShowUserModal(false);
    setEditingUser(null);
  };

  const handleDeleteUser = () => {
    if (userToDelete) {
      onDeleteUser?.(userToDelete.id);
      setUserToDelete(null);
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'Admin': return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'Manager': return 'bg-blue-100 text-blue-700 border-blue-200';
      case 'Salesman': return 'bg-green-100 text-green-700 border-green-200';
      case 'Viewer': return 'bg-slate-100 text-slate-700 border-slate-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto">
      {/* Header Tabs */}
      <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-8">
        <button 
          onClick={() => setActiveTab('profile')} 
          className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all ${
            activeTab === 'profile' 
              ? 'bg-slate-900 text-white shadow-lg' 
              : 'bg-white text-slate-500 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Store className="w-4 h-4" />
          <span className="hidden sm:inline">{lang === 'bn' ? 'শপ প্রোফাইল' : 'Shop Profile'}</span>
          <span className="sm:hidden">Profile</span>
        </button>
        {canManageUsers && (
          <button 
            onClick={() => setActiveTab('users')} 
            className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all ${
              activeTab === 'users' 
                ? 'bg-slate-900 text-white shadow-lg' 
                : 'bg-white text-slate-500 hover:bg-slate-100 border border-slate-200'
            }`}
          >
            <Users className="w-4 h-4" />
            <span className="hidden sm:inline">{lang === 'bn' ? 'ইউজার ম্যানেজমেন্ট' : 'User Management'}</span>
            <span className="sm:hidden">Users</span>
          </button>
        )}
        <button 
          onClick={() => setActiveTab('print')} 
          className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all ${
            activeTab === 'print' 
              ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg shadow-orange-500/30' 
              : 'bg-white text-slate-500 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Printer className="w-4 h-4" />
          <span className="hidden sm:inline">{lang === 'bn' ? 'প্রিন্ট টেমপ্লেট' : 'Print Templates'}</span>
          <span className="sm:hidden">Print</span>
        </button>
        <button 
          onClick={() => setActiveTab('about')} 
          className={`flex items-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-xl font-bold text-xs uppercase tracking-widest transition-all ${
            activeTab === 'about' 
              ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/30' 
              : 'bg-white text-slate-500 hover:bg-slate-100 border border-slate-200'
          }`}
        >
          <Info className="w-4 h-4" />
          <span className="hidden sm:inline">{lang === 'bn' ? 'সিস্টেম তথ্য' : 'System Info'}</span>
          <span className="sm:hidden">Info</span>
        </button>
      </div>

      {/* Access Denied Message */}
      {!canManageUsers && activeTab === 'users' && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center">
          <Shield className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-red-700">{lang === 'bn' ? 'অ্যাক্সেস প্রত্যাখ্যাত' : 'Access Denied'}</h3>
          <p className="text-red-600 text-sm mt-2">{lang === 'bn' ? 'আপনার ইউজার ম্যানেজ করার অনুমতি নেই।' : "You don't have permission to manage users."}</p>
          <button 
            onClick={() => setActiveTab('profile')}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded-xl font-bold text-sm hover:bg-red-700 transition-all"
          >
            {lang === 'bn' ? 'প্রোফাইলে যান' : 'Go to Profile'}
          </button>
        </div>
      )}

      {/* System Info Tab */}
      {activeTab === 'about' && (
        <div className="space-y-6">
          {/* Version Header Card */}
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-8 shadow-2xl overflow-hidden relative">
            {/* Animated background */}
            <div className="absolute inset-0 overflow-hidden">
              <div className="absolute -top-20 -right-20 w-60 h-60 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-full blur-3xl animate-pulse" />
              <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
            </div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-6">
              <div className="w-24 h-24 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-3xl flex items-center justify-center shadow-xl shadow-emerald-500/30">
                <span className="text-5xl font-black text-white">D</span>
              </div>
              <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                  <h2 className="text-3xl font-black text-white tracking-tight">{VERSION_INFO.name}</h2>
                  <span className="px-3 py-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold rounded-full flex items-center gap-1">
                    <Crown className="w-3 h-3" />
                    PRO
                  </span>
                </div>
                <div className="flex items-center justify-center md:justify-start gap-4 text-slate-400">
                  <span className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-amber-400" />
                    {VERSION_INFO.version}
                  </span>
                  <span>•</span>
                  <span>{VERSION_INFO.edition}</span>
                  <span>•</span>
                  <span>{VERSION_INFO.releaseDate}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Rocket className="w-5 h-5 text-emerald-500" />
                {lang === 'bn' ? 'অন্তর্ভুক্ত ফিচারসমূহ' : 'Included Features'}
              </h3>
              <p className="text-slate-500 text-sm mt-1">{lang === 'bn' ? 'এই ভার্সনে যা যা আছে' : 'Everything included in this version'}</p>
            </div>
            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {VERSION_INFO.features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div 
                    key={index}
                    className="flex items-start gap-3 p-4 bg-gradient-to-br from-slate-50 to-white rounded-xl border border-slate-100 hover:border-emerald-200 hover:from-emerald-50/50 transition-all group"
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900 text-sm">{feature.name}</p>
                      <p className="text-slate-500 text-xs mt-0.5">{feature.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tech Stack */}
          <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                <Zap className="w-5 h-5 text-blue-500" />
                {lang === 'bn' ? 'প্রযুক্তি স্ট্যাক' : 'Technology Stack'}
              </h3>
            </div>
            <div className="p-6 flex flex-wrap gap-3">
              {['Next.js 16', 'TypeScript', 'React 19', 'Tailwind CSS', 'Supabase', 'Recharts', 'Lucide Icons', 'shadcn/ui'].map((tech, index) => (
                <span key={index} className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl font-medium text-sm hover:bg-slate-200 transition-colors">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Shop Profile Tab */}
      {activeTab === 'profile' && (
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-6 sm:p-8">
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">{lang === 'bn' ? 'শপ পরিচয়' : 'Shop Identity'}</h3>
            <p className="text-slate-400 text-sm mt-1">{lang === 'bn' ? 'আপনার দোকানের তথ্য কনফিগার করুন' : "Configure your shop's public information"}</p>
          </div>
          <form onSubmit={handleProfileUpdate} className="p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-2">
                  <Store className="w-3 h-3" />
                  {lang === 'bn' ? 'দোকানের নাম' : 'Shop Name'}
                </label>
                <input 
                  name="shopName" 
                  defaultValue={settings?.shopName || ''} 
                  className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-emerald-500 font-bold text-slate-900 transition-all" 
                  placeholder={lang === 'bn' ? 'আপনার দোকানের নাম' : 'Your Shop Name'}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-2">
                  <Phone className="w-3 h-3" />
                  {lang === 'bn' ? 'যোগাযোগ' : 'Official Contact'}
                </label>
                <input 
                  name="shopContact" 
                  defaultValue={settings?.shopContact || ''} 
                  className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-emerald-500 font-bold text-slate-900 transition-all" 
                  placeholder="+880 1234 567890"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase text-slate-400 tracking-wider">{lang === 'bn' ? 'ঠিকানা' : 'Address'}</label>
              <input 
                name="shopAddress" 
                defaultValue={settings?.shopAddress || ''} 
                className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-emerald-500 font-bold text-slate-900 transition-all" 
                placeholder={lang === 'bn' ? '১২৩ ব্যবসা স্ট্রিট, শহর' : '123 Business Street, City'}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-400 tracking-wider">{lang === 'bn' ? 'ট্যাগলাইন' : 'Tagline / Bio'}</label>
                <input 
                  name="shopBio" 
                  defaultValue={settings?.shopBio || ''} 
                  className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-emerald-500 font-bold text-slate-900 transition-all" 
                  placeholder={lang === 'bn' ? 'প্রিমিয়াম মানের পণ্য' : 'Premium Quality Products'}
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-slate-400 tracking-wider">{lang === 'bn' ? 'সেবাসমূহ' : 'Services'}</label>
                <input 
                  name="shopServices" 
                  defaultValue={settings?.shopServices || ''} 
                  className="w-full p-4 bg-slate-50 border-2 border-slate-100 rounded-2xl outline-none focus:border-emerald-500 font-bold text-slate-900 transition-all" 
                  placeholder={lang === 'bn' ? 'বিক্রয় - সার্ভিস - রিপেয়ার' : 'Sales - Repair - Service'}
                />
              </div>
            </div>
            <button 
              type="submit" 
              className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-2xl uppercase text-xs tracking-widest shadow-lg shadow-emerald-500/25 active:scale-95 transition-all hover:shadow-xl"
            >
              <Save className="w-4 h-4" />
              {lang === 'bn' ? 'সংরক্ষণ করুন' : 'Save Changes'}
            </button>
          </form>
        </div>
      )}

      {/* User Management Tab */}
      {activeTab === 'users' && canManageUsers && (
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">{lang === 'bn' ? 'ইউজার ম্যানেজমেন্ট' : 'User Management'}</h3>
              <p className="text-slate-400 text-sm mt-1">{lang === 'bn' ? 'স্টাফ অ্যাকাউন্ট ও পারমিশন ম্যানেজ করুন' : 'Manage staff accounts and permissions'}</p>
            </div>
            <button 
              onClick={openAddUserModal}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-slate-900 font-bold rounded-xl text-xs uppercase tracking-widest hover:bg-slate-100 transition-all"
            >
              <Plus className="w-4 h-4" />
              {lang === 'bn' ? 'ইউজার যোগ করুন' : 'Add User'}
            </button>
          </div>
          
          <div className="p-4 sm:p-6">
            {users.length === 0 ? (
              <div className="text-center py-12">
                <Users className="w-16 h-16 text-slate-200 mx-auto mb-4" />
                <p className="text-slate-400 font-medium">{lang === 'bn' ? 'কোনো ইউজার পাওয়া যায়নি' : 'No users found'}</p>
                <p className="text-slate-300 text-sm mt-1">{lang === 'bn' ? 'প্রথম স্টাফ সদস্য যোগ করুন' : 'Add your first staff member'}</p>
              </div>
            ) : (
              <div className="space-y-3">
                {users.map(user => (
                  <div 
                    key={user.id} 
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-4 sm:p-5 bg-slate-50 rounded-2xl border border-slate-100 gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-lg shadow-sm ${
                        user.role === 'Admin' ? 'bg-purple-100 text-purple-600' :
                        user.role === 'Manager' ? 'bg-blue-100 text-blue-600' :
                        user.role === 'Salesman' ? 'bg-green-100 text-green-600' :
                        'bg-slate-100 text-slate-600'
                      }`}>
                        {(user.name || 'U').charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-slate-900">{user.name}</p>
                          {user.isActive === false && (
                            <span className="px-2 py-0.5 bg-red-100 text-red-600 text-xs font-bold rounded-full">{lang === 'bn' ? 'নিষ্ক্রিয়' : 'Inactive'}</span>
                          )}
                        </div>
                        <p className="text-sm text-slate-400">@{user.username || 'no-username'}</p>
                        {user.email && <p className="text-xs text-slate-400">{user.email}</p>}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3">
                      <span className={`px-3 py-1.5 rounded-lg font-bold text-xs border ${getRoleColor(user.role || 'Salesman')}`}>
                        {user.role || 'Salesman'}
                      </span>
                      <button 
                        onClick={() => openEditUserModal(user)}
                        className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-500 hover:text-emerald-600 hover:border-emerald-300 transition-all"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => setUserToDelete(user)}
                        className="p-2.5 bg-white border border-slate-200 rounded-xl text-slate-500 hover:text-red-600 hover:border-red-300 transition-all"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Print Templates Tab */}
      {activeTab === 'print' && (
        <div className="space-y-6">
          {/* Header */}
          <div className="bg-gradient-to-br from-orange-500 to-red-600 rounded-3xl p-6 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                  <Printer className="w-7 h-7" />
                </div>
                <div>
                  <h3 className="text-xl font-black">{lang === 'bn' ? 'প্রিন্ট টেমপ্লেট সেটিংস' : 'Print Template Settings'}</h3>
                  <p className="text-orange-100 text-sm">{lang === 'bn' ? 'ইনভয়েস ও রিসিপ্টের জন্য টেমপ্লেট কাস্টমাইজ করুন' : 'Customize templates for invoices and receipts'}</p>
                </div>
              </div>
              <button
                onClick={handleCreateTemplate}
                className="flex items-center gap-2 px-4 py-2 bg-white text-orange-600 font-bold rounded-xl hover:bg-orange-50 transition-all"
              >
                <Plus className="w-4 h-4" />
                {lang === 'bn' ? 'নতুন টেমপ্লেট' : 'New Template'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Template List */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
              <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                <h4 className="font-bold text-slate-900">{lang === 'bn' ? 'টেমপ্লেট তালিকা' : 'Templates'} ({templates.length})</h4>
                <button
                  onClick={resetTemplates}
                  className="text-xs text-slate-500 hover:text-orange-600 transition-all"
                >
                  {lang === 'bn' ? 'রিসেট' : 'Reset'}
                </button>
              </div>
              <div className="p-3 max-h-[450px] overflow-y-auto space-y-2">
                {templates.map(template => (
                  <div
                    key={template.id}
                    className={`p-3 rounded-xl border-2 cursor-pointer transition-all ${
                      selectedTemplate?.id === template.id
                        ? 'border-orange-500 bg-orange-50'
                        : 'border-slate-100 hover:border-orange-200'
                    }`}
                    onClick={() => setSelectedTemplate(template)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-sm truncate">{template.name}</span>
                          {template.isDefault && (
                            <span className="px-2 py-0.5 bg-orange-100 text-orange-700 text-xs font-bold rounded-full shrink-0">
                              {lang === 'bn' ? 'ডিফল্ট' : 'Default'}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-slate-500">{template.paperSize}</span>
                          <span className="text-xs text-slate-300">•</span>
                          <span className="text-xs text-slate-500">{template.elements?.length || 0} {lang === 'bn' ? 'এলিমেন্ট' : 'elements'}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0 ml-2">
                        <button
                          onClick={(e) => { e.stopPropagation(); handleEditTemplate(template); }}
                          className="p-1.5 hover:bg-orange-100 rounded-lg transition-all"
                          title={lang === 'bn' ? 'এডিট করুন' : 'Edit'}
                        >
                          <Edit className="w-3.5 h-3.5 text-slate-400 hover:text-orange-600" />
                        </button>
                        {!template.isDefault && (
                          <button
                            onClick={(e) => { e.stopPropagation(); setAsDefaultTemplate(template.id); }}
                            className="p-1.5 hover:bg-orange-100 rounded-lg transition-all"
                            title={lang === 'bn' ? 'ডিফল্ট করুন' : 'Set as Default'}
                          >
                            <CheckCircle className="w-3.5 h-3.5 text-slate-400 hover:text-orange-600" />
                          </button>
                        )}
                        <button
                          onClick={(e) => { e.stopPropagation(); duplicateTemplate(template); }}
                          className="p-1.5 hover:bg-slate-100 rounded-lg transition-all"
                          title={lang === 'bn' ? 'কপি করুন' : 'Duplicate'}
                        >
                          <Copy className="w-3.5 h-3.5 text-slate-400" />
                        </button>
                        {template.id.startsWith('custom-') && (
                          <button
                            onClick={(e) => { e.stopPropagation(); deleteTemplate(template.id); }}
                            className="p-1.5 hover:bg-red-50 rounded-lg transition-all"
                            title={lang === 'bn' ? 'মুছুন' : 'Delete'}
                          >
                            <Trash2 className="w-3.5 h-3.5 text-slate-400 hover:text-red-600" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Preview */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden lg:col-span-2">
              <div className="p-4 border-b border-slate-100 flex items-center justify-between">
                <h4 className="font-bold text-slate-900">{lang === 'bn' ? 'প্রিভিউ' : 'Live Preview'}</h4>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
                    <button
                      onClick={() => setPreviewSize('thermal-58')}
                      className={`p-1.5 rounded-md transition-all ${previewSize === 'thermal-58' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-400'}`}
                      title="58mm"
                    >
                      <Smartphone className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setPreviewSize('thermal-80')}
                      className={`p-1.5 rounded-md transition-all ${previewSize === 'thermal-80' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-400'}`}
                      title="80mm"
                    >
                      <Tablet className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => setPreviewSize('a4')}
                      className={`p-1.5 rounded-md transition-all ${previewSize === 'a4' ? 'bg-white text-orange-600 shadow-sm' : 'text-slate-400'}`}
                      title="A4"
                    >
                      <Monitor className="w-4 h-4" />
                    </button>
                  </div>
                  <button
                    onClick={() => selectedTemplate && handleEditTemplate(selectedTemplate)}
                    className="flex items-center gap-1 px-3 py-1.5 bg-orange-100 text-orange-600 rounded-lg text-xs font-bold hover:bg-orange-200 transition-all"
                  >
                    <Edit className="w-3 h-3" />
                    {lang === 'bn' ? 'এডিট' : 'Edit'}
                  </button>
                </div>
              </div>
              <div className="p-4 bg-slate-100 flex justify-center overflow-auto">
                <div 
                  className="bg-white shadow-lg transition-all duration-300"
                  style={{ 
                    width: previewSize === 'thermal-58' ? '58mm' : previewSize === 'thermal-80' ? '80mm' : '210mm',
                    maxWidth: '100%',
                    fontFamily: 'Courier New, monospace',
                    fontSize: '10px',
                    padding: '10px',
                    minHeight: '200px'
                  }}
                >
                  {selectedTemplate ? (
                    <div className="space-y-1">
                      {selectedTemplate.elements.map((el, idx) => {
                        const previewStyle = {
                          ...el.style,
                          fontSize: el.style?.fontSize || '10px',
                          textAlign: el.style?.textAlign as React.CSSProperties['textAlign'],
                          fontWeight: el.style?.fontWeight as React.CSSProperties['fontWeight'],
                          color: el.style?.color,
                        };
                        
                        return (
                          <div key={idx}>
                            {el.type === 'text' && (
                              <div style={previewStyle}>
                                {el.content?.replace(/\{\{shop_name\}\}/g, settings?.shopName || 'My Shop')
                                  .replace(/\{\{shop_address\}\}/g, settings?.shopAddress || '123 Business St')
                                  .replace(/\{\{shop_phone\}\}/g, settings?.shopContact || '+880 1234567890')
                                  .replace(/\{\{invoice_number\}\}/g, 'INV-001')
                                  .replace(/\{\{invoice_date\}\}/g, new Date().toLocaleDateString())
                                  .replace(/\{\{invoice_time\}\}/g, new Date().toLocaleTimeString())
                                  .replace(/\{\{customer_name\}\}/g, 'John Doe')
                                  .replace(/\{\{total\}\}/g, '৳1,250.00')
                                  .replace(/\{\{subtotal\}\}/g, '৳1,300.00')
                                  .replace(/\{\{discount\}\}/g, '৳50.00')
                                  .replace(/\{\{paid\}\}/g, '৳1,300.00')
                                  .replace(/\{\{due\}\}/g, '৳0.00')
                                  .replace(/\{\{payment_method\}\}/g, 'Cash')
                                  .replace(/\{\{footer_text\}\}/g, 'Thank you for shopping!')
                                  .replace(/\{\{served_by\}\}/g, 'System')
                                  .replace(/\{\{print_date\}\}/g, new Date().toLocaleDateString())
                                  .replace(/\{\{print_time\}\}/g, new Date().toLocaleTimeString())
                                  .replace(/\{\{items_count\}\}/g, '3')
                                  .replace(/\{\{total_quantity\}\}/g, '5')
                                  .replace(/\{\{tax\}\}/g, '৳0.00')
                                  .replace(/\{\{change\}\}/g, '৳50.00')
                                  .replace(/\{\{.*?\}\}/g, '---')}
                              </div>
                            )}
                            {el.type === 'line' && (
                              <div className="border-t border-dashed border-gray-300 my-1" />
                            )}
                            {el.type === 'spacer' && (
                              <div style={{ height: el.style?.height || '10px' }} />
                            )}
                            {el.type === 'table' && (
                              <div className="text-xs">
                                <div className="flex justify-between border-b border-dashed py-1 font-bold">
                                  <span className="flex-1">Item</span>
                                  <span className="w-8 text-center">Qty</span>
                                  <span className="w-12 text-right">Price</span>
                                  <span className="w-12 text-right">Total</span>
                                </div>
                                <div className="flex justify-between py-0.5 border-b border-dashed border-gray-100">
                                  <span className="flex-1">Sample Product</span>
                                  <span className="w-8 text-center">2</span>
                                  <span className="w-12 text-right">500</span>
                                  <span className="w-12 text-right">1000</span>
                                </div>
                                <div className="flex justify-between py-0.5 border-b border-dashed border-gray-100">
                                  <span className="flex-1">Another Item</span>
                                  <span className="w-8 text-center">1</span>
                                  <span className="w-12 text-right">250</span>
                                  <span className="w-12 text-right">250</span>
                                </div>
                              </div>
                            )}
                            {el.type === 'barcode' && (
                              <div className="text-center py-2">
                                <div className="font-mono text-xs tracking-tighter">|||| |||| |||| ||||</div>
                                <div className="text-xs">INV-001</div>
                              </div>
                            )}
                            {el.type === 'image' && (
                              <div className="text-center py-2">
                                <div className="w-12 h-12 bg-gray-100 rounded mx-auto flex items-center justify-center text-gray-400 text-xs">Logo</div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-center text-gray-400 py-8">
                      <Printer className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p>{lang === 'bn' ? 'টেমপ্লেট নির্বাচন করুন' : 'Select a template'}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Info Card */}
          <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-2xl p-4 border border-orange-100">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-orange-600 mt-0.5 shrink-0" />
              <div>
                <h5 className="font-bold text-orange-900 text-sm">{lang === 'bn' ? 'টেমপ্লেট সম্পর্কে তথ্য' : 'About Templates'}</h5>
                <p className="text-orange-700 text-xs mt-1">
                  {lang === 'bn' 
                    ? 'এই টেমপ্লেটগুলো সকল প্রিন্ট (ইনভয়েস, রিসিপ্ট, পারচেজ) এ ব্যবহার হবে। ডিফল্ট টেমপ্লেট সব জায়গায় প্রযোজ্য হবে। প্রতিটি টেমপ্লেটে শপ নাম, ঠিকানা, ফোন, প্রিন্ট তারিখ ও সময় অটোমেটিক যোগ হবে।'
                    : 'These templates will be used for all prints (invoices, receipts, purchases). The default template applies everywhere. Shop name, address, phone, print date & time are automatically included.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Template Editor Modal */}
      {showTemplateEditor && editingTemplate && (
        <div className="fixed inset-0 z-[200] flex items-start sm:items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white w-full max-w-6xl shadow-2xl rounded-3xl overflow-hidden my-4">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-orange-500 to-red-600 p-4 sm:p-6 flex items-center justify-between sticky top-0 z-10">
              <div>
                <h3 className="text-xl font-black text-white tracking-tight">
                  {lang === 'bn' ? 'টেমপ্লেট এডিটর' : 'Template Editor'}
                </h3>
                <p className="text-orange-100 text-sm mt-1">
                  {editingTemplate.name}
                </p>
              </div>
              <button 
                onClick={() => setShowTemplateEditor(false)}
                className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/30 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Modal Content */}
            <div className="p-4 sm:p-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left: Template Settings & Elements */}
                <div className="space-y-4">
                  {/* Template Info */}
                  <div className="bg-slate-50 rounded-2xl p-4 space-y-3">
                    <h4 className="font-bold text-slate-900 text-sm">{lang === 'bn' ? 'টেমপ্লেট সেটিংস' : 'Template Settings'}</h4>
                    <div className="space-y-2">
                      <div>
                        <label className="text-xs font-medium text-slate-600">{lang === 'bn' ? 'নাম' : 'Name'}</label>
                        <input
                          value={editingTemplate.name}
                          onChange={(e) => setEditingTemplate({ ...editingTemplate, name: e.target.value })}
                          className="w-full p-2 bg-white border border-slate-200 rounded-lg text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-medium text-slate-600">{lang === 'bn' ? 'পেপার সাইজ' : 'Paper Size'}</label>
                        <select
                          value={editingTemplate.paperSize}
                          onChange={(e) => setEditingTemplate({ ...editingTemplate, paperSize: e.target.value as any, width: e.target.value === 'thermal-58' ? 58 : e.target.value === 'thermal-80' ? 80 : e.target.value === 'a5' ? 148 : 210 })}
                          className="w-full p-2 bg-white border border-slate-200 rounded-lg text-sm"
                        >
                          <option value="thermal-58">Thermal 58mm</option>
                          <option value="thermal-80">Thermal 80mm</option>
                          <option value="a4">A4</option>
                          <option value="a5">A5</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Add Elements */}
                  <div className="bg-slate-50 rounded-2xl p-4">
                    <h4 className="font-bold text-slate-900 text-sm mb-3">{lang === 'bn' ? 'এলিমেন্ট যোগ করুন' : 'Add Element'}</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { type: 'text' as const, label: lang === 'bn' ? 'টেক্সট' : 'Text', icon: '📝' },
                        { type: 'line' as const, label: lang === 'bn' ? 'লাইন' : 'Line', icon: '➖' },
                        { type: 'spacer' as const, label: lang === 'bn' ? 'স্পেস' : 'Spacer', icon: '⬜' },
                        { type: 'table' as const, label: lang === 'bn' ? 'টেবিল' : 'Table', icon: '📊' },
                        { type: 'barcode' as const, label: lang === 'bn' ? 'বারকোড' : 'Barcode', icon: '📶' },
                        { type: 'image' as const, label: lang === 'bn' ? 'লোগো' : 'Logo', icon: '🖼️' },
                      ].map(item => (
                        <button
                          key={item.type}
                          onClick={() => addElement(item.type)}
                          className="flex items-center gap-2 p-2 bg-white border border-slate-200 rounded-lg text-xs font-medium hover:border-orange-300 hover:bg-orange-50 transition-all"
                        >
                          <span>{item.icon}</span>
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Elements List */}
                  <div className="bg-slate-50 rounded-2xl p-4">
                    <h4 className="font-bold text-slate-900 text-sm mb-3">
                      {lang === 'bn' ? 'এলিমেন্ট তালিকা' : 'Elements'} ({editingTemplate.elements?.length || 0})
                    </h4>
                    <div className="space-y-2 max-h-[300px] overflow-y-auto">
                      {editingTemplate.elements?.map((el, idx) => (
                        <div
                          key={el.id}
                          className={`p-2 rounded-lg border-2 cursor-pointer transition-all ${
                            selectedElement?.id === el.id
                              ? 'border-orange-500 bg-white'
                              : 'border-transparent bg-white hover:border-orange-200'
                          }`}
                          onClick={() => setSelectedElement(el)}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-slate-400 w-5">{idx + 1}</span>
                              <span className="text-xs font-medium capitalize">{el.type}</span>
                              {el.type === 'text' && (
                                <span className="text-xs text-slate-400 truncate max-w-[100px]">
                                  {el.content?.substring(0, 20)}...
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1">
                              <button
                                onClick={(e) => { e.stopPropagation(); moveElement(el.id, 'up'); }}
                                className="p-1 hover:bg-slate-100 rounded text-slate-400"
                                disabled={idx === 0}
                              >
                                ↑
                              </button>
                              <button
                                onClick={(e) => { e.stopPropagation(); moveElement(el.id, 'down'); }}
                                className="p-1 hover:bg-slate-100 rounded text-slate-400"
                                disabled={idx === editingTemplate.elements.length - 1}
                              >
                                ↓
                              </button>
                              <button
                                onClick={(e) => { e.stopPropagation(); deleteElement(el.id); }}
                                className="p-1 hover:bg-red-50 rounded text-red-400"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Center: Element Editor */}
                <div className="space-y-4">
                  {selectedElement ? (
                    <div className="bg-slate-50 rounded-2xl p-4 space-y-4">
                      <h4 className="font-bold text-slate-900 text-sm">
                        {lang === 'bn' ? 'এলিমেন্ট এডিট করুন' : 'Edit Element'}: <span className="capitalize">{selectedElement.type}</span>
                      </h4>
                      
                      {/* Text Content */}
                      {selectedElement.type === 'text' && (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between">
                            <label className="text-xs font-medium text-slate-600">{lang === 'bn' ? 'কন্টেন্ট' : 'Content'}</label>
                            <button
                              onClick={() => setShowVariableSelector(!showVariableSelector)}
                              className="text-xs text-orange-600 hover:text-orange-700 font-medium"
                            >
                              {lang === 'bn' ? 'ভেরিয়েবল যোগ করুন' : '+ Variable'}
                            </button>
                          </div>
                          <textarea
                            value={selectedElement.content || ''}
                            onChange={(e) => updateElement(selectedElement.id, { content: e.target.value })}
                            className="w-full p-2 bg-white border border-slate-200 rounded-lg text-sm font-mono"
                            rows={3}
                          />
                          
                          {/* Variable Selector Dropdown */}
                          {showVariableSelector && (
                            <div className="bg-white border border-slate-200 rounded-xl p-3 max-h-[250px] overflow-y-auto">
                              {Object.entries(TEMPLATE_VARIABLES).map(([category, variables]) => (
                                <div key={category} className="mb-3">
                                  <h5 className="text-xs font-bold text-slate-500 uppercase mb-1 capitalize">{category}</h5>
                                  <div className="flex flex-wrap gap-1">
                                    {variables.map((v) => (
                                      <button
                                        key={v.key}
                                        onClick={() => insertVariable(v.key)}
                                        className="px-2 py-1 bg-orange-50 text-orange-700 text-xs rounded hover:bg-orange-100 transition-all"
                                        title={v.label}
                                      >
                                        {v.key}
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Style Options */}
                      {selectedElement.type === 'text' && (
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-xs font-medium text-slate-600">{lang === 'bn' ? 'ফন্ট সাইজ' : 'Font Size'}</label>
                            <select
                              value={selectedElement.style?.fontSize || '12px'}
                              onChange={(e) => updateElement(selectedElement.id, { style: { ...selectedElement.style, fontSize: e.target.value } })}
                              className="w-full p-2 bg-white border border-slate-200 rounded-lg text-sm"
                            >
                              <option value="8px">8px</option>
                              <option value="9px">9px</option>
                              <option value="10px">10px</option>
                              <option value="11px">11px</option>
                              <option value="12px">12px</option>
                              <option value="14px">14px</option>
                              <option value="16px">16px</option>
                              <option value="18px">18px</option>
                              <option value="20px">20px</option>
                              <option value="24px">24px</option>
                            </select>
                          </div>
                          <div>
                            <label className="text-xs font-medium text-slate-600">{lang === 'bn' ? 'অ্যালাইন' : 'Align'}</label>
                            <select
                              value={selectedElement.style?.textAlign || 'left'}
                              onChange={(e) => updateElement(selectedElement.id, { style: { ...selectedElement.style, textAlign: e.target.value } })}
                              className="w-full p-2 bg-white border border-slate-200 rounded-lg text-sm"
                            >
                              <option value="left">Left</option>
                              <option value="center">Center</option>
                              <option value="right">Right</option>
                            </select>
                          </div>
                          <div>
                            <label className="text-xs font-medium text-slate-600">{lang === 'bn' ? 'ওয়েট' : 'Weight'}</label>
                            <select
                              value={selectedElement.style?.fontWeight || 'normal'}
                              onChange={(e) => updateElement(selectedElement.id, { style: { ...selectedElement.style, fontWeight: e.target.value } })}
                              className="w-full p-2 bg-white border border-slate-200 rounded-lg text-sm"
                            >
                              <option value="normal">Normal</option>
                              <option value="bold">Bold</option>
                            </select>
                          </div>
                          <div>
                            <label className="text-xs font-medium text-slate-600">{lang === 'bn' ? 'রঙ' : 'Color'}</label>
                            <input
                              type="text"
                              value={selectedElement.style?.color || '#000'}
                              onChange={(e) => updateElement(selectedElement.id, { style: { ...selectedElement.style, color: e.target.value } })}
                              className="w-full p-2 bg-white border border-slate-200 rounded-lg text-sm"
                              placeholder="#000 or gray"
                            />
                          </div>
                        </div>
                      )}

                      {/* Spacer Height */}
                      {selectedElement.type === 'spacer' && (
                        <div>
                          <label className="text-xs font-medium text-slate-600">{lang === 'bn' ? 'উচ্চতা' : 'Height'}</label>
                          <select
                            value={selectedElement.style?.height || '10px'}
                            onChange={(e) => updateElement(selectedElement.id, { style: { ...selectedElement.style, height: e.target.value } })}
                            className="w-full p-2 bg-white border border-slate-200 rounded-lg text-sm"
                          >
                            <option value="5px">5px</option>
                            <option value="10px">10px</option>
                            <option value="15px">15px</option>
                            <option value="20px">20px</option>
                            <option value="30px">30px</option>
                          </select>
                        </div>
                      )}

                      {/* Table Info */}
                      {selectedElement.type === 'table' && (
                        <div className="text-xs text-slate-500 bg-orange-50 p-3 rounded-lg">
                          <p className="font-medium mb-1">{lang === 'bn' ? 'আইটেম টেবিল' : 'Items Table'}</p>
                          <p>{lang === 'bn' ? 'এই এলিমেন্ট স্বয়ংক্রিয়ভাবে আইটেমের তালিকা প্রদর্শন করবে।' : 'This element will automatically display the items list.'}</p>
                        </div>
                      )}

                      {/* Barcode Info */}
                      {selectedElement.type === 'barcode' && (
                        <div className="text-xs text-slate-500 bg-orange-50 p-3 rounded-lg">
                          <p className="font-medium mb-1">{lang === 'bn' ? 'বারকোড' : 'Barcode'}</p>
                          <p>{lang === 'bn' ? 'ইনভয়েস নম্বর বারকোড হিসেবে প্রদর্শিত হবে।' : 'Invoice number will be displayed as barcode.'}</p>
                        </div>
                      )}

                      {/* Image Info */}
                      {selectedElement.type === 'image' && (
                        <div className="text-xs text-slate-500 bg-orange-50 p-3 rounded-lg">
                          <p className="font-medium mb-1">{lang === 'bn' ? 'শপ লোগো' : 'Shop Logo'}</p>
                          <p>{lang === 'bn' ? 'শপ সেটিংস থেকে লোগো স্বয়ংক্রিয়ভাবে প্রদর্শিত হবে।' : 'Logo from shop settings will be displayed automatically.'}</p>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="bg-slate-50 rounded-2xl p-8 text-center">
                      <div className="text-slate-300 text-4xl mb-3">📝</div>
                      <p className="text-slate-500 text-sm">{lang === 'bn' ? 'এডিট করতে এলিমেন্ট নির্বাচন করুন' : 'Select an element to edit'}</p>
                    </div>
                  )}

                  {/* Available Variables */}
                  <div className="bg-slate-50 rounded-2xl p-4">
                    <h4 className="font-bold text-slate-900 text-sm mb-3">{lang === 'bn' ? 'উপলব্ধ ভেরিয়েবলসমূহ' : 'Available Variables'}</h4>
                    <div className="space-y-3 max-h-[200px] overflow-y-auto text-xs">
                      <div>
                        <p className="font-medium text-slate-600 mb-1">{lang === 'bn' ? 'শপ তথ্য:' : 'Shop:'}</p>
                        <code className="text-orange-600">{'{{shop_name}}, {{shop_address}}, {{shop_phone}}, {{shop_email}}, {{shop_tagline}}'}</code>
                      </div>
                      <div>
                        <p className="font-medium text-slate-600 mb-1">{lang === 'bn' ? 'ইনভয়েস:' : 'Invoice:'}</p>
                        <code className="text-orange-600">{'{{invoice_number}}, {{invoice_date}}, {{invoice_time}}, {{print_date}}, {{print_time}}'}</code>
                      </div>
                      <div>
                        <p className="font-medium text-slate-600 mb-1">{lang === 'bn' ? 'কাস্টমার:' : 'Customer:'}</p>
                        <code className="text-orange-600">{'{{customer_name}}, {{customer_phone}}'}</code>
                      </div>
                      <div>
                        <p className="font-medium text-slate-600 mb-1">{lang === 'bn' ? 'টোটাল:' : 'Totals:'}</p>
                        <code className="text-orange-600">{'{{subtotal}}, {{discount}}, {{tax}}, {{total}}, {{paid}}, {{due}}, {{change}}'}</code>
                      </div>
                      <div>
                        <p className="font-medium text-slate-600 mb-1">{lang === 'bn' ? 'অন্যান্য:' : 'Other:'}</p>
                        <code className="text-orange-600">{'{{footer_text}}, {{served_by}}, {{payment_method}}, {{items_count}}, {{total_quantity}}'}</code>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: Live Preview */}
                <div className="space-y-4">
                  <div className="bg-slate-50 rounded-2xl p-4">
                    <h4 className="font-bold text-slate-900 text-sm mb-3">{lang === 'bn' ? 'লাইভ প্রিভিউ' : 'Live Preview'}</h4>
                    <div className="flex justify-center bg-slate-200 rounded-xl p-4">
                      <div 
                        className="bg-white shadow-lg overflow-hidden"
                        style={{ 
                          width: editingTemplate.paperSize === 'thermal-58' ? '58mm' : 
                                 editingTemplate.paperSize === 'thermal-80' ? '80mm' : 
                                 editingTemplate.paperSize === 'a5' ? '148mm' : '210mm',
                          maxWidth: '100%',
                          fontFamily: 'Courier New, monospace',
                          fontSize: '9px',
                          padding: '8px',
                          minHeight: '300px',
                          maxHeight: '500px',
                          overflowY: 'auto'
                        }}
                      >
                        {editingTemplate.elements?.map((el, idx) => (
                          <div key={el.id}>
                            {el.type === 'text' && (
                              <div style={{
                                ...el.style,
                                fontSize: el.style?.fontSize || '10px',
                                padding: '1px 0'
                              }}>
                                {el.content?.replace(/\{\{shop_name\}\}/g, settings?.shopName || 'My Shop')
                                  .replace(/\{\{shop_address\}\}/g, settings?.shopAddress || '123 Business St')
                                  .replace(/\{\{shop_phone\}\}/g, settings?.shopContact || '+880 1234567890')
                                  .replace(/\{\{invoice_number\}\}/g, 'INV-001')
                                  .replace(/\{\{invoice_date\}\}/g, new Date().toLocaleDateString())
                                  .replace(/\{\{invoice_time\}\}/g, new Date().toLocaleTimeString())
                                  .replace(/\{\{customer_name\}\}/g, 'John Doe')
                                  .replace(/\{\{total\}\}/g, '৳1,250.00')
                                  .replace(/\{\{subtotal\}\}/g, '৳1,300.00')
                                  .replace(/\{\{discount\}\}/g, '৳50.00')
                                  .replace(/\{\{paid\}\}/g, '৳1,300.00')
                                  .replace(/\{\{due\}\}/g, '৳0.00')
                                  .replace(/\{\{footer_text\}\}/g, 'Thank you for shopping!')
                                  .replace(/\{\{served_by\}\}/g, 'System')
                                  .replace(/\{\{print_date\}\}/g, new Date().toLocaleDateString())
                                  .replace(/\{\{print_time\}\}/g, new Date().toLocaleTimeString())
                                  .replace(/\{\{.*?\}\}/g, '---')}
                              </div>
                            )}
                            {el.type === 'line' && <div className="border-t border-dashed border-gray-300 my-1" />}
                            {el.type === 'spacer' && <div style={{ height: el.style?.height || '10px' }} />}
                            {el.type === 'table' && (
                              <div className="text-xs">
                                <div className="flex justify-between border-b border-dashed py-0.5 font-bold text-[8px]">
                                  <span>Item</span><span>Qty</span><span>Total</span>
                                </div>
                                <div className="flex justify-between py-0.5 text-[8px]">
                                  <span>Sample</span><span>2</span><span>1000</span>
                                </div>
                              </div>
                            )}
                            {el.type === 'barcode' && (
                              <div className="text-center py-1">
                                <div className="text-[8px] tracking-tighter">|||| ||||</div>
                                <div className="text-[8px]">INV-001</div>
                              </div>
                            )}
                            {el.type === 'image' && (
                              <div className="text-center py-1">
                                <div className="w-8 h-8 bg-gray-100 rounded mx-auto text-[6px] flex items-center justify-center text-gray-400">Logo</div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-100 flex items-center justify-end gap-3 bg-slate-50">
              <button
                onClick={() => setShowTemplateEditor(false)}
                className="px-6 py-2.5 text-slate-600 font-bold rounded-xl hover:bg-slate-100 transition-all"
              >
                {lang === 'bn' ? 'বাতিল' : 'Cancel'}
              </button>
              <button
                onClick={handleSaveTemplate}
                className="px-6 py-2.5 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                <Save className="w-4 h-4 inline mr-2" />
                {lang === 'bn' ? 'সংরক্ষণ করুন' : 'Save Template'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* User Modal */}
      {showUserModal && (
        <div className="fixed inset-0 z-[200] flex items-start sm:items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white w-full max-w-2xl shadow-2xl rounded-3xl overflow-hidden my-8">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 p-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-black text-white tracking-tight">
                  {editingUser ? (lang === 'bn' ? 'ইউজার সম্পাদনা' : 'Edit User') : (lang === 'bn' ? 'নতুন ইউজার' : 'Add New User')}
                </h3>
                <p className="text-slate-400 text-sm mt-1">
                  {editingUser ? (lang === 'bn' ? 'ইউজার তথ্য ও পারমিশন আপডেট করুন' : 'Update user information and permissions') : (lang === 'bn' ? 'নতুন স্টাফ অ্যাকাউন্ট তৈরি করুন' : 'Create a new staff account')}
                </p>
              </div>
              <button 
                onClick={() => setShowUserModal(false)}
                className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {/* Modal Content */}
            <div className="p-6 max-h-[70vh] overflow-y-auto">
              <div className="space-y-6">
                {/* Basic Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-2">
                      <UserCheck className="w-3 h-3" />
                      {lang === 'bn' ? 'পুরো নাম *' : 'Full Name *'}
                    </label>
                    <input 
                      value={userForm.name}
                      onChange={(e) => setUserForm(prev => ({ ...prev, name: e.target.value }))}
                      className="w-full p-3 bg-slate-50 border-2 border-slate-100 rounded-xl outline-none focus:border-emerald-500 font-medium"
                      placeholder={lang === 'bn' ? 'নাম লিখুন' : 'John Doe'}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-2">
                      <AtSign className="w-3 h-3" />
                      {lang === 'bn' ? 'ইউজারনেম *' : 'Username *'}
                    </label>
                    <input 
                      value={userForm.username}
                      onChange={(e) => setUserForm(prev => ({ ...prev, username: e.target.value }))}
                      className="w-full p-3 bg-slate-50 border-2 border-slate-100 rounded-xl outline-none focus:border-emerald-500 font-medium"
                      placeholder="johndoe"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-2">
                      <Mail className="w-3 h-3" />
                      {lang === 'bn' ? 'ইমেইল' : 'Email'}
                    </label>
                    <input 
                      type="email"
                      value={userForm.email}
                      onChange={(e) => setUserForm(prev => ({ ...prev, email: e.target.value }))}
                      className="w-full p-3 bg-slate-50 border-2 border-slate-100 rounded-xl outline-none focus:border-emerald-500 font-medium"
                      placeholder="john@example.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-2">
                      <Phone className="w-3 h-3" />
                      {lang === 'bn' ? 'ফোন' : 'Phone'}
                    </label>
                    <input 
                      value={userForm.phone}
                      onChange={(e) => setUserForm(prev => ({ ...prev, phone: e.target.value }))}
                      className="w-full p-3 bg-slate-50 border-2 border-slate-100 rounded-xl outline-none focus:border-emerald-500 font-medium"
                      placeholder="+880 1234 567890"
                    />
                  </div>
                </div>

                {!editingUser && (
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-2">
                      <Key className="w-3 h-3" />
                      {lang === 'bn' ? 'পাসওয়ার্ড' : 'Password'}
                    </label>
                    <div className="relative">
                      <input 
                        type={showPassword ? 'text' : 'password'}
                        value={userForm.password}
                        onChange={(e) => setUserForm(prev => ({ ...prev, password: e.target.value }))}
                        className="w-full p-3 bg-slate-50 border-2 border-slate-100 rounded-xl outline-none focus:border-emerald-500 font-medium pr-12"
                        placeholder={lang === 'bn' ? 'পাসওয়ার্ড লিখুন' : 'Enter password'}
                      />
                      <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>
                )}
                
                {/* Role Selection */}
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-2">
                    <Shield className="w-3 h-3" />
                    {lang === 'bn' ? 'ভূমিকা' : 'Role'}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {(['Admin', 'Manager', 'Salesman', 'Viewer'] as const).map((role) => (
                      <button
                        key={role}
                        type="button"
                        onClick={() => handleRoleChange(role)}
                        className={`p-3 rounded-xl font-bold text-sm border-2 transition-all ${
                          userForm.role === role 
                            ? `${getRoleColor(role)} border-current` 
                            : 'bg-white text-slate-500 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>
                
                {/* Permissions */}
                <div className="space-y-3">
                  <label className="text-xs font-bold uppercase text-slate-400 tracking-wider flex items-center gap-2">
                    <Shield className="w-3 h-3" />
                    {lang === 'bn' ? 'পারমিশন' : 'Permissions'}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {Object.entries(userForm.permissions).map(([key, value]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handlePermissionChange(key as keyof typeof defaultPermissions)}
                        className={`p-3 rounded-xl font-medium text-sm border-2 transition-all flex items-center gap-2 ${
                          value 
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                            : 'bg-slate-50 text-slate-500 border-slate-200'
                        }`}
                      >
                        {value ? <CheckCircle className="w-4 h-4" /> : <X className="w-4 h-4" />}
                        {key.charAt(0).toUpperCase() + key.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Modal Footer */}
            <div className="p-6 bg-slate-50 border-t flex flex-col sm:flex-row gap-3">
              <button 
                onClick={() => setShowUserModal(false)}
                className="flex-1 py-3 bg-white text-slate-600 font-bold rounded-xl border border-slate-200 hover:bg-slate-100 transition-all"
              >
                {lang === 'bn' ? 'বাতিল' : 'Cancel'}
              </button>
              <button 
                onClick={handleSaveUser}
                className="flex-1 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-bold rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                {editingUser ? (lang === 'bn' ? 'আপডেট করুন' : 'Update User') : (lang === 'bn' ? 'তৈরি করুন' : 'Create User')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {userToDelete && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md shadow-2xl rounded-3xl overflow-hidden">
            <div className="p-8 text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <UserX className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-2">{lang === 'bn' ? 'ইউজার মুছবেন?' : 'Delete User?'}</h3>
              <p className="text-slate-500">
                {lang === 'bn' ? 'আপনি কি নিশ্চিত' : 'Are you sure you want to delete'} <span className="font-bold text-slate-700">{userToDelete.name}</span>? {lang === 'bn' ? 'এটি পূর্বাবস্থায় ফেরানো যাবে না।' : 'This action cannot be undone.'}
              </p>
            </div>
            <div className="p-6 bg-slate-50 border-t flex gap-3">
              <button 
                onClick={() => setUserToDelete(null)}
                className="flex-1 py-3 bg-white text-slate-600 font-bold rounded-xl border border-slate-200 hover:bg-slate-100 transition-all"
              >
                {lang === 'bn' ? 'বাতিল' : 'Cancel'}
              </button>
              <button 
                onClick={handleDeleteUser}
                className="flex-1 py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-all"
              >
                {lang === 'bn' ? 'মুছে ফেলুন' : 'Delete User'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;
