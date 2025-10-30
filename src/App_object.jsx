// menlooping sebuah nilai dari object
function App() {
    const Products = [
        { id: 1, name: 'laptop', price: '10000000' },
        { id: 2, name: 'mouse', price: '100000' },
        { id: 3, name: 'keyboard', price: '50000' },
    ]
    return (
        <div>
        <h1 className="text-danger text-center">Belajar object</h1>
        <h3 className="text-center">Daftar nama barang</h3>
        <hr />
        <table className="table border">
            <thead>
            <tr className="bg-dark text-light text-center">
                <td>No</td>
                <td>Nama</td>
                <td>Price</td>
            </tr>
            </thead>
            <tbody>
            {Products.map((product) => (
            <tr key={product.id}>
                <td>{product.id}</td>
                <td>{product.name}</td>
                <td>{product.price}</td>
            </tr>
            ))}
            </tbody>
        </table>
        </div>
    )
}

export default App