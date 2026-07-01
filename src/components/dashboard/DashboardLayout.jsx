import DashboardSidebar from "./DashboardSidebar";
import ProfileCard from "./ProfileCard";
import AddressCard from "./AddressCard";
import OrderHistoryTable from "./OrderHistoryTable";

export default function DashboardLayout() {
  return (
    <section className="bg-gray-50 py-10 min-h-screen">
      <div className="container mx-auto px-5">

        <div className="grid lg:grid-cols-4 gap-6">

          <DashboardSidebar />

          <div className="lg:col-span-3 space-y-6">

            <div className="grid md:grid-cols-2 gap-6">
              <ProfileCard />
              <AddressCard />
            </div>

            <OrderHistoryTable />

          </div>

        </div>

      </div>
    </section>
  );
}