export const kpis = [
  { title: "Total Operating Budget", value: "$258.3M", change: "+2.4%", trend: "up", description: "FY2026 approved budget" },
  { title: "Total Expenditures", value: "$142.1M", change: "55% of budget", trend: "neutral", description: "Year-to-date actuals" },
  { title: "Pending Approvals", value: "24", change: "8 urgent", trend: "down", description: "Requisitions and POs" },
  { title: "Active Contracts", value: "112", change: "12 expiring soon", trend: "up", description: "Vendor agreements" },
];

export const budgetForecast = [
  { month: "Jan", budget: 21.5, actual: 20.2, forecast: 21.5 },
  { month: "Feb", budget: 21.5, actual: 22.1, forecast: 21.5 },
  { month: "Mar", budget: 21.5, actual: 19.8, forecast: 21.5 },
  { month: "Apr", budget: 21.5, actual: 21.0, forecast: 21.5 },
  { month: "May", budget: 21.5, actual: 21.2, forecast: 22.0 },
  { month: "Jun", budget: 21.5, actual: 21.8, forecast: 21.8 },
  { month: "Jul", budget: 22.0, actual: null, forecast: 22.5 },
  { month: "Aug", budget: 22.0, actual: null, forecast: 22.2 },
];

export const departments = [
  { id: "DEPT-001", name: "Finance & Accounting", budget: 12500000, actual: 6200000, variance: 6300000, status: "On Track" },
  { id: "DEPT-002", name: "Procurement", budget: 8400000, actual: 4100000, variance: 4300000, status: "On Track" },
  { id: "DEPT-003", name: "Information Technology", budget: 45000000, actual: 28500000, variance: 16500000, status: "Warning" },
  { id: "DEPT-004", name: "Operations", budget: 92000000, actual: 51200000, variance: 40800000, status: "On Track" },
  { id: "DEPT-005", name: "Facilities", budget: 35000000, actual: 22100000, variance: 12900000, status: "On Track" },
  { id: "DEPT-006", name: "Human Resources", budget: 15000000, actual: 7500000, variance: 7500000, status: "On Track" },
  { id: "DEPT-007", name: "Marketing", budget: 12000000, actual: 8200000, variance: 3800000, status: "Warning" },
];

export const requisitions = [
  { id: "REQ-2026-001", requester: "Sarah Johnson", department: "IT", amount: 12500, date: "2026-03-28", status: "Pending", priority: "High" },
  { id: "REQ-2026-002", requester: "Michael Chen", department: "Operations", amount: 4500, date: "2026-03-29", status: "Approved", priority: "Medium" },
  { id: "REQ-2026-003", requester: "Elena Rodriguez", department: "Finance", amount: 850, date: "2026-03-30", status: "Rejected", priority: "Low" },
  { id: "REQ-2026-004", requester: "David Smith", department: "Facilities", amount: 28000, date: "2026-04-01", status: "Pending", priority: "Critical" },
  { id: "REQ-2026-005", requester: "James Wilson", department: "IT", amount: 3200, date: "2026-04-02", status: "Approved", priority: "Medium" },
  { id: "REQ-2026-006", requester: "Linda Garcia", department: "Marketing", amount: 15000, date: "2026-04-03", status: "Pending", priority: "High" },
];

export const purchaseOrders = [
  { id: "PO-2026-001", vendor: "Dell Technologies", amount: 45000, date: "2026-03-15", status: "Open", department: "IT" },
  { id: "PO-2026-002", vendor: "Office Depot", amount: 1200, date: "2026-03-18", status: "Closed", department: "Finance" },
  { id: "PO-2026-003", vendor: "Grainger", amount: 8500, date: "2026-03-22", status: "Open", department: "Facilities" },
  { id: "PO-2026-004", vendor: "CDW", amount: 12500, date: "2026-03-25", status: "Open", department: "IT" },
  { id: "PO-2026-005", vendor: "Staples", amount: 950, date: "2026-03-28", status: "Closed", department: "Operations" },
];

export const accountsPayable = [
  { id: "INV-8821", vendor: "Amazon Web Services", amount: 15420.50, dueDate: "2026-04-15", status: "Unpaid" },
  { id: "INV-8822", vendor: "Verizon Business", amount: 2100.00, dueDate: "2026-04-10", status: "Pending Approval" },
  { id: "INV-8823", vendor: "Iron Mountain", amount: 450.75, dueDate: "2026-04-05", status: "Overdue" },
  { id: "INV-8824", vendor: "Oracle", amount: 45000.00, dueDate: "2026-04-20", status: "Unpaid" },
  { id: "INV-8825", vendor: "Salesforce", amount: 12500.00, dueDate: "2026-04-25", status: "Unpaid" },
];

