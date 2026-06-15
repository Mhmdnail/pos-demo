// ── Demo session ──────────────────────────────────────────────
const DEMO_USER = { name: 'Administrator', role: 'owner', initials: 'AD' };

// ── Build App Shell ───────────────────────────────────────────
function buildShell(pageTitle, activeNav) {
  const menu = [
    { href: 'kasir.html',          icon: 'ti-layout-grid',    label: 'Kasir'          },
    { href: 'orders.html',         icon: 'ti-receipt',        label: 'Riwayat Order'  },
    { href: 'shifts.html',         icon: 'ti-clock',          label: 'Shift'          },
    { href: 'products.html',       icon: 'ti-box',            label: 'Produk'         },
    { href: 'materials.html',      icon: 'ti-leaf',           label: 'Bahan Baku'     },
    { href: 'discounts.html',      icon: 'ti-tag',            label: 'Diskon'         },
    { href: 'reports.html',        icon: 'ti-chart-bar',      label: 'Laporan'        },
    { href: 'kas-kecil.html',      icon: 'ti-currency-dollar',label: 'Kas Kecil'      },
    { href: 'suppliers.html',      icon: 'ti-building-store', label: 'Supplier'       },
    { href: 'purchase-orders.html',icon: 'ti-truck-delivery', label: 'Purchase Order' },
    { href: 'categories.html',     icon: 'ti-category',       label: 'Kategori'       },
    { href: 'outlets.html',        icon: 'ti-map-pin',        label: 'Outlet'         },
  ];

  const navItems = menu.map(m => `
    <a href="${m.href}" class="nav-item${activeNav === m.href ? ' active' : ''}">
      <i class="ti ${m.icon}"></i>
      <span class="nav-tooltip">${m.label}</span>
    </a>`).join('');

  document.body.innerHTML = `
    <div class="demo-banner">Mode Demo &nbsp;·&nbsp; Login sebagai <span>${DEMO_USER.name}</span> (${DEMO_USER.role})</div>
    <div class="sidebar-backdrop" id="sidebar-backdrop"></div>
    <div class="app-shell">
      <aside class="sidebar" id="app-sidebar">
        <a href="kasir.html" class="sidebar-logo">
          <i class="ti ti-leaf"></i>
        </a>
        <nav class="sidebar-nav">
          ${navItems}
          <div class="nav-sep"></div>
          <a href="users.html" class="nav-item${activeNav === 'users.html' ? ' active' : ''}">
            <i class="ti ti-users"></i>
            <span class="nav-tooltip">User</span>
          </a>
        </nav>
        <div class="sidebar-bottom">
          <a href="index.html" class="nav-item" title="Logout">
            <i class="ti ti-logout"></i>
            <span class="nav-tooltip">Logout</span>
          </a>
        </div>
      </aside>
      <div class="app-main">
        <header class="topbar">
          <button class="topbar-hamburger" id="sidebar-toggle" onclick="toggleSidebar()">
            <i class="ti ti-menu-2"></i>
          </button>
          <span class="topbar-title">${pageTitle}</span>
          <div class="topbar-right">
            <div class="shift-chip">
              <i class="ti ti-circle-check"></i>
              Shift aktif
            </div>
            <div class="topbar-divider"></div>
            <div class="topbar-avatar">
              <div class="avatar">${DEMO_USER.initials}</div>
              <span class="avatar-name">${DEMO_USER.name}</span>
              <i class="ti ti-chevron-down" style="font-size:13px;color:var(--txt3);"></i>
            </div>
          </div>
        </header>
        <main class="app-content" id="page-content"></main>
      </div>
    </div>`;
}

// ── Modal helpers ─────────────────────────────────────────────
function openModal(id) { document.getElementById(id).style.display = 'flex'; }
function closeModal(id) { document.getElementById(id).style.display = 'none'; }

// Clicking overlay backdrop closes modal
document.addEventListener('click', e => {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.style.display = 'none';
  }
});

