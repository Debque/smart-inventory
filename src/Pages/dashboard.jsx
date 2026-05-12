import React, { useEffect, useState } from "react";
import Sidebar from "../components/sideBar";
import TopBar from "../components/topBar";
import TestCard from "../components/testCard";
import InventoryTable from "../components/inventoryTable";
import ErrorBoundary from "../components/ErrorBoundary";

import { collection, doc, updateDoc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";
import { Link } from "react-router-dom";

const Dashboard = () => {
  // STATE
  const [products, setProducts] = useState([]);
  const [userName, setUserName] = useState("");
  const [loading, setLoading] = useState(true);

  // FIRESTORE REAL-TIME FETCH
  useEffect(() => {
    console.log("Firestore useEffect started");

    const unsub = onSnapshot(
      collection(db, "products"),
      (snapshot) => {
        console.log("Snapshot received:", snapshot.docs);

        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        console.log("Mapped data:", data);

        setProducts(data);
        setLoading(false);
      },
      (error) => {
        console.error("Snapshot error:", error);
        setLoading(false);
      },
    );

    return () => unsub();
  }, []);

  // AUTH LISTENER
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUserName(user?.displayName || "");
    });

    return () => unsubscribe();
  }, []);

  // INCREASE QUANTITY
  const increaseQuantity = async (id, currentQty) => {
    try {
      const productRef = doc(db, "products", id);

      await updateDoc(productRef, {
        quantity: (currentQty ?? 0) + 1,
      });

      console.log("Updated successfully");
    } catch (error) {
      console.error("Update failed:", error);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F8F9FC] w-full">
      {/* SIDEBAR */}
      <div className="w-64 fixed inset-y-0 left-0 z-50">
        <ErrorBoundary>
          <Sidebar />
        </ErrorBoundary>
      </div>

      {/* MAIN CONTENT */}
      <main className="flex-1 ml-64 flex flex-col min-w-0">
        {/* TOP BAR */}
        <TopBar userName={userName} />

        {/* CONTENT */}
        <div className="px-10 pb-10 flex flex-col gap-10">
          {/* CARDS */}
          <div className="w-full">
            <TestCard />
          </div>

          {/* INVENTORY TABLE */}
          <div className="bg-white rounded-[2rem] shadow-sm border border-gray-50 p-8 w-full">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-bold text-slate-900">Inventory</h2>

              <button className="text-indigo-600 font-bold text-sm hover:underline">
                View All Products →
              </button>
            </div>

            {/* TABLE / LOADING */}
            {loading ? (
              <p className="text-gray-500">Loading Inventory...</p>
            ) : (
              <InventoryTable
                products={products}
                increaseQuantity={increaseQuantity}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
