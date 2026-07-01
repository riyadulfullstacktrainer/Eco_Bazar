export default function AddressCard() {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">

      <p className="uppercase text-xs text-gray-400">
        Billing Address
      </p>

      <h3 className="font-semibold mt-3">
        Dennis Nkoli
      </h3>

      <p className="text-gray-500 mt-2 leading-7">
        4140 Parker Rd.
        <br />
        Allentown, New Mexico
        <br />
        31134
      </p>

      <p className="mt-3">
        dennis@example.com
      </p>

      <p>(603) 555-0123</p>

      <button className="text-green-600 mt-5 font-medium">
        Edit Address
      </button>

    </div>
  );
}