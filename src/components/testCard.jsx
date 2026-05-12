import { Card, CardContent } from "@/components/ui/card";
import { inventory } from "../Data/dummyData";
import { Package, Bookmark, MessageCircle, Share2 } from "lucide-react";

const TestCard = () => {
  // Logic from your data
  const totalStock = inventory.reduce((acc, item) => acc + item.quantity, 0);
  const lowStock = inventory.filter((item) => item.quantity < 5).length;

  const stats = [
    {
      label: "Total Stock",
      value: totalStock,
      icon: <Package size={22} />,
      bgColor: "bg-[#EEF2FF]", // Light Blue
      textColor: "text-[#4F46E5]",
      iconBg: "text-[#4F46E5]"
    },
    {
      label: "Low Stock",
      value: lowStock,
      icon: <Bookmark size={22} />,
      bgColor: "bg-[#FFF1F2]", // Light Red
      textColor: "text-[#E11D48]",
      iconBg: "text-[#E11D48]"
    },
    {
      label: "Assigned to Me",
      value: 67, // Static for now as per your design
      icon: <MessageCircle size={22} />,
      bgColor: "bg-[#F0FDF4]", // Light Green
      textColor: "text-[#16A34A]",
      iconBg: "text-[#16A34A]"
    },
    {
      label: "Reports",
      value: 59,
      icon: <Share2 size={22} />,
      bgColor: "bg-[#F5F3FF]", // Light Purple
      textColor: "text-[#7C3AED]",
      iconBg: "text-[#7C3AED]"
    }
  ];

  return (
    <div className="grid grid-cols-4 gap-4 w-full mb-8">
      {stats.map((stat, index) => (
        <Card key={index} className={`border-none shadow-none ${stat.bgColor}`}>
          <CardContent className="flex flex-col items-center justify-center p-6">
            <div className={`${stat.iconBg} mb-3`}>
              {stat.icon}
            </div>
            <p className="text-xs font-medium text-gray-500 mb-1">{stat.label}</p>
            <h2 className={`text-2xl font-bold ${stat.textColor}`}>
              {stat.value}
            </h2>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default TestCard;