// ── Sidebar toggle (mobile) ────────────────────────────────────
function toggleSidebar() {
  const sidebar   = document.getElementById('app-sidebar');
  const backdrop  = document.getElementById('sidebar-backdrop');
  if (!sidebar) return;
  const isOpen = sidebar.classList.contains('open');
  if (isOpen) {
    sidebar.classList.remove('open');
    backdrop.classList.remove('show');
  } else {
    sidebar.classList.add('open');
    backdrop.classList.add('show');
  }
}
// Close sidebar when backdrop clicked
document.addEventListener('click', e => {
  if (e.target.id === 'sidebar-backdrop') {
    const sidebar  = document.getElementById('app-sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    if (sidebar)  sidebar.classList.remove('open');
    if (backdrop) backdrop.classList.remove('show');
  }
});

// ── Format helpers ────────────────────────────────────────────
function formatRp(val) {
  return 'Rp ' + Number(val || 0).toLocaleString('id-ID');
}
function formatDate(str) {
  if (!str) return '-';
  const d = new Date(str);
  return d.toLocaleDateString('id-ID', { day:'2-digit', month:'short', year:'numeric' });
}
function formatDateTime(str) {
  if (!str) return '-';
  const d = new Date(str);
  return d.toLocaleDateString('id-ID', { day:'2-digit', month:'short', year:'numeric' }) + ' ' +
         d.toLocaleTimeString('id-ID', { hour:'2-digit', minute:'2-digit' });
}

// ── Dummy data ────────────────────────────────────────────────
const DUMMY = {
  categories: [
    { id: 1, name: 'Kopi', code: 'KOP', outlet_name: 'Cabang Dago', outlet_code: 'DGO', sort_order: 1, active: 1 },
    { id: 2, name: 'Non-Kopi', code: 'NON', outlet_name: 'Cabang Dago', outlet_code: 'DGO', sort_order: 2, active: 1 },
    { id: 3, name: 'Makanan', code: 'MAK', outlet_name: 'Cabang Dago', outlet_code: 'DGO', sort_order: 3, active: 1 },
    { id: 4, name: 'Minuman Segar', code: 'SGR', outlet_name: 'Cabang Buah Batu', outlet_code: 'BBT', sort_order: 1, active: 1 },
    { id: 5, name: 'Snack', code: 'SNK', outlet_name: 'Cabang Buah Batu', outlet_code: 'BBT', sort_order: 2, active: 0 },
  ],
  products: [
    { id:1, code:'KOP-001', name:'Americano',        category_name:'Kopi',     base_price:25000, active:1, has_bom:1, is_bundle:0 },
    { id:2, code:'KOP-002', name:'Cappuccino',        category_name:'Kopi',     base_price:32000, active:1, has_bom:1, is_bundle:0 },
    { id:3, code:'KOP-003', name:'Latte',             category_name:'Kopi',     base_price:32000, active:1, has_bom:1, is_bundle:0 },
    { id:4, code:'KOP-004', name:'Flat White',        category_name:'Kopi',     base_price:35000, active:1, has_bom:1, is_bundle:0 },
    { id:5, code:'KOP-005', name:'Cold Brew',         category_name:'Kopi',     base_price:38000, active:1, has_bom:1, is_bundle:0 },
    { id:6, code:'NON-001', name:'Matcha Latte',      category_name:'Non-Kopi', base_price:35000, active:1, has_bom:1, is_bundle:0 },
    { id:7, code:'NON-002', name:'Teh Tarik',         category_name:'Non-Kopi', base_price:20000, active:1, has_bom:0, is_bundle:0 },
    { id:8, code:'NON-003', name:'Chocolate Latte',   category_name:'Non-Kopi', base_price:32000, active:1, has_bom:1, is_bundle:0 },
    { id:9, code:'MAK-001', name:'Croissant',         category_name:'Makanan',  base_price:28000, active:1, has_bom:0, is_bundle:0 },
    { id:10,code:'MAK-002', name:'Club Sandwich',     category_name:'Makanan',  base_price:45000, active:1, has_bom:0, is_bundle:0 },
    { id:11,code:'MAK-003', name:'Avocado Toast',     category_name:'Makanan',  base_price:42000, active:1, has_bom:0, is_bundle:0 },
    { id:12,code:'KOP-006', name:'Espresso',          category_name:'Kopi',     base_price:20000, active:0, has_bom:1, is_bundle:0 },
  ],
  materials: [
    { id:1, code:'BHN-001', name:'Biji Kopi Arabika',  unit:'gram', stock_qty:4500, min_stock:1000, cost_per_unit:180  },
    { id:2, code:'BHN-002', name:'Biji Kopi Robusta',  unit:'gram', stock_qty:800,  min_stock:1000, cost_per_unit:120  },
    { id:3, code:'BHN-003', name:'Susu Full Cream',    unit:'ml',   stock_qty:12000,min_stock:2000, cost_per_unit:15   },
    { id:4, code:'BHN-004', name:'Matcha Powder',      unit:'gram', stock_qty:350,  min_stock:200,  cost_per_unit:250  },
    { id:5, code:'BHN-005', name:'Cokelat Bubuk',      unit:'gram', stock_qty:1200, min_stock:500,  cost_per_unit:90   },
    { id:6, code:'BHN-006', name:'Gula Pasir',         unit:'gram', stock_qty:5000, min_stock:1000, cost_per_unit:12   },
    { id:7, code:'BHN-007', name:'Cup 16oz',           unit:'pcs',  stock_qty:150,  min_stock:200,  cost_per_unit:800  },
    { id:8, code:'BHN-008', name:'Sedotan Paper',      unit:'pcs',  stock_qty:600,  min_stock:300,  cost_per_unit:150  },
  ],
  orders: [
    { id:1,  order_number:'ORD-2025001', cashier_name:'Budi Santoso',   order_type:'dine_in',  grand_total:97000,  discount_total:0,     payment_status:'paid',   status:'completed', created_at:'2025-06-11T08:15:00', items:[{name_snapshot:'Cappuccino',qty:2,unit_price:32000,subtotal:64000},{name_snapshot:'Croissant',qty:1,unit_price:28000,subtotal:28000}] },
    { id:2,  order_number:'ORD-2025002', cashier_name:'Sari Dewi',      order_type:'takeaway', grand_total:70000,  discount_total:5000,  payment_status:'paid',   status:'completed', created_at:'2025-06-11T08:42:00', items:[{name_snapshot:'Latte',qty:1,unit_price:32000,subtotal:32000},{name_snapshot:'Matcha Latte',qty:1,unit_price:35000,subtotal:35000}] },
    { id:3,  order_number:'ORD-2025003', cashier_name:'Budi Santoso',   order_type:'dine_in',  grand_total:45000,  discount_total:0,     payment_status:'paid',   status:'completed', created_at:'2025-06-11T09:10:00', items:[{name_snapshot:'Club Sandwich',qty:1,unit_price:45000,subtotal:45000}] },
    { id:4,  order_number:'ORD-2025004', cashier_name:'Andi Pratama',   order_type:'takeaway', grand_total:58000,  discount_total:0,     payment_status:'paid',   status:'completed', created_at:'2025-06-11T09:55:00', items:[{name_snapshot:'Cold Brew',qty:1,unit_price:38000,subtotal:38000},{name_snapshot:'Croissant',qty:1,unit_price:28000,subtotal:28000}] },
    { id:5,  order_number:'ORD-2025005', cashier_name:'Sari Dewi',      order_type:'dine_in',  grand_total:110000, discount_total:10000, payment_status:'paid',   status:'completed', created_at:'2025-06-11T10:20:00', items:[{name_snapshot:'Flat White',qty:2,unit_price:35000,subtotal:70000},{name_snapshot:'Avocado Toast',qty:1,unit_price:42000,subtotal:42000}] },
    { id:6,  order_number:'ORD-2025006', cashier_name:'Budi Santoso',   order_type:'dine_in',  grand_total:64000,  discount_total:0,     payment_status:'unpaid', status:'pending',   created_at:'2025-06-11T10:45:00', items:[{name_snapshot:'Cappuccino',qty:2,unit_price:32000,subtotal:64000}] },
    { id:7,  order_number:'ORD-2025007', cashier_name:'Andi Pratama',   order_type:'takeaway', grand_total:35000,  discount_total:0,     payment_status:'paid',   status:'completed', created_at:'2025-06-11T11:05:00', items:[{name_snapshot:'Matcha Latte',qty:1,unit_price:35000,subtotal:35000}] },
    { id:8,  order_number:'ORD-2025008', cashier_name:'Sari Dewi',      order_type:'dine_in',  grand_total:84000,  discount_total:0,     payment_status:'paid',   status:'completed', created_at:'2025-06-11T11:30:00', items:[{name_snapshot:'Americano',qty:2,unit_price:25000,subtotal:50000},{name_snapshot:'Croissant',qty:1,unit_price:28000,subtotal:28000}] },
  ],
  shifts: [
    { id:1, code:'SHF-20250610-01', cashier_name:'Budi Santoso', opened_at:'2025-06-10T07:00:00', closed_at:'2025-06-10T15:00:00', opening_cash:500000, closing_cash:2340000, total_orders:32, total_revenue:2150000, total_cash:1800000, total_qris:350000, difference:0,      status:'closed' },
    { id:2, code:'SHF-20250610-02', cashier_name:'Sari Dewi',    opened_at:'2025-06-10T15:00:00', closed_at:'2025-06-10T22:00:00', opening_cash:300000, closing_cash:1980000, total_orders:28, total_revenue:1720000, total_cash:1420000, total_qris:300000, difference:0,      status:'closed' },
    { id:3, code:'SHF-20250611-01', cashier_name:'Budi Santoso', opened_at:'2025-06-11T07:00:00', closed_at:null,                  opening_cash:500000, closing_cash:null,    total_orders:8,  total_revenue:563000,  total_cash:430000,  total_qris:133000, difference:null,   status:'open'   },
  ],
  users: [
    { id:1, code:'USR-001', name:'Administrator',  username:'admin',    role_name:'owner',     last_login_at:'2025-06-11T07:00:00', active:1 },
    { id:2, code:'USR-002', name:'Budi Santoso',   username:'budi',     role_name:'cashier',   last_login_at:'2025-06-11T07:02:00', active:1 },
    { id:3, code:'USR-003', name:'Sari Dewi',      username:'sari',     role_name:'cashier',   last_login_at:'2025-06-10T14:58:00', active:1 },
    { id:4, code:'USR-004', name:'Andi Pratama',   username:'andi',     role_name:'cashier',   last_login_at:'2025-06-09T07:12:00', active:1 },
    { id:5, code:'USR-005', name:'Rini Kusuma',    username:'rini',     role_name:'manager',   last_login_at:'2025-06-08T09:00:00', active:1 },
    { id:6, code:'USR-006', name:'Dodi Hermawan',  username:'dodi',     role_name:'inventory', last_login_at:null,                   active:0 },
  ],
  discounts: [
    { id:1, code_internal:'DSC-001', name:'Happy Hour Pagi',  type:'percentage', value:10, code:null,        is_stackable:0, priority:1, valid_from:'2025-01-01', valid_until:null,         active:1 },
    { id:2, code_internal:'DSC-002', name:'Voucher Hemat 5K', type:'nominal',    value:5000, code:'HEMAT5',  is_stackable:1, priority:2, valid_from:null,         valid_until:'2025-12-31', active:1 },
    { id:3, code_internal:'DSC-003', name:'Member Discount',  type:'percentage', value:15,  code:'MEMBER15', is_stackable:0, priority:1, valid_from:null,         valid_until:null,         active:1 },
    { id:4, code_internal:'DSC-004', name:'Grand Opening',    type:'nominal',    value:10000,code:'OPENING', is_stackable:0, priority:3, valid_from:'2025-01-01', valid_until:'2025-03-31', active:0 },
  ],
  kasKecil: [
    { id:1, type:'in',  category:'Modal Awal',      description:'Modal kas harian',    amount:500000, balance_after:500000, reference_no:null,      created_at:'2025-06-11T07:00:00' },
    { id:2, type:'out', category:'Bahan Habis',      description:'Beli susu segar',     amount:85000,  balance_after:415000, reference_no:'BLI-001', created_at:'2025-06-11T08:30:00' },
    { id:3, type:'out', category:'Operasional',      description:'Bayar parkir',        amount:10000,  balance_after:405000, reference_no:null,      created_at:'2025-06-11T09:00:00' },
    { id:4, type:'out', category:'Perlengkapan',     description:'Beli tissue & sabun', amount:35000,  balance_after:370000, reference_no:'BLI-002', created_at:'2025-06-11T10:15:00' },
    { id:5, type:'in',  category:'Pengisian Tambahan',description:'Top-up kas',         amount:200000, balance_after:570000, reference_no:null,      created_at:'2025-06-11T11:00:00' },
  ],
  suppliers: [
    { id:1, code:'SUP-001', name:'CV Sumber Bahan Segar', contact_name:'Pak Hendra',  phone:'0812-3456-7890', email:'hendra@sumberbahan.com', bank_name:'BCA',     bank_account:'1234567890', active:1 },
    { id:2, code:'SUP-002', name:'PT Kopi Nusantara',     contact_name:'Bu Rossa',    phone:'0821-9876-5432', email:'rossa@kopinus.id',       bank_name:'Mandiri', bank_account:'0987654321', active:1 },
    { id:3, code:'SUP-003', name:'UD Dairy Fresh',        contact_name:'Pak Soleh',   phone:'0856-1111-2222', email:null,                     bank_name:'BRI',     bank_account:'1111222233', active:1 },
    { id:4, code:'SUP-004', name:'Toko Kemasan Murah',    contact_name:'Bu Lia',      phone:'0877-3333-4444', email:null,                     bank_name:null,      bank_account:null,         active:0 },
  ],
  purchaseOrders: [
    { id:1, po_number:'PO-2025001', supplier_name:'PT Kopi Nusantara',     order_date:'2025-06-08', total_amount:450000,  status:'received',  created_by_name:'Rini Kusuma',  items:[{name:'Biji Kopi Arabika',qty:2500,unit:'gram',unit_price:180,total:450000}] },
    { id:2, po_number:'PO-2025002', supplier_name:'UD Dairy Fresh',        order_date:'2025-06-09', total_amount:225000,  status:'ordered',   created_by_name:'Rini Kusuma',  items:[{name:'Susu Full Cream',qty:15000,unit:'ml',unit_price:15,total:225000}] },
    { id:3, po_number:'PO-2025003', supplier_name:'CV Sumber Bahan Segar', order_date:'2025-06-10', total_amount:87500,   status:'draft',     created_by_name:'Administrator',items:[{name:'Matcha Powder',qty:350,unit:'gram',unit_price:250,total:87500}] },
    { id:4, po_number:'PO-2025004', supplier_name:'PT Kopi Nusantara',     order_date:'2025-06-05', total_amount:540000,  status:'received',  created_by_name:'Rini Kusuma',  items:[{name:'Biji Kopi Arabika',qty:3000,unit:'gram',unit_price:180,total:540000}] },
    { id:5, po_number:'PO-2025005', supplier_name:'Toko Kemasan Murah',    order_date:'2025-06-01', total_amount:120000,  status:'cancelled', created_by_name:'Administrator',items:[{name:'Cup 16oz',qty:150,unit:'pcs',unit_price:800,total:120000}] },
  ],
  outlets: [
    { id:1, code:'DGO', name:'Cabang Dago',      address:'Jl. Ir. H. Djuanda No. 42, Dago, Bandung',  phone:'022-2500123', email:'dago@poscoffee.id',     active:1 },
    { id:2, code:'BBT', name:'Cabang Buah Batu', address:'Jl. Buah Batu No. 18, Bandung',              phone:'022-7300456', email:'buahbatu@poscoffee.id', active:1 },
    { id:3, code:'CIW', name:'Cabang Ciwalk',    address:'Jl. Cihampelas Walk Lantai 2, Bandung',      phone:null,          email:null,                    active:0 },
  ],
};
