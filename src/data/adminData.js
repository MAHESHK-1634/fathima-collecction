/**
 * Database-ready Admin & Analytics Mock Data
 * Integrates with shared customer catalog (products, categories, orders, reviews).
 */

export const ADMIN_ROLES = [
  {
    id: 'super_admin',
    name: 'Super Admin',
    permissions: ['*'],
  },
  {
    id: 'order_manager',
    name: 'Order Manager',
    permissions: ['dashboard', 'orders', 'delivery', 'returns', 'customers', 'notifications'],
  },
  {
    id: 'product_manager',
    name: 'Product Manager',
    permissions: ['dashboard', 'products', 'categories', 'inventory', 'sku', 'reviews'],
  },
  {
    id: 'finance_manager',
    name: 'Finance Manager',
    permissions: ['dashboard', 'payments', 'cod', 'shipping', 'invoices', 'reports'],
  },
];

export const DEMO_ADMIN_USER = {
  id: 'ADM-001',
  name: 'Fathima Nisha',
  email: 'admin@fathimaladis.example',
  username: 'fathima.admin',
  roleId: 'super_admin',
  roleLabel: 'Super Admin',
  avatar: '/images/prod-cream-top.jpg',
};

export const DASHBOARD_DATE_FILTERS = [
  { id: 'today', label: 'Today', factor: 0.14, comparison: 'vs yesterday' },
  { id: 'yesterday', label: 'Yesterday', factor: 0.12, comparison: 'vs prior day' },
  { id: '7d', label: 'Last 7 Days', factor: 0.38, comparison: 'vs previous 7 days' },
  { id: '30d', label: 'Last 30 Days', factor: 1, comparison: 'vs previous 30 days' },
  { id: 'this_month', label: 'This Month', factor: 0.92, comparison: 'vs last month' },
  { id: 'last_month', label: 'Last Month', factor: 0.86, comparison: 'vs prior month' },
  { id: 'custom', label: 'Custom Date Range', factor: 1.15, comparison: 'vs prior range' },
];

export const SALES_SERIES = {
  daily: [
    { label: 'Mon', revenue: 28400, orders: 8 },
    { label: 'Tue', revenue: 34200, orders: 10 },
    { label: 'Wed', revenue: 29800, orders: 9 },
    { label: 'Thu', revenue: 46500, orders: 13 },
    { label: 'Fri', revenue: 54900, orders: 16 },
    { label: 'Sat', revenue: 71200, orders: 21 },
    { label: 'Sun', revenue: 64800, orders: 18 },
  ],
  weekly: [
    { label: 'Wk 1', revenue: 184000, orders: 52 },
    { label: 'Wk 2', revenue: 229500, orders: 64 },
    { label: 'Wk 3', revenue: 268400, orders: 76 },
    { label: 'Wk 4', revenue: 329800, orders: 95 },
  ],
  monthly: [
    { label: 'Jul', revenue: 642000, orders: 182 },
    { label: 'Aug', revenue: 718000, orders: 204 },
    { label: 'Sep', revenue: 845000, orders: 241 },
    { label: 'Oct', revenue: 1120000, orders: 318 },
    { label: 'Nov', revenue: 1295000, orders: 368 },
    { label: 'Dec', revenue: 1011700, orders: 287 },
  ],
  yearly: [
    { label: '2022', revenue: 4250000, orders: 1240 },
    { label: '2023', revenue: 6180000, orders: 1790 },
    { id: '2024', label: '2024', revenue: 8490000, orders: 2410 },
    { label: '2025', revenue: 10640000, orders: 3020 },
    { label: '2026', revenue: 12480000, orders: 3560 },
  ],
};

export const ADMIN_CUSTOMERS_SAMPLE = [
  {
    id: 'CUST-1001',
    name: 'Amina Fathima',
    email: 'amina.fathima@example.com',
    mobile: '9876543210',
    city: 'Kochi, Kerala',
    ordersCount: 4,
    totalSpent: 16496,
    joinedAt: '2026-08-14',
    status: 'Active',
  },
  {
    id: 'CUST-1002',
    name: 'Priyadharshini S.',
    email: 'priya.s@example.com',
    mobile: '9840123456',
    city: 'Chennai, Tamil Nadu',
    ordersCount: 3,
    totalSpent: 11897,
    joinedAt: '2026-09-22',
    status: 'Active',
  },
  {
    id: 'CUST-1003',
    name: 'Meera Krishnan',
    email: 'meera.k@example.com',
    mobile: '9900112233',
    city: 'Bengaluru, Karnataka',
    ordersCount: 2,
    totalSpent: 9098,
    joinedAt: '2026-10-11',
    status: 'Active',
  },
  {
    id: 'CUST-1004',
    name: 'Fathima Zahra',
    email: 'zahra.f@example.com',
    mobile: '9700445566',
    city: 'Hyderabad, Telangana',
    ordersCount: 2,
    totalSpent: 6498,
    joinedAt: '2026-11-03',
    status: 'Active',
  },
];

export const ADMIN_NOTIFICATIONS_INIT = [
  {
    id: 'anotif-1',
    type: 'order',
    title: 'New Order Received (#FLC-2026-8905)',
    detail: 'Royal Plum Banarasi Silk Saree + Blush Floral Co-ord (₹6,203)',
    timestamp: '18 mins ago',
    read: false,
    to: '/admin/orders',
  },
  {
    id: 'anotif-2',
    type: 'stock',
    title: 'Low Stock Alert: Kanjivaram Heritage Zari Drape',
    detail: 'Only 5 units remaining across Free Size inventory.',
    timestamp: '1 hour ago',
    read: false,
    to: '/admin/inventory',
  },
  {
    id: 'anotif-3',
    type: 'return',
    title: 'Exchange Request Pending (#RET-2026-304)',
    detail: 'Customer requested size S exchange for Marigold Festive Set.',
    timestamp: '3 hours ago',
    read: false,
    to: '/admin/returns',
  },
  {
    id: 'anotif-4',
    type: 'review',
    title: 'New 5-Star Customer Review Posted',
    detail: 'Aishwarya Nair reviewed Royal Plum Banarasi Silk Saree.',
    timestamp: 'Yesterday',
    read: true,
    to: '/admin/reviews',
  },
];

export const ADMIN_ACTIVITY_LOGS_INIT = [
  {
    id: 'LOG-501',
    adminName: 'Fathima Nisha',
    action: 'Updated order tracking to Shipped',
    module: 'Orders',
    record: '#FLC-2026-8905',
    timestamp: '2026-12-15 14:20',
  },
  {
    id: 'LOG-502',
    adminName: 'Fathima Nisha',
    action: 'Approved size exchange request',
    module: 'Returns',
    record: '#RET-2026-304',
    timestamp: '2026-12-15 11:05',
  },
  {
    id: 'LOG-503',
    adminName: 'Fathima Nisha',
    action: 'Adjusted variant stock (+6 units)',
    module: 'Inventory',
    record: 'FLC-FW-101 (M / Marigold)',
    timestamp: '2026-12-14 18:40',
  },
  {
    id: 'LOG-504',
    adminName: 'Fathima Nisha',
    action: 'Published festive banner slide',
    module: 'Homepage Content',
    record: 'Festive Collection 2026',
    timestamp: '2026-12-14 10:15',
  },
];
