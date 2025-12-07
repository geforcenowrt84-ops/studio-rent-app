import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { XCircle } from "lucide-react";

export default function PaymentFailedPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center py-12">
        <div className="container max-w-md mx-auto">
          <Card>
            <CardContent className="pt-6 text-center space-y-6">
              <div className="flex justify-center">
                <div className="rounded-full bg-red-100 p-3">
                  <XCircle className="w-16 h-16 text-red-600" />
                </div>
              </div>
              <div className="space-y-2">
                <h1 className="text-2xl font-bold">Pembayaran Gagal</h1>
                <p className="text-muted-foreground">
                  Maaf, pembayaran Anda tidak dapat diproses. Silakan coba lagi atau hubungi customer service kami.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <Button asChild className="w-full">
                  <Link href="/profile/bookings">Lihat Booking Saya</Link>
                </Button>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/">Kembali ke Beranda</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
