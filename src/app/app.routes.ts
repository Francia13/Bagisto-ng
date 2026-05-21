import { Routes } from '@angular/router';
import { Products } from './pages/products/products';
import { Categories } from './pages/categories/categories';
import { CategoryProducts } from './pages/category-products/category-products';
import { ProductDetail } from './pages/product-detail/product-detail';
import { Paniers } from './pages/panier/panier';
import { Checkout } from './pages/checkout/checkout';
// import { Commandes } from './pages/commandes/commandes';
import { AdminLogin } from './pages/admin-login/admin-login';
import { AdminReset } from './pages/admin-reset/admin-reset';
import { AdminImportData } from './pages/admin-import-data/admin-import-data';
import { AdminImportImage } from './pages/admin-import-images/admin-import-images';
import { CustomerLogin } from './pages/customer-login/customer-login';
import { CustomerRegister } from './pages/customer-register/customer-register';
import { MyOrders } from './pages/my-orders/my-orders';
import { WishlistPage } from './pages/wishlist/wishlist';
import { AdminOrders } from './pages/admin-orders/admin-orders';
import { AdminStockPage } from './pages/admin-stock/admin-stock';
import { AdminStockTablePage } from './pages/admin-stock-table/admin-stock-table';

export const routes: Routes = [
    // { path: 'products', component: Products },

    { path: '', component: Categories },

    // {
    //     path: 'categories',
    //     component: Categories
    // },

    { path: 'category/:id/products', component: CategoryProducts },
    { path: 'product/:id', component: ProductDetail },
    { path: 'panier', component: Paniers},
    { path: 'checkout', component: Checkout},
    // { path: 'commandes', component: Commandes},
    { path: 'admin/login', component: AdminLogin},
    { path: 'admin/reset', component: AdminReset},
    { path: 'admin/import-data', component: AdminImportData},
    { path: 'admin/import-images', component: AdminImportImage},
    { path: 'customer/login', component: CustomerLogin},
    { path: 'customer/register', component: CustomerRegister},
    { path: 'my-orders', component: MyOrders},
    { path: 'wishlist', component: WishlistPage },
    { path: 'admin/orders', component: AdminOrders},
    { path: 'admin/stock', component: AdminStockPage},
     { path: 'admin/stocks', component: AdminStockTablePage}
];
