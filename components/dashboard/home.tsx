import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Package, TrendingUp, AlertCircle, CheckCircle, ShoppingCart, Users, DollarSign, ArrowUpRight, ArrowDownRight } from "lucide-react"

export default function DashboardPage() {
    const stats = [
        {
            title: "Total Inventory",
            value: "2,543",
            change: "+12.5%",
            isPositive: true,
            icon: Package,
            description: "Total items in stock"
        },
        {
            title: "Low Stock Items",
            value: "23",
            change: "-5.2%",
            isPositive: true,
            icon: AlertCircle,
            description: "Items below threshold"
        },
        {
            title: "Orders Today",
            value: "156",
            change: "+23.1%",
            isPositive: true,
            icon: ShoppingCart,
            description: "Orders processed"
        },
        {
            title: "Revenue",
            value: "$45,231",
            change: "+18.2%",
            isPositive: true,
            icon: DollarSign,
            description: "This month"
        }
    ]

    const recentActivity = [
        { id: 1, action: "Stock received", item: "Product A", quantity: 500, time: "10 mins ago", status: "completed" },
        { id: 2, action: "Order fulfilled", item: "Product B", quantity: 50, time: "25 mins ago", status: "completed" },
        { id: 3, action: "Low stock alert", item: "Product C", quantity: 15, time: "1 hour ago", status: "warning" },
        { id: 4, action: "Stock transferred", item: "Product D", quantity: 200, time: "2 hours ago", status: "completed" },
        { id: 5, action: "New order received", item: "Product E", quantity: 75, time: "3 hours ago", status: "pending" }
    ]

    const lowStockItems = [
        { id: 1, name: "Product C", current: 15, minimum: 50, category: "Electronics" },
        { id: 2, name: "Product F", current: 8, minimum: 30, category: "Hardware" },
        { id: 3, name: "Product G", current: 22, minimum: 100, category: "Accessories" },
        { id: 4, name: "Product H", current: 5, minimum: 25, category: "Tools" }
    ]

    return (
        <div className="flex-1 space-y-6 p-8 pt-6">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                <div className="text-sm text-muted-foreground">
                    Last updated: {new Date().toLocaleTimeString()}
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => (
                    <Card key={stat.title}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                            <stat.icon className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                            <div className="flex items-center text-xs text-muted-foreground mt-1">
                                {stat.isPositive ? (
                                    <ArrowUpRight className="h-3 w-3 text-green-500 mr-1" />
                                ) : (
                                    <ArrowDownRight className="h-3 w-3 text-red-500 mr-1" />
                                )}
                                <span className={stat.isPositive ? "text-green-500" : "text-red-500"}>
                                    {stat.change}
                                </span>
                                <span className="ml-1">{stat.description}</span>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                {/* Recent Activity */}
                <Card className="col-span-4">
                    <CardHeader>
                        <CardTitle>Recent Activity</CardTitle>
                        <CardDescription>Latest warehouse operations and alerts</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {recentActivity.map((activity) => (
                                <div key={activity.id} className="flex items-center justify-between border-b pb-3 last:border-0">
                                    <div className="flex items-center space-x-4">
                                        <div className={`rounded-full p-2 ${activity.status === 'completed' ? 'bg-green-100' :
                                            activity.status === 'warning' ? 'bg-yellow-100' :
                                                'bg-blue-100'
                                            }`}>
                                            {activity.status === 'completed' ? (
                                                <CheckCircle className="h-4 w-4 text-green-600" />
                                            ) : activity.status === 'warning' ? (
                                                <AlertCircle className="h-4 w-4 text-yellow-600" />
                                            ) : (
                                                <Package className="h-4 w-4 text-blue-600" />
                                            )}
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">{activity.action}</p>
                                            <p className="text-sm text-muted-foreground">
                                                {activity.item} • Qty: {activity.quantity}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-sm text-muted-foreground">{activity.time}</div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>

                {/* Low Stock Alerts */}
                <Card className="col-span-3">
                    <CardHeader>
                        <CardTitle>Low Stock Alerts</CardTitle>
                        <CardDescription>Items requiring reorder</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {lowStockItems.map((item) => (
                                <div key={item.id} className="flex items-center justify-between">
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium">{item.name}</p>
                                        <p className="text-xs text-muted-foreground">{item.category}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-sm font-medium text-red-600">{item.current} units</p>
                                        <p className="text-xs text-muted-foreground">Min: {item.minimum}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Quick Actions */}
            <Card>
                <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                    <CardDescription>Common warehouse operations</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-4 md:grid-cols-4">
                        <button className="flex items-center justify-center space-x-2 rounded-lg border p-4 hover:bg-accent hover:text-accent-foreground transition-colors">
                            <Package className="h-5 w-5" />
                            <span className="font-medium">Receive Stock</span>
                        </button>
                        <button className="flex items-center justify-center space-x-2 rounded-lg border p-4 hover:bg-accent hover:text-accent-foreground transition-colors">
                            <ShoppingCart className="h-5 w-5" />
                            <span className="font-medium">Process Order</span>
                        </button>
                        <button className="flex items-center justify-center space-x-2 rounded-lg border p-4 hover:bg-accent hover:text-accent-foreground transition-colors">
                            <TrendingUp className="h-5 w-5" />
                            <span className="font-medium">View Reports</span>
                        </button>
                        <button className="flex items-center justify-center space-x-2 rounded-lg border p-4 hover:bg-accent hover:text-accent-foreground transition-colors">
                            <Users className="h-5 w-5" />
                            <span className="font-medium">Manage Users</span>
                        </button>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}