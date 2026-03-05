import ProductTable from "../components/ProductTable";

function Dashboard() {
  return (
    <div className="container">
      <h1>Tracked Products</h1>
      <ProductTable />
    </div>
  );
}

export default Dashboard;