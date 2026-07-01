import {
  LayoutDashboard,
  Package,
  Heart,
  ShoppingCart,
  Settings,
  LogOut,
} from "lucide-react";

const menus = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    active: true,
  },
  {
    name: "Order History",
    icon: Package,
  },
  {
    name: "Wishlist",
    icon: Heart,
  },
  {
    name: "Shopping Cart",
    icon: ShoppingCart,
  },
  {
    name: "Settings",
    icon: Settings,
  },
  {
    name: "Log Out",
    icon: LogOut,
  },
];

export default function DashboardSidebar() {
  return (
    <div className="bg-white rounded-lg border border-gray-200">

      <h3 className="px-6 py-5 font-semibold text-lg">
        Navigation
      </h3>

      {menus.map((item, index) => {
        const Icon = item.icon;

        return (
          <button
            key={index}
            className={`w-full flex items-center gap-3 px-6 py-4 text-left transition

            ${
              item.active
                ? "bg-green-50 border-l-4 border-green-500 text-green-600"
                : "hover:bg-gray-50"
            }`}
          >
            <Icon size={18} />
            {item.name}
          </button>
        );
      })}
    </div>
  );
}