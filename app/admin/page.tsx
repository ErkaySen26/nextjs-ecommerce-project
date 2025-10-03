import getProducts from "@/app/actions/getProducts";

const Admin = async () => {
  // Geçici olarak admin kontrolünü devre dışı bırakıyoruz
  const currentUser = { name: "Admin User", role: "ADMIN" };

  const products = await getProducts({});
  const productCount = products.length;
  const inStockCount = products.filter((p) => p.inStock).length;
  const outOfStockCount = products.filter((p) => !p.inStock).length;

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">Hoş geldiniz, {currentUser.name}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Toplam Ürün</p>
              <p className="text-2xl font-bold text-gray-900">{productCount}</p>
            </div>
            <div className="p-3 bg-blue-100 rounded-full">
              <span className="text-2xl">📦</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Stokta Var</p>
              <p className="text-2xl font-bold text-green-600">
                {inStockCount}
              </p>
            </div>
            <div className="p-3 bg-green-100 rounded-full">
              <span className="text-2xl">✅</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Stokta Yok</p>
              <p className="text-2xl font-bold text-red-600">
                {outOfStockCount}
              </p>
            </div>
            <div className="p-3 bg-red-100 rounded-full">
              <span className="text-2xl">❌</span>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Toplam Değer</p>
              <p className="text-2xl font-bold text-orange-600">
                {products
                  .reduce((acc, product) => acc + product.price, 0)
                  .toLocaleString()}{" "}
                ₺
              </p>
            </div>
            <div className="p-3 bg-orange-100 rounded-full">
              <span className="text-2xl">💰</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">Hızlı İşlemler</h3>
          <div className="space-y-3">
            <a
              href="/admin/create"
              className="block p-3 border rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">➕</span>
                <div>
                  <p className="font-medium">Yeni Ürün Ekle</p>
                  <p className="text-sm text-gray-600">Yeni bir ürün ekleyin</p>
                </div>
              </div>
            </a>
            <a
              href="/admin/manage"
              className="block p-3 border rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">⚙️</span>
                <div>
                  <p className="font-medium">Ürünleri Yönet</p>
                  <p className="text-sm text-gray-600">
                    Mevcut ürünleri düzenleyin
                  </p>
                </div>
              </div>
            </a>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <h3 className="text-lg font-semibold mb-4">Son Eklenen Ürünler</h3>
          <div className="space-y-3">
            {products.slice(0, 3).map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-3 p-2 border rounded"
              >
                <div className="w-8 h-8 bg-gray-200 rounded flex items-center justify-center">
                  📱
                </div>
                <div className="flex-1">
                  <p className="font-medium text-sm">{product.name}</p>
                  <p className="text-xs text-gray-600">{product.price} ₺</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