export const contracts = [
  { id: "CON-2024-012", vendor: "Microsoft", type: "Software License", value: 450000, expiry: "2026-12-31", status: "Active" },
  { id: "CON-2025-005", vendor: "Waste Management", type: "Service", value: 120000, expiry: "2026-05-15", status: "Expiring Soon" },
  { id: "CON-2023-088", vendor: "Cisco Systems", type: "Hardware Maintenance", value: 85000, expiry: "2026-04-30", status: "Expiring Soon" },
  { id: "CON-2026-001", vendor: "Zoom Video", type: "SaaS", value: 45000, expiry: "2027-01-15", status: "Active" },
  { id: "CON-2026-002", vendor: "Slack Technologies", type: "SaaS", value: 32000, expiry: "2027-02-01", status: "Active" },
];

export const inventoryItems = [
  { id: "SKU-1001", name: "Laptop - Latitude 5420", category: "Hardware", stock: 12, minStock: 5, unitPrice: 1150 },
  { id: "SKU-2005", name: "Office Chair - Ergonomic", category: "Furniture", stock: 4, minStock: 10, unitPrice: 350 },
  { id: "SKU-3012", name: "Copy Paper - Case", category: "Supplies", stock: 45, minStock: 20, unitPrice: 45 },
  { id: "SKU-4001", name: "Monitor - 27 inch 4K", category: "Hardware", stock: 8, minStock: 5, unitPrice: 450 },
  { id: "SKU-5002", name: "Keyboard - Mechanical", category: "Hardware", stock: 25, minStock: 10, unitPrice: 120 },
  { id: "SKU-6003", name: "Mouse - Wireless", category: "Hardware", stock: 30, minStock: 15, unitPrice: 65 },
];

export const fixedAssets = [
  { id: "AST-001", name: "HQ Building", category: "Real Estate", purchaseDate: "2015-06-01", cost: 12500000, currentVal: 15200000 },
  { id: "AST-045", name: "Delivery Van #4", category: "Vehicles", purchaseDate: "2023-11-15", cost: 45000, currentVal: 32000 },
  { id: "AST-088", name: "Server Rack A1", category: "IT Equipment", purchaseDate: "2024-02-10", cost: 85000, currentVal: 65000 },
];

export const capitalProjects = [
  { id: "PRJ-001", name: "Data Center Modernization", budget: 2500000, spent: 1850000, progress: 74, status: "Active" },
  { id: "PRJ-002", name: "Warehouse Expansion", budget: 4200000, spent: 450000, progress: 12, status: "Active" },
  { id: "PRJ-003", name: "ERP Implementation", budget: 8500000, spent: 6200000, progress: 85, status: "Active" },
  { id: "PRJ-004", name: "New Branch Office - West", budget: 1200000, spent: 150000, progress: 10, status: "Planning" },
];

export const approvalQueue = [
  { id: "APP-001", type: "Requisition", requester: "Sarah Johnson", amount: 12500, date: "2026-04-02", priority: "High" },
  { id: "APP-002", type: "Invoice", requester: "Accounts Payable", amount: 2100, date: "2026-04-03", priority: "Medium" },
  { id: "APP-003", type: "Contract", requester: "Legal Dept", amount: 85000, date: "2026-04-03", priority: "Critical" },
  { id: "APP-004", type: "Expense", requester: "John Doe", amount: 450, date: "2026-04-03", priority: "Low" },
];

export const integrations = [
  { id: "INT-001", name: "ADP Workforce Now", category: "HR / Payroll", status: "Connected", lastSync: "2026-04-03 08:00" },
  { id: "INT-002", name: "SAP Concur", category: "Expense Management", status: "Connected", lastSync: "2026-04-03 09:15" },
  { id: "INT-003", name: "MentorAPM", category: "Asset Performance", status: "Connected", lastSync: "2026-04-02 23:45" },
  { id: "INT-004", name: "Microsoft Entra ID", category: "SSO / Identity", status: "Connected", lastSync: "Real-time" },
  { id: "INT-005", name: "Salesforce CRM", category: "Sales", status: "Disconnected", lastSync: "2026-03-30 14:20" },
  { id: "INT-006", name: "Stripe Payments", category: "Finance", status: "Connected", lastSync: "2026-04-03 11:30" },
  { id: "INT-007", name: "HubSpot CRM", category: "Sales", status: "Connected", lastSync: "2026-04-03 12:45" },
  { id: "INT-008", name: "QuickBooks Online", category: "Finance", status: "Connected", lastSync: "2026-04-03 13:20" },
  { id: "INT-009", name: "Workday", category: "HR / Payroll", status: "Connected", lastSync: "2026-04-03 14:10" },
];

export const auditLog = [
  { id: "LOG-001", user: "Admin User", action: "Approved PO-2026-005", timestamp: "2026-04-03 10:45:12", ip: "192.168.1.45" },
  { id: "LOG-002", user: "Sarah Johnson", action: "Created REQ-2026-012", timestamp: "2026-04-03 10:30:05", ip: "192.168.1.112" },
  { id: "LOG-003", user: "System", action: "Automated Backup Completed", timestamp: "2026-04-03 00:00:01", ip: "Internal" },
  { id: "LOG-004", user: "Michael Chen", action: "Updated Inventory SKU-1001", timestamp: "2026-04-03 11:15:30", ip: "192.168.1.88" },
  { id: "LOG-005", user: "Admin User", action: "Added New User: USR-004", timestamp: "2026-04-03 12:00:00", ip: "192.168.1.45" },
  { id: "LOG-006", user: "Sarah Johnson", action: "Modified Budget: DEPT-003", timestamp: "2026-04-03 13:15:00", ip: "192.168.1.112" },
];

