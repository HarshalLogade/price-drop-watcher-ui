function ProductTable() {

  const products = [];

  return (
    <table>

      <thead>
        <tr>
          <th>URL</th>
          <th>Website</th>
          <th>Current Price</th>
          <th>Target Price</th>
        </tr>
      </thead>

      <tbody>
        {products.map((p, index) => (
          <tr key={index}>
            <td>{p.url}</td>
            <td>{p.website}</td>
            <td>{p.currentPrice}</td>
            <td>{p.targetPrice}</td>
          </tr>
        ))}
      </tbody>

    </table>
  );
}

export default ProductTable;