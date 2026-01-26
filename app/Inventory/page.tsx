"use client"
import { useState } from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
    Search,
    Filter,
    Download,
    Plus,
    Edit,
    Trash2,
    Package,
    AlertCircle,
    CheckCircle,
    MoreVertical
} from "lucide-react"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import Link from "next/link"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"



export default function Page() {
    const [searchTerm, setSearchTerm] = useState("")

    // Mock inventory data - replace with real data from Prisma
    const inventory = [
        {
            id: 1,
            sku: "ELEC-001",
            name: "Wireless Mouse",
            category: "Electronics",
            quantity: 150,
            minStock: 50,
            maxStock: 200,
            unit: "pcs",
            price: 29.99,
            location: "A1-B2",
            supplier: "Tech Supplies Co.",
            lastRestocked: "2024-01-15",
            status: "in_stock"
        },
        {
            id: 2,
            sku: "ELEC-002",
            name: "USB-C Cable",
            category: "Electronics",
            quantity: 320,
            minStock: 100,
            maxStock: 500,
            unit: "pcs",
            price: 12.99,
            location: "A1-B3",
            supplier: "Tech Supplies Co.",
            lastRestocked: "2024-01-18",
            status: "in_stock"
        },
        {
            id: 3,
            sku: "HARD-001",
            name: "Screwdriver Set",
            category: "Hardware",
            quantity: 15,
            minStock: 30,
            maxStock: 100,
            unit: "sets",
            price: 45.50,
            location: "B2-C1",
            supplier: "Hardware Plus",
            lastRestocked: "2024-01-10",
            status: "low_stock"
        },
        {
            id: 4,
            sku: "HARD-002",
            name: "Drill Bits Set",
            category: "Hardware",
            quantity: 8,
            minStock: 25,
            maxStock: 75,
            unit: "sets",
            price: 38.99,
            location: "B2-C2",
            supplier: "Hardware Plus",
            lastRestocked: "2024-01-08",
            status: "critical"
        },
        {
            id: 5,
            sku: "ACC-001",
            name: "Phone Case",
            category: "Accessories",
            quantity: 220,
            minStock: 100,
            maxStock: 300,
            unit: "pcs",
            price: 19.99,
            location: "C1-D1",
            supplier: "Mobile Accessories Ltd",
            lastRestocked: "2024-01-20",
            status: "in_stock"
        },
        {
            id: 6,
            sku: "ACC-002",
            name: "Screen Protector",
            category: "Accessories",
            quantity: 85,
            minStock: 50,
            maxStock: 200,
            unit: "pcs",
            price: 9.99,
            location: "C1-D2",
            supplier: "Mobile Accessories Ltd",
            lastRestocked: "2024-01-19",
            status: "in_stock"
        },
        {
            id: 7,
            sku: "TOOL-001",
            name: "Measuring Tape",
            category: "Tools",
            quantity: 42,
            minStock: 30,
            maxStock: 100,
            unit: "pcs",
            price: 15.99,
            location: "B3-A1",
            supplier: "Tool Warehouse",
            lastRestocked: "2024-01-12",
            status: "in_stock"
        },
        {
            id: 8,
            sku: "TOOL-002",
            name: "Safety Goggles",
            category: "Tools",
            quantity: 5,
            minStock: 25,
            maxStock: 100,
            unit: "pcs",
            price: 12.50,
            location: "B3-A2",
            supplier: "Safety Equipment Inc",
            lastRestocked: "2024-01-05",
            status: "critical"
        }
    ]

    const getStatusBadge = (status: string, quantity: number, minStock: number) => {
        if (status === "critical" || quantity < minStock * 0.5) {
            return <Badge variant="destructive" className="gap-1"><AlertCircle className="h-3 w-3" />Critical</Badge>
        }
        if (status === "low_stock" || quantity < minStock) {
            return <Badge variant="outline" className="gap-1 text-yellow-600 border-yellow-600"><AlertCircle className="h-3 w-3" />Low Stock</Badge>
        }
        return <Badge variant="outline" className="gap-1 text-green-600 border-green-600"><CheckCircle className="h-3 w-3" />In Stock</Badge>
    }

    const filteredInventory = inventory.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.category.toLowerCase().includes(searchTerm.toLowerCase())
    )

    const stats = {
        total: inventory.length,
        inStock: inventory.filter(i => i.quantity >= i.minStock).length,
        lowStock: inventory.filter(i => i.quantity < i.minStock && i.quantity >= i.minStock * 0.5).length,
        critical: inventory.filter(i => i.quantity < i.minStock * 0.5).length,
        totalValue: inventory.reduce((sum, item) => sum + (item.quantity * item.price), 0)
    }

    return (
        <div className="flex-1 space-y-6 p-8 pt-6">
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                        <Link href="/">Home</Link>
                    </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                    <BreadcrumbLink asChild>
                        <Link href="/Inventory">Inventory</Link>
                    </BreadcrumbLink>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>

            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Inventory</h2>
                    <p className="text-muted-foreground">Manage your warehouse stock and inventory levels</p>
                </div>
                <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Add Product
                </Button>
            </div>

            {/* Stats */}
            <div className="grid gap-4 md:grid-cols-5">
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Items</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.total}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">In Stock</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">{stats.inStock}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Low Stock</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-yellow-600">{stats.lowStock}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Critical</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-red-600">{stats.critical}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">Total Value</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">${stats.totalValue.toLocaleString()}</div>
                    </CardContent>
                </Card>
            </div>

            {/* Search and Filters */}
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div className="flex-1 max-w-md">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    placeholder="Search by name, SKU, or category..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="pl-10"
                                />
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" className="gap-2">
                                <Filter className="h-4 w-4" />
                                Filters
                            </Button>
                            <Button variant="outline" className="gap-2">
                                <Download className="h-4 w-4" />
                                Export
                            </Button>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b bg-muted/50">
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">SKU</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Product Name</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Category</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Quantity</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Min/Max</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Location</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Price</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Status</th>
                                        <th className="h-12 px-4 text-left align-middle font-medium text-muted-foreground">Last Restocked</th>
                                        <th className="h-12 px-4 text-right align-middle font-medium text-muted-foreground">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredInventory.length > 0 ? (
                                        filteredInventory.map((item) => (
                                            <tr key={item.id} className="border-b hover:bg-muted/50">
                                                <td className="p-4 align-middle font-medium">{item.sku}</td>
                                                <td className="p-4 align-middle">
                                                    <div className="flex items-center gap-2">
                                                        <Package className="h-4 w-4 text-muted-foreground" />
                                                        {item.name}
                                                    </div>
                                                </td>
                                                <td className="p-4 align-middle">{item.category}</td>
                                                <td className="p-4 align-middle">
                                                    <span className={item.quantity < item.minStock ? "font-bold text-red-600" : ""}>
                                                        {item.quantity} {item.unit}
                                                    </span>
                                                </td>
                                                <td className="p-4 align-middle text-sm text-muted-foreground">
                                                    {item.minStock}/{item.maxStock}
                                                </td>
                                                <td className="p-4 align-middle">{item.location}</td>
                                                <td className="p-4 align-middle">${item.price}</td>
                                                <td className="p-4 align-middle">{getStatusBadge(item.status, item.quantity, item.minStock)}</td>
                                                <td className="p-4 align-middle text-sm text-muted-foreground">{item.lastRestocked}</td>
                                                <td className="p-4 align-middle text-right">
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" size="icon">
                                                                <MoreVertical className="h-4 w-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end">
                                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem className="gap-2">
                                                                <Edit className="h-4 w-4" />
                                                                Edit
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem className="gap-2">
                                                                <Package className="h-4 w-4" />
                                                                Restock
                                                            </DropdownMenuItem>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem className="gap-2 text-red-600">
                                                                <Trash2 className="h-4 w-4" />
                                                                Delete
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan={10} className="h-24 p-4 text-center">
                                                No items found.
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}