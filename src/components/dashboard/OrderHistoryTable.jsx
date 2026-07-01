const orders = [
  {
    id: "#738",
    date: "8 Sep, 2020",
    total: "$135",
    status: "Processing",
  },
  {
    id: "#703",
    date: "24 May, 2020",
    total: "$25",
    status: "On the way",
  },
  {
    id: "#130",
    date: "22 Oct, 2020",
    total: "$250",
    status: "Completed",
  },
  {
    id: "#561",
    date: "1 Nov, 2020",
    total: "$320",
    status: "Completed",
  },
  {
    id: "#451",
    date: "27 Jan, 2021",
    total: "$500",
    status: "Completed",
  },
];

export default function OrderHistoryTable() {
  return (
    <div className="bg-white rounded-lg border border-gray-200">

      <div className="flex justify-between items-center p-6">

        <h2 className="font-semibold text-lg">
          Recent Order History
        </h2>

        <button className="text-green-600">
          View All
        </button>

      </div>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr className="text-left text-gray-500 text-sm">

              <th className="p-4">Order ID</th>
              <th>Date</th>
              <th>Total</th>
              <th>Status</th>
              <th></th>

            </tr>

          </thead>

          <tbody>

            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-t hover:bg-gray-50"
              >
                <td className="p-4">{order.id}</td>

                <td>{order.date}</td>

                <td>{order.total}</td>

                <td>{order.status}</td>

                <td>
                  <button className="text-green-600">
                    View Details
                  </button>
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}