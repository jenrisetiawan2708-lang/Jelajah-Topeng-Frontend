import PaymentPanel from "@/components/PaymentPanel";
import PageHeader from "@/components/ui/PageHeader";
import { MENU_BY_ID } from "@/lib/menu";

// Transaksi dibuat otomatis saat pengunjung membayar lewat Midtrans di aplikasi mobile,
// jadi halaman ini hanya memantau (tanpa "Tambah Data Baru").
export default function PembayaranPage() {
  const menu = MENU_BY_ID.payment;

  return (
    <div className="space-y-6">
      <PageHeader title={menu.title} description={menu.description} />
      <PaymentPanel />
    </div>
  );
}