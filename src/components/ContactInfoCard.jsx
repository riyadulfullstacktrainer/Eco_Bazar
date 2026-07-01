import {
  MapPin,
  Mail,
  Phone,
} from "lucide-react";

const items = [
  {
    icon: MapPin,
    title: "2715 Ash Dr. San Jose, South Dakota 83475",
  },
  {
    icon: Mail,
    title: "Proxy@gmail.com",
    sub: "Help.proxy@gmail.com",
  },
  {
    icon: Phone,
    title: "(219) 555-0114",
    sub: "(164) 333-0487",
  },
];

export default function ContactInfoCard() {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden ">
      {items.map((item, index) => {
        const Icon = item.icon;

        return (
          <div
            key={index}
            className="text-center p-10 border-b last:border-b-0 border-gray-200 "
          >
            <div className="flex justify-center mb-5">
              <Icon
                className="text-green-600"
                size={30}
              />
            </div>

            <p className="text-sm text-gray-700">
              {item.title}
            </p>

            {item.sub && (
              <p className="text-sm text-gray-700 mt-1">
                {item.sub}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}