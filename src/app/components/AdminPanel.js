"use client";
import { useState } from "react";
import AdminChip from "./AdminChip";

export default function AdminPage() {
  const options = [
  { id: "p1", label: "Product one" },
  { id: "p2", label: "Product two" },
  { id: "p3", label: "Product three" },
  { id: "p4", label: "Product four" },
  { id: "p5", label: "Product five" },
];

  const [activeTab, setActiveTab] = useState(options[0]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Projects:</h1>
      <div className="flex gap-2 mb-6 flex-wrap">
        {options.map((opt) => (
          <AdminChip
            key={opt.id}
            label={opt.label}
            isActive={activeTab === opt.label}
            onClick={() => setActiveTab(opt.label)}
          />
        ))}
      </div>
      <div className="border rounded-lg p-6 bg-white">
        {activeTab === "Product one" && (
          <div>
            <h2 className="text-xl text-black font-semibold mb-2">Product One</h2>
            <p className="text-black">Qui anim commodo amet amet incididunt nulla do ea consequat mollit cillum veniam.</p>
          </div>
        )}

        {activeTab === "Product two" && (
          <div>
            <h2 className="text-xl text-black font-semibold mb-2">Product two</h2>
            <p className="text-black">Laborum elit deserunt aute sunt eiusmod sunt ea irure enim in ullamco voluptate cupidatat. Incididunt pariatur quis sit Lorem adipisicing. Est commodo incididunt id anim deserunt deserunt consequat. Cupidatat adipisicing cupidatat eiusmod elit ex anim exercitation aliqua commodo velit sunt. Consectetur ex duis sint anim labore dolore ea aute proident ipsum quis eiusmod veniam minim. Ipsum qui esse duis labore voluptate consequat enim in. Velit commodo magna nostrud magna aliqua velit excepteur ullamco dolore reprehenderit sunt aute ea.</p>
          </div>
        )}

        {activeTab === "Product three" && (
          <div>
            <h2 className="text-xl text-black font-semibold mb-2">Product three</h2>
            <p className="text-black">Do officia laborum labore pariatur sunt quis Lorem reprehenderit ad. Veniam sint occaecat ad cupidatat nisi aliqua duis. Irure ipsum ea ex fugiat aliquip proident in excepteur ullamco. Dolor tempor sint do nisi ullamco nisi sunt. Officia magna qui veniam et. Amet commodo esse magna magna sint voluptate sunt anim incididunt laborum.</p>
          </div>
        )}

        {activeTab === "Product four" && (
          <div>
            <h2 className="text-xl text-black font-semibold mb-2">Product four</h2>
            <p className="text-black">Dolor sunt incididunt magna labore fugiat exercitation Lorem velit laboris ut enim minim duis.</p>
          </div>
        )}

        {activeTab === "Product five" && (
          <div>
            <h2 className="text-xl text-black font-semibold mb-2">Product five</h2>
            <p className="text-black">Sit sit minim labore officia duis irure amet non.</p>
          </div>
        )}
      </div>
    </div>
  );
}