import profile from "../../assets/profile.png";

export default function ProfileCard() {
  return (
    <div className="bg-white rounded-lg border p-6 text-center border-gray-200">

      <img
        src={profile}
        alt=""
        className="w-20 h-20 rounded-full mx-auto object-cover"
      />

      <h3 className="mt-4 font-semibold">
        Dennis Nkoli
      </h3>

      <p className="text-sm text-gray-500">
        Customer
      </p>

      <button className="mt-4 text-green-600 font-medium">
        Edit Profile
      </button>

    </div>
  );
}