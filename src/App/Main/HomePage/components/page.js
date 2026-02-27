import React from "react";
import Navbar from "./Navbar";
import ProductList from "./ProductList";

import Hero from "../../../../components/ui/Hero";
import Footer from "../../../../components/ui/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />

      <Hero
        title="Fresh Groceries Delivered to Your Door"
        subtitle="Affordable prices from your trusted Sari-Sari store."
        buttonText="Start Shopping"
      />

      <ProductList />

      <Footer />
    </>
  );
}