export const ledgerEntries = [
  { id: "GL-2026-001", account: "Accounts Receivable", type: "Debit", amount: 45000, date: "2026-04-01", description: "Service Revenue - Client A" },
  { id: "GL-2026-002", account: "Cash at Bank", type: "Credit", amount: 12000, date: "2026-04-01", description: "Vendor Payment - Dell" },
  { id: "GL-2026-003", account: "Office Supplies", type: "Debit", amount: 850, date: "2026-04-02", description: "Stationery Purchase" },
  { id: "GL-2026-004", account: "Payroll Clearing", type: "Credit", amount: 125000, date: "2026-04-02", description: "Monthly Salary Disbursement" },
  { id: "GL-2026-005", account: "Prepaid Expenses", type: "Debit", amount: 5000, date: "2026-04-03", description: "Insurance Renewal" },
  { id: "GL-2026-006", account: "Inventory Asset", type: "Debit", amount: 15000, date: "2026-04-03", description: "Stock Replenishment" },
  { id: "GL-2026-007", account: "Sales Revenue", type: "Credit", amount: 32000, date: "2026-04-03", description: "Product Sales - Region North" },
  { id: "GL-2026-008", account: "Utilities Expense", type: "Debit", amount: 2400, date: "2026-04-03", description: "Electricity Bill - HQ" },
  { id: "GL-2026-009", account: "Rent Expense", type: "Debit", amount: 8500, date: "2026-04-03", description: "Office Rent - April" },
  { id: "GL-2026-010", account: "Consulting Fees", type: "Debit", amount: 12000, date: "2026-04-03", description: "IT Strategy Consulting" },
];

export const stockMovements = [
  { id: "MOV-001", item: "Laptop - Latitude 5420", type: "Inbound", quantity: 20, date: "2026-03-25", warehouse: "Main WH" },
  { id: "MOV-002", item: "Ergonomic Chair", type: "Outbound", quantity: 5, date: "2026-03-28", warehouse: "East Wing" },
  { id: "MOV-003", item: "Copy Paper", type: "Transfer", quantity: 10, date: "2026-04-01", warehouse: "Main -> West" },
  { id: "MOV-004", item: "Monitor - 27 inch 4K", type: "Inbound", quantity: 15, date: "2026-04-02", warehouse: "Main WH" },
];

export const projectMilestones = [
  { id: "M-001", project: "PRJ-001", name: "Phase 1: Infrastructure Setup", dueDate: "2026-05-15", status: "Completed", progress: 100 },
  { id: "M-002", project: "PRJ-001", name: "Phase 2: Server Migration", dueDate: "2026-07-20", status: "In Progress", progress: 45 },
  { id: "M-003", project: "PRJ-002", name: "Site Clearance", dueDate: "2026-04-10", status: "In Progress", progress: 85 },
  { id: "M-004", project: "PRJ-003", name: "System Configuration", dueDate: "2026-04-30", status: "In Progress", progress: 60 },
];

export const reportTemplates = [
  { id: "REP-001", name: "Quarterly Financial Summary", category: "Finance", lastGenerated: "2026-03-31", format: "PDF" },
  { id: "REP-002", name: "Inventory Valuation Report", category: "Inventory", lastGenerated: "2026-04-01", format: "Excel" },
  { id: "REP-003", name: "Project ROI Analysis", category: "Capital Projects", lastGenerated: "2026-03-15", format: "PDF" },
  { id: "REP-004", name: "Vendor Performance Audit", category: "Procurement", lastGenerated: "2026-04-02", format: "PDF" },
  { id: "REP-005", name: "Tax Compliance Report", category: "Finance", lastGenerated: "2026-03-15", format: "PDF" },
  { id: "REP-006", name: "Asset Depreciation Schedule", category: "Finance", lastGenerated: "2026-01-01", format: "Excel" },
];

export const users = [
  { id: "USR-001", name: "Admin User", email: "admin@enterprise.com", role: "Super Admin", status: "Active" },
  { id: "USR-002", name: "Sarah Johnson", email: "s.johnson@enterprise.com", role: "Finance Manager", status: "Active" },
  { id: "USR-003", name: "Michael Chen", email: "m.chen@enterprise.com", role: "Procurement Officer", status: "Active" },
  { id: "USR-004", name: "Elena Rodriguez", email: "e.rodriguez@enterprise.com", role: "Accountant", status: "Active" },
  { id: "USR-005", name: "David Smith", email: "d.smith@enterprise.com", role: "Facilities Manager", status: "Active" },
  { id: "USR-006", name: "Linda Garcia", email: "l.garcia@enterprise.com", role: "Marketing Lead", status: "Inactive" },
